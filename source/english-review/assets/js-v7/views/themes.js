import { THEME_CATEGORIES, THEMES } from "../data/themes.js";
import { THEME_COMPOSE, THEME_SUBJECTS } from "../data/theme-compose.js";
import { ESSAY_TEMPLATES } from "../data/essay-templates.js";
import { escapeHtml, footer, pageHead, srcMark } from "../ui.js";

// 主题页只使用作文模板页里的句子，拼第二、三段。
const SENTENCES = new Map();
for (const list of [
  ESSAY_TEMPLATES.body.opening,
  ESSAY_TEMPLATES.body.causes,
  ESSAY_TEMPLATES.body.importance,
  ESSAY_TEMPLATES.body.impact,
  ESSAY_TEMPLATES.ending.conclusion,
  ESSAY_TEMPLATES.ending.action,
  ESSAY_TEMPLATES.ending.closing,
]) {
  for (const sentence of list) SENTENCES.set(sentence.id, sentence.text);
}

const OPENINGS = ["open-2", "open-3", "open-4"];
const IMPORTANCE = ["imp-1", "imp-3", "imp-7"];
const ACTIONS = ["act-1", "act-3"];
const CLOSINGS = ["end-1", "end-2"];

let currentThemeId = null;
const picks = new Map();

const findTheme = (id) => THEMES.find((theme) => theme.id === id);

function blocksFor(theme) {
  const data = THEME_COMPOSE[theme.id];
  return [
    { id: "opening", label: "第二段 · 开头", ids: OPENINGS, para: 2 },
    { id: "cause", label: "第二段 · 归因", ids: data.compose.causes, para: 2 },
    { id: "importance", label: "第二段 · 重要性", ids: data.importance || IMPORTANCE, para: 2 },
    { id: "impact", label: "第二段 · 影响", ids: [data.compose.impact], para: 2 },
    { id: "conclusion", label: "第三段 · 总结", ids: [data.compose.conclusion, "conclusion-1"], para: 3 },
    { id: "action", label: "第三段 · 行动", ids: data.actions || ACTIONS, para: 3 },
    { id: "closing", label: "第三段 · 结尾", ids: CLOSINGS, para: 3 },
  ];
}

function picksFor(theme, blocks) {
  if (!picks.has(theme.id)) picks.set(theme.id, {});
  const map = picks.get(theme.id);
  for (const block of blocks) {
    if (!Number.isInteger(map[block.id]) || map[block.id] < 0 || map[block.id] >= block.ids.length) map[block.id] = 0;
  }
  return map;
}

function conclusionFill(primary) {
  if (primary === "conclusion-3") return "this issue calls for immediate attention and effective action";
  if (primary === "conclusion-4") return "a balanced approach is needed";
  return "this trend deserves continued support and encouragement";
}

function themeValues(theme, data) {
  return {
    "主题词": THEME_SUBJECTS[theme.id] || theme.phrases.topic,
    "个体行为": theme.phrases.individual,
    "能力": theme.phrases.individual,
    "技术或平台": data.causeNoun,
    "国家方向": data.direction,
    "愿景": theme.phrases.vision,
    "被削弱的能力": data.negativeVerb,
    "具体行动": data.specificAction,
    "社会效果": theme.phrases.society,
    "A": data.balanceA,
    "B": data.balanceB,
    "结论": conclusionFill(data.compose.conclusion),
  };
}

function renderSentence(text, values) {
  let html = escapeHtml(text);
  html = html.replace(/【([^】]+)】/g, (match, label, offset, whole) => {
    let value = values[label];
    if (!value) return `<span class="slot">【${escapeHtml(label)}】</span>`;
    // 主题短语作句首主语时要大写；其他位置保持原样。
    if (/(^|[.!?]\s+)$/.test(whole.slice(0, offset))) value = value.charAt(0).toUpperCase() + value.slice(1);
    return `<mark class="theme-phrase">${escapeHtml(value)}</mark>`;
  });
  return html;
}

function selectedText(block, map, values) {
  const pick = map[block.id] || 0;
  return SENTENCES.get(block.ids[pick]) || "";
}

function wordCount(blocks, map, values) {
  const text = blocks.map((block) => {
    const raw = selectedText(block, map, values);
    return raw.replace(/【([^】]+)】/g, (_, label) => values[label] || " ");
  }).join(" ");
  return (text.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;
}

function blockHtml(block, index, map, values) {
  const pick = map[block.id] || 0;
  const text = renderSentence(selectedText(block, map, values), values);
  return `<section class="theme-block" data-theme-block="${block.id}">
    <div class="theme-block-head">
      <span class="theme-block-label"><span class="theme-block-no">${String(index + 1).padStart(2, "0")}</span>${escapeHtml(block.label)}</span>
      ${block.ids.length > 1 ? `<div class="theme-variants" role="group" aria-label="${escapeHtml(block.label)}：选择写法">
        ${block.ids.map((_, i) => `<button type="button" class="theme-var${i === pick ? " is-active" : ""}" data-theme-variant="${block.id}" data-theme-pick="${i}" aria-pressed="${i === pick}">写法 ${i + 1}</button>`).join("")}
      </div>` : ""}
    </div>
    <p class="theme-sentence">${text}</p>
  </section>`;
}

function paragraph(para, blocks, map, values) {
  return `<section class="theme-para">
    <h3 class="theme-para-head">第${para === 2 ? "二" : "三"}段</h3>
    ${blocks.filter((block) => block.para === para).map((block, index) => blockHtml(block, blocks.indexOf(block), map, values)).join("")}
  </section>`;
}

function articleHtml(theme, blocks, map, values) {
  const category = THEME_CATEGORIES.find((item) => item.id === theme.category);
  return `<header class="theme-article-head">
    <div>
      <p class="eyebrow">${escapeHtml(category?.en || "")} · ${escapeHtml(category?.name || "")}</p>
      <h2 tabindex="-1">${escapeHtml(theme.zh)}</h2>
      <p class="theme-en">${escapeHtml(theme.en)}</p>
    </div>
    <div class="theme-article-meta">
      <span>约 ${wordCount(blocks, map, values)} 词</span>
      <span>第二、三段</span>
      <span>${srcMark("C")} 级仿写</span>
    </div>
  </header>
  <div class="theme-brief">
    <p><b>假设题目</b>${escapeHtml(theme.prompt.replace(/^假设题目：/, ""))}</p>
    <p><b>考法提示</b>${escapeHtml(theme.note.replace(/^考法：/, ""))}</p>
  </div>
  <div class="theme-set-bar">
    <div class="theme-set-tabs"><a href="#/templates">作文模板页</a></div>
    <div class="theme-set-actions">
      <button type="button" class="btn btn-sm" data-theme-action="shuffle">随机组合</button>
      <button type="button" class="btn btn-sm" data-theme-action="reset">全部默认</button>
    </div>
  </div>
  <p class="theme-hint">本页只用作文模板页里的句子拼第二、三段；第一段图画/图表去模板页选。点每句右上角的「写法」切换模板；青绿色高亮是主题固定短语。</p>
  ${paragraph(2, blocks, map, values)}
  ${paragraph(3, blocks, map, values)}
  <section class="theme-core" aria-labelledby="theme-core-title">
    <h3 id="theme-core-title">本主题核心短语</h3>
    <div class="theme-core-grid">
      ${theme.core.map(([en, zh]) => `<div class="theme-core-item"><b>${escapeHtml(en)}</b><span>${escapeHtml(zh)}</span></div>`).join("")}
    </div>
  </section>
  <section class="theme-angles" aria-labelledby="theme-angles-title">
    <h3 id="theme-angles-title">可能涉及的方面</h3>
    <div class="theme-angle-list">${theme.angles.map((angle) => `<span>${escapeHtml(angle)}</span>`).join("")}</div>
  </section>`;
}

export function themeView(query = {}) {
  const theme = findTheme(query.t) || findTheme(currentThemeId) || THEMES[0];
  currentThemeId = theme.id;
  const data = THEME_COMPOSE[theme.id];
  const blocks = blocksFor(theme);
  const map = picksFor(theme, blocks);
  const values = themeValues(theme, data);
  const category = THEME_CATEGORIES.find((item) => item.id === theme.category);

  const side = THEME_CATEGORIES.map((cat) => {
    const list = THEMES.filter((item) => item.category === cat.id);
    return `<section class="theme-cat">
      <h3>${escapeHtml(cat.name)}<small>${escapeHtml(cat.en)}</small></h3>
      <ul>
        ${list.map((item) => `<li><a href="#/themes?t=${item.id}" class="${item.id === theme.id ? "is-active" : ""}"${item.id === theme.id ? ' aria-current="true"' : ""}>${escapeHtml(item.zh)}</a></li>`).join("")}
      </ul>
    </section>`;
  }).join("");

  const mobileOptions = THEME_CATEGORIES.map((cat) => `<optgroup label="${escapeHtml(cat.name)}">
    ${THEMES.filter((item) => item.category === cat.id).map((item) => `<option value="${item.id}"${item.id === theme.id ? " selected" : ""}>${escapeHtml(item.zh)}</option>`).join("")}
  </optgroup>`).join("");

  return `<section class="view view-themes">
    ${pageHead({
      eyebrow: "THEME BANK · 主题库",
      title: "先定主题，再套模板",
      desc: "左边选主题，右边只用作文模板页的句子拼第二、三段；青绿色高亮是主题短语。第一段图画/图表在作文模板页。",
    })}

    <div class="mode-tabs">
      <a href="#/recite">背诵模板</a>
      <a href="#/universal">通用模板</a>
      <a href="#/templates">作文模板</a>
      <a class="is-active" href="#/themes">主题库</a>
      <a href="#/dictation">默写自测</a>
      <a href="#/memory">卡片背诵</a>
    </div>

    <div class="theme-bank">
      <aside class="theme-side" aria-label="主题目录">
        <div class="theme-side-head">
          <h2>主题目录</h2>
          <span>${THEMES.length} 个主题 · ${THEME_CATEGORIES.length} 类</span>
        </div>
        ${side}
      </aside>
      <div class="theme-main">
        <label class="theme-mobile-picker">选择主题
          <select id="theme-select" aria-label="选择主题">${mobileOptions}</select>
        </label>
        <article class="theme-article" id="theme-article">${articleHtml(theme, blocks, map, values)}</article>
        <p class="theme-foot-note">当前分类：${escapeHtml(category?.name || "")}。本页只拼第二、三段；<a href="#/templates">作文模板页</a>有第一段图画/图表和更多候选句；宏大表达可去<a href="#/corpus">语料库</a>，或对照<a href="#/exams">历年真题示例</a>。</p>
      </div>
    </div>

    ${footer()}
  </section>`;
}

export function themeAction(el) {
  const theme = findTheme(currentThemeId) || THEMES[0];
  const blocks = blocksFor(theme);
  const map = picksFor(theme, blocks);
  const action = el.dataset.themeAction;
  let focusSelector = null;

  if (action === "shuffle") {
    for (const block of blocks) map[block.id] = Math.floor(Math.random() * block.ids.length);
    focusSelector = '[data-theme-action="shuffle"]';
  } else if (action === "reset") {
    for (const block of blocks) map[block.id] = 0;
    focusSelector = '[data-theme-action="reset"]';
  } else {
    const blockId = el.dataset.themeVariant;
    const pick = Number(el.dataset.themePick);
    const block = blocks.find((item) => item.id === blockId);
    if (!block) return;
    map[blockId] = Math.min(Math.max(pick, 0), block.ids.length - 1);
    focusSelector = `[data-theme-variant="${blockId}"][data-theme-pick="${map[blockId]}"]`;
  }

  const article = document.querySelector(".theme-article");
  if (!article) return;
  const values = themeValues(theme, THEME_COMPOSE[theme.id]);
  article.innerHTML = articleHtml(theme, blocks, map, values);
  const target = focusSelector ? article.querySelector(focusSelector) : null;
  if (target) target.focus({ preventScroll: true });
}

export function initThemeBank() {
  const select = document.getElementById("theme-select");
  if (!select) return;
  select.addEventListener("change", () => {
    const params = new URLSearchParams();
    params.set("t", select.value);
    location.hash = `#/themes?${params.toString()}`;
  });
}
