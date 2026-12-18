import { units, unitById, cardOrder, cardName, SCOPES, unitsForScope } from "../data/recitation.js";
import {
  GROUP_SIZES, sizeOf, applyScope, storageKey, readSession, saveSession, temporarySession,
  startQuestion, reveal, correctResult, advance, togglePin, toggleIgnore,
} from "../recitation-store.js";
import { escapeHtml, renderEn, srcMark } from "../ui.js";

const cards = new Map();
for (const unit of units) {
  if (!cards.has(unit.card)) cards.set(unit.card, []);
  cards.get(unit.card).push(unit);
}
const order = new Map(units.map((unit, i) => [unit.id, i]));

const resultName = (value) => (value === "known" ? "熟悉" : "待巩固");
const button = (action, label, primary = false) =>
  `<button type="button" class="btn ${primary ? "btn-primary" : ""}" data-memory="${action}">${label}</button>`;

const ignoredIds = (state) => units
  .filter((unit) => Object.hasOwn(state.ignored, unit.id))
  .map((unit) => unit.id)
  .sort((a, b) => order.get(a) - order.get(b));

const pinnedIds = (state) => units
  .filter((unit) => Object.hasOwn(state.pinned, unit.id) && !Object.hasOwn(state.ignored, unit.id))
  .map((unit) => unit.id)
  .sort((a, b) => order.get(a) - order.get(b));

function pinButton(state, id) {
  const pinned = Object.hasOwn(state.pinned, id) && !Object.hasOwn(state.ignored, id);
  return `<button type="button" class="memory-pin" data-memory="pin" data-unit="${id}" aria-pressed="${pinned}">${pinned ? "移出错题库" : "加入错题库"}</button>`;
}

function ignoreButton(state, id) {
  const ignored = Object.hasOwn(state.ignored, id);
  return `<button type="button" class="memory-pin" data-memory="ignore" data-unit="${id}" aria-pressed="${ignored}">${ignored ? "取消忽略" : "忽略这道"}</button>`;
}

function scopeSelect(state) {
  return `<select id="memory-scope" aria-label="选择背诵范围">
    ${SCOPES.map((group) => {
      if (group.options) {
        return `<optgroup label="${escapeHtml(group.label)}">
          ${group.options.map((option) => `<option value="${escapeHtml(option.value)}"${option.value === state.scope ? " selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}
        </optgroup>`;
      }
      return `<option value="${escapeHtml(group.value)}"${group.value === state.scope ? " selected" : ""}>${escapeHtml(group.label)}</option>`;
    }).join("")}
  </select>`;
}

function sizeSelect(state) {
  return `<select id="memory-size" aria-label="选择本组题数">
    ${GROUP_SIZES.map((size) => `<option value="${size}"${size === sizeOf(state) ? " selected" : ""}>${size} 题</option>`).join("")}
  </select>`;
}

function toolbar(state) {
  const active = unitsForScope(state.scope).filter((unit) => !Object.hasOwn(state.ignored, unit.id));
  return `<div class="memory-toolbar">
    <label>范围 ${scopeSelect(state)}</label>
    <label>本组 ${sizeSelect(state)}</label>
    <span class="small muted">范围内 ${active.length} 条可背</span>
  </div>
  <p class="memory-scope-note">切换范围或题数会重开本组；已学记录、错题库与忽略库保留。</p>`;
}

function progress(state) {
  const scoped = unitsForScope(state.scope);
  const active = scoped.filter((unit) => !Object.hasOwn(state.ignored, unit.id));
  const seen = active.filter((unit) => state.records[unit.id]).length;
  const ignored = scoped.length - active.length;
  const next = active.find((unit) => !state.records[unit.id]);
  let cursor = active.length ? "全部卡片已练过" : "范围内卡片已忽略";
  if (next) {
    const scopedCards = cardOrder.filter((id) => scoped.some((unit) => unit.card === id));
    const group = (cards.get(next.card) || []).filter((unit) => !Object.hasOwn(state.ignored, unit.id));
    const done = group.filter((unit) => state.records[unit.id]).length;
    cursor = `${cardName(next.card)} · 来源 ${String(scopedCards.indexOf(next.card) + 1).padStart(3, "0")}/${scopedCards.length} · 本组已练 ${done}/${group.length}`;
  }
  const coverage = active.length ? `已练 ${seen} / ${active.length} 条` : "范围内暂无可背卡片";
  return `<div class="memory-progress"><div><strong>${escapeHtml(cursor)}</strong>
    <span>${coverage}${ignored ? ` · 已忽略 ${ignored}` : ""}</span></div>
    <progress value="${seen}" max="${Math.max(1, active.length)}" aria-label="整体覆盖"></progress></div>`;
}

function practice(state) {
  const { id, result, review } = state.current;
  const unit = unitById.get(id);
  const size = sizeOf(state);
  const pos = state.group.length + 1;
  return `<article class="memory-card yz-body">
    <header class="memory-meta"><span>本组 ${pos} / ${size}</span><span>${review ? "复习" : "新题"}<span class="memory-meta-card"> · ${escapeHtml(cardName(unit.card))}</span></span></header>
    <p class="memory-instruction">看中文，背英文</p>
    <h2 tabindex="-1" class="memory-question">${escapeHtml(unit.question)}</h2>
    ${result ? `<div class="memory-answer" tabindex="-1">
      <small>参考答案 · 本次${resultName(result)}</small>
      <div class="memory-answer-en">${renderEn(unit.answer)}</div>
      ${unit.note ? `<p class="memory-use">${escapeHtml(unit.noteLabel || "用在哪")}：${escapeHtml(unit.note)}</p>` : ""}
      <p class="memory-source">来源 ${srcMark(unit.source)} · ${escapeHtml(cardName(unit.card))}</p>
    </div>` : '<button class="memory-blank" type="button" data-memory="weak" aria-label="显示英文答案并记为待巩固">点击查看英文答案</button>'}
    <div class="memory-actions">${result
      ? (result === "known" ? button("correct", "记错了") : "") + button("next", pos === size ? "查看本组" : "下一条", true)
      : button("weak", "不知道") + button("known", "已掌握", true)}</div>
    <footer class="memory-foot">${pinButton(state, id)}${ignoreButton(state, id)}</footer>
  </article>`;
}

function itemRow(state, item, index, bank) {
  const unit = unitById.get(item.id);
  const ignored = Object.hasOwn(state.ignored, item.id);
  const result = item.result ? ` · ${resultName(item.result)}` : "";
  return `<li><details><summary>
    <span class="memory-meta">${bank ? "" : `${index + 1} · `}${escapeHtml(cardName(unit.card))}${result}${ignored ? " · 已忽略" : ""}</span>
    <span>${escapeHtml(unit.question)}</span></summary>
    <div class="memory-row-answer">
      <div class="memory-answer-en">${renderEn(unit.answer)}</div>
      ${unit.note ? `<p class="memory-use">${escapeHtml(unit.noteLabel || "用在哪")}：${escapeHtml(unit.note)}</p>` : ""}
      <p class="memory-source">来源 ${srcMark(unit.source)}</p>
    </div>
  </details>
  <div class="memory-row-actions">${pinButton(state, item.id)}${ignoreButton(state, item.id)}</div></li>`;
}

function bankBody(state, bank, pins, ignored) {
  const isIgnored = bank === "ignored";
  const items = (isIgnored ? ignored : pins).map((id) => ({ id }));
  const empty = isIgnored
    ? "忽略库为空。练习时点「忽略这道」，这道题以后不再出现；需要时在这里恢复。"
    : "错题库为空。练习时点「加入错题库」，这道题以后会定期回来。";
  return `<section class="memory-card yz-body">
    <h2 tabindex="-1">${isIgnored ? "已忽略" : "错题库"}</h2>
    <p>${items.length ? (isIgnored
      ? "这些题不再进入背诵。展开可核对英文；点「取消忽略」恢复考察，原有作答记录保留。"
      : "已加入的题会定期穿插在背诵中。熟悉题也可以加入；点「忽略这道」不再考察。") : empty}</p>
    ${items.length ? `<ol class="memory-list">${items.map((item, i) => itemRow(state, item, i, true)).join("")}</ol>` : ""}
    <p class="memory-back"><a class="btn" href="#/memory">返回背诵</a></p>
  </section>`;
}

export function recitationView(bank = false, query = {}) {
  const state = readSession();
  const scopeChanged = applyScope(state, query.scope || state.scope, query.size || state.size);
  const pins = pinnedIds(state);
  const ignored = ignoredIds(state);
  const scoped = unitsForScope(state.scope);
  const activeCount = scoped.filter((unit) => !Object.hasOwn(state.ignored, unit.id)).length;
  const size = sizeOf(state);

  const started = !bank && !state.current && state.group.length < size && activeCount
    ? startQuestion(state)
    : false;
  if (scopeChanged || started) saveSession(state);

  const summary = !state.current && state.group.length === size;
  const isBank = bank === "pinned" || bank === "ignored";
  let content;
  if (isBank) {
    content = bankBody(state, bank, pins, ignored);
  } else if (summary) {
    const known = state.group.filter((item) => item.result === "known").length;
    content = `<section class="memory-card yz-body"><h2 tabindex="-1">本组复盘</h2>
      <p>本组 ${size} 次作答 · 熟悉 ${known} 次。按发生顺序列出，点题目核对答案；展开不计分。</p>
      <ol class="memory-list">${state.group.map((item, i) => itemRow(state, item, i, false)).join("")}</ol>
      <div class="memory-actions">${button("group", "开始下一组", true)}</div></section>`;
  } else if (!state.current) {
    content = `<section class="memory-card yz-body"><h2 tabindex="-1">范围内暂无可背卡片</h2>
      <p>当前范围可能已全部移入忽略库。可以到「已忽略」恢复，或在上方切换范围。</p>
      <div class="memory-actions"><a class="btn" href="#/memory/ignored">打开已忽略</a></div></section>`;
  } else {
    content = practice(state);
  }

  const title = "卡片背诵";
  const headLinks = isBank
    ? `<a class="btn" href="#/memory">返回背诵</a>${bank === "pinned"
      ? `<a class="btn" href="#/memory/ignored">已忽略 · ${ignored.length}</a>`
      : `<a class="btn" href="#/memory/bank">错题库 · ${pins.length}</a>`}`
    : `<a class="btn" href="#/memory/bank">错题库 · ${pins.length}</a><a class="btn" href="#/memory/ignored">已忽略 · ${ignored.length}</a>`;

  const token = [state.count, state.group.length, state.current?.id, state.current?.result,
    Object.keys(state.pinned).length, Object.keys(state.ignored).length, state.scope, size, bank || ""].join("/");

  return `<section class="view memory-view" data-session="${token}" data-bank="${bank || ""}">
    <header class="memory-head"><h1>${title}</h1><div class="memory-head-links">${headLinks}</div></header>
    <div class="mode-tabs">
      <a href="#/recite">背诵模板</a>
      <a href="#/universal">通用模板</a>
      <a href="#/templates">作文模板</a>
      <a href="#/themes">主题库</a>
      <a href="#/dictation">默写自测</a>
      <a class="is-active" href="#/memory">卡片背诵</a>
    </div>
    ${isBank ? "" : toolbar(state)}
    ${progress(state)}${content}
    ${temporarySession() ? '<p role="status" class="small muted">浏览器存储不可用，本次进度仅在当前页面保留。</p>' : ""}
  </section>`;
}

export async function recitationAction(el, redraw) {
  const root = el.closest("[data-session]");
  if (!root) return;
  const act = el.dataset.memory;
  const unitId = el.dataset.unit;
  const bank = root.dataset.bank || "";
  const fromPractice = !!el.closest(".memory-foot");
  const change = () => {
    const state = readSession();
    const token = [state.count, state.group.length, state.current?.id, state.current?.result,
      Object.keys(state.pinned).length, Object.keys(state.ignored).length, state.scope, sizeOf(state), bank].join("/");
    if (root.isConnected && root.dataset.session === token) {
      if (act === "known" || act === "weak") reveal(state, act);
      else if (act === "correct") correctResult(state);
      else if (act === "next") advance(state);
      else if (act === "group" && !state.current && state.group.length === sizeOf(state)) {
        state.group = [];
        startQuestion(state);
      } else if (act === "pin") togglePin(state, unitId);
      else if (act === "ignore") toggleIgnore(state, unitId);
      saveSession(state);
    }

    const opened = [...root.querySelectorAll("li")].map((row) => {
      const details = row.querySelector("details");
      const action = row.querySelector("[data-unit]");
      return details?.open && action ? action.dataset.unit : null;
    }).filter(Boolean);

    redraw();
    const view = document.querySelector(".memory-view");
    if (!view) return;

    if (act === "pin" || (act === "ignore" && !fromPractice)) {
      view.querySelectorAll("li").forEach((row) => {
        const action = row.querySelector("[data-unit]");
        if (action && opened.includes(action.dataset.unit)) row.querySelector("details").open = true;
      });
      const restored = view.querySelector(`[data-unit="${unitId}"]`);
      (restored || view.querySelector(".memory-head-links a") || view.querySelector("a"))?.focus({ preventScroll: true });
    } else if (act === "ignore") {
      const focus = view.querySelector(".memory-question") || view.querySelector(".memory-card h2");
      focus?.focus({ preventScroll: true });
    } else {
      const focus = view.querySelector(".memory-answer") || view.querySelector(".memory-question") || view.querySelector(".memory-card h2");
      focus?.focus({ preventScroll: true });
      if (act === "group") view.scrollIntoView({ block: "start" });
    }
  };
  if (navigator.locks) await navigator.locks.request(storageKey, change);
  else change();
}
