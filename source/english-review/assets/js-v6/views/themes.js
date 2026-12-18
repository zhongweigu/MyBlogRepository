import { THEME_CATEGORIES, THEME_TEMPLATE_SETS, THEMES } from "../data/themes.js";
import { escapeHtml, footer, pageHead, srcMark } from "../ui.js";

let currentThemeId = null;
let currentSetId = null;
const picks = new Map();

const findTheme = (id) => THEMES.find((theme) => theme.id === id);
const findSet = (id) => THEME_TEMPLATE_SETS.find((set) => set.id === id) || THEME_TEMPLATE_SETS[0];
const pickKey = (themeId, setId) => `${themeId}|${setId}`;

function picksFor(themeId, setId) {
  const key = pickKey(themeId, setId);
  if (!picks.has(key)) picks.set(key, {});
  const map = picks.get(key);
  for (const block of findSet(setId).blocks) {
    if (!Number.isInteger(map[block.id]) || map[block.id] < 0 || map[block.id] >= block.variants.length) map[block.id] = 0;
  }
  return map;
}

// 只把【主题短语】替换并高亮；模板句本身用 [[...]] 标出高级搭配。
function renderSentence(template, phrases) {
  let html = escapeHtml(template);
  html = html.replace(/【([a-zA-Z]+)】/g, (_, key) => {
    const phrase = phrases[key];
    return phrase ? `<mark class="theme-phrase">${escapeHtml(phrase)}</mark>` : `【${escapeHtml(key)}】`;
  });
  return html.replace(/\[\[(.+?)\]\]/g, '<mark class="hl">$1</mark>');
}

function assemble(theme, set, map) {
  return set.blocks.map((block) => {
    const index = map[block.id] || 0;
    return block.variants[index].replace(/【([a-zA-Z]+)】/g, (_, key) => theme.phrases[key] || "");
  }).join(" ");
}

function wordCount(theme, set, map) {
  const text = assemble(theme, set, map).replace(/\[\[|\]\]/g, "");
  return (text.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;
}

function blockHtml(block, index, map, theme) {
  const pick = map[block.id] || 0;
  return `<section class="theme-block" data-theme-block="${block.id}">
    <div class="theme-block-head">
      <span class="theme-block-label"><span class="theme-block-no">${String(index + 1).padStart(2, "0")}</span>${escapeHtml(block.label)}</span>
      <div class="theme-variants" role="group" aria-label="${escapeHtml(block.label)}：选择写法">
        ${block.variants.map((_, i) => `<button type="button" class="theme-var${i === pick ? " is-active" : ""}" data-theme-variant="${block.id}" data-theme-pick="${i}" aria-pressed="${i === pick}">写法 ${i + 1}</button>`).join("")}
      </div>
    </div>
    <p class="theme-sentence">${renderSentence(block.variants[pick], theme.phrases)}</p>
  </section>`;
}

function articleHtml(theme, set, map) {
  const category = THEME_CATEGORIES.find((item) => item.id === theme.category);
  return `<header class="theme-article-head">
    <div>
      <p class="eyebrow">${escapeHtml(category?.en || "")} · ${escapeHtml(category?.name || "")}</p>
      <h2 tabindex="-1">${escapeHtml(theme.zh)}</h2>
      <p class="theme-en">${escapeHtml(theme.en)}</p>
    </div>
    <div class="theme-article-meta">
      <span>约 ${wordCount(theme, set, map)} 词</span>
      <span>${escapeHtml(set.name)}</span>
      <span>${srcMark("C")} 级仿写</span>
    </div>
  </header>
  <div class="theme-brief">
    <p><b>假设题目</b>${escapeHtml(theme.prompt.replace(/^假设题目：/, ""))}</p>
    <p><b>考法提示</b>${escapeHtml(theme.note.replace(/^考法：/, ""))}</p>
  </div>
  <div class="theme-set-bar">
    <div class="theme-set-tabs" role="group" aria-label="模板风格">
      ${THEME_TEMPLATE_SETS.map((item) => `<a href="#/themes?t=${theme.id}&set=${item.id}" class="${item.id === set.id ? "is-active" : ""}">${escapeHtml(item.name)}</a>`).join("")}
    </div>
    <div class="theme-set-actions">
      <button type="button" class="btn btn-sm" data-theme-action="shuffle">随机组合</button>
      <button type="button" class="btn btn-sm" data-theme-action="reset">全部默认</button>
    </div>
  </div>
  <p class="theme-hint">${escapeHtml(set.note)} 点每一句右上角的「写法 1 / 2」切换模板；青绿色高亮是主题固定内容，不随模板更换；黄色高亮是模板里的高级搭配。</p>
  <div class="theme-sentence-list">
    ${set.blocks.map((block, index) => blockHtml(block, index, map, theme)).join("")}
  </div>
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
  const set = findSet(query.set || currentSetId);
  currentThemeId = theme.id;
  currentSetId = set.id;
  const map = picksFor(theme.id, set.id);
  const category = THEME_CATEGORIES.find((item) => item.id === theme.category);

  const side = THEME_CATEGORIES.map((cat) => {
    const list = THEMES.filter((item) => item.category === cat.id);
    return `<section class="theme-cat">
      <h3>${escapeHtml(cat.name)}<small>${escapeHtml(cat.en)}</small></h3>
      <ul>
        ${list.map((item) => `<li><a href="#/themes?t=${item.id}&set=${set.id}" class="${item.id === theme.id ? "is-active" : ""}"${item.id === theme.id ? ' aria-current="true"' : ""}>${escapeHtml(item.zh)}</a></li>`).join("")}
      </ul>
    </section>`;
  }).join("");

  const mobileOptions = THEME_CATEGORIES.map((cat) => `<optgroup label="${escapeHtml(cat.name)}">
    ${THEMES.filter((item) => item.category === cat.id).map((item) => `<option value="${item.id}"${item.id === theme.id ? " selected" : ""}>${escapeHtml(item.zh)}</option>`).join("")}
  </optgroup>`).join("");

  return `<section class="view view-themes">
    ${pageHead({
      eyebrow: "THEME BANK · 主题库",
      title: "先定主题，再组装文章",
      desc: "左边选主题，右边每一句都是模板模块。青绿色高亮是主题固定内容；黄色高亮是模板搭配，切换写法时只换这一层。先看段落怎么推进，再换你自己的主题词。",
    })}

    <div class="mode-tabs">
      <a href="#/recite">背诵模板</a>
      <a href="#/universal">通用模板</a>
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
        <article class="theme-article" id="theme-article">${articleHtml(theme, set, map)}</article>
        <p class="theme-foot-note">当前分类：${escapeHtml(category?.name || "")}。所有主题共用两套模板；主题短语与模板都按 C 级仿写，不冒充真题原文。宏大层面还可去<a href="#/corpus">语料库</a>取个人 / 社会 / 国家表达，或对照<a href="#/exams">历年真题示例</a>。</p>
      </div>
    </div>

    ${footer()}
  </section>`;
}

export function themeAction(el) {
  const theme = findTheme(currentThemeId) || THEMES[0];
  const set = findSet(currentSetId);
  const map = picksFor(theme.id, set.id);
  const action = el.dataset.themeAction;
  let focusSelector = null;

  if (action === "shuffle") {
    for (const block of set.blocks) map[block.id] = Math.floor(Math.random() * block.variants.length);
    focusSelector = '[data-theme-action="shuffle"]';
  } else if (action === "reset") {
    for (const block of set.blocks) map[block.id] = 0;
    focusSelector = '[data-theme-action="reset"]';
  } else {
    const blockId = el.dataset.themeVariant;
    const pick = Number(el.dataset.themePick);
    const block = set.blocks.find((item) => item.id === blockId);
    if (!block) return;
    map[blockId] = Math.min(Math.max(pick, 0), block.variants.length - 1);
    focusSelector = `[data-theme-variant="${blockId}"][data-theme-pick="${map[blockId]}"]`;
  }

  const article = document.querySelector(".theme-article");
  if (!article) return;
  article.innerHTML = articleHtml(theme, set, map);
  const target = focusSelector ? article.querySelector(focusSelector) : null;
  if (target) target.focus({ preventScroll: true });
}

export function initThemeBank() {
  const select = document.getElementById("theme-select");
  if (!select) return;
  select.addEventListener("change", () => {
    const params = new URLSearchParams();
    params.set("t", select.value);
    params.set("set", currentSetId || THEME_TEMPLATE_SETS[0].id);
    location.hash = `#/themes?${params.toString()}`;
  });
}
