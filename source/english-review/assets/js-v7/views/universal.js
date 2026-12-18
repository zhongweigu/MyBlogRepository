import { UNIVERSAL_GROUPS } from "../data/universal.js";
import { escapeHtml, footer, icon, pageHead, renderEn, srcMark } from "../ui.js";

const TOTAL = UNIVERSAL_GROUPS.reduce(
  (n, group) => n + group.sections.reduce((m, section) => m + section.items.length, 0),
  0,
);

const countOf = (group) => group.sections.reduce((n, section) => n + section.items.length, 0);

function sectionHtml(section) {
  if (!section.items.length) return "";
  return `<section class="uni-section" id="u-${section.id}">
    <div class="uni-section-head">
      <h3>${escapeHtml(section.name)}</h3>
      <span class="uni-count">${section.items.length} 句</span>
    </div>
    ${section.hint ? `<p class="uni-hint">${escapeHtml(section.hint)}</p>` : ""}
    <ol class="uni-list">
      ${section.items.map((item, i) => `<li class="uni-row">
        <span class="uni-num">${String(i + 1).padStart(2, "0")}</span>
        <div class="uni-row-body">
          <p class="uni-en">${renderEn(item.en)}</p>
          <p class="uni-zh">${escapeHtml(item.zh || "")}${item.use ? `<span class="uni-use">· ${escapeHtml(item.use)}</span>` : ""}${srcMark(item.src || "C")}</p>
        </div>
      </li>`).join("")}
    </ol>
  </section>`;
}

function sectionIndex(group) {
  return `<nav class="uni-section-index" aria-label="本类小节">
    ${group.sections.map((section) => `<a href="#u-${section.id}" data-local-anchor>${escapeHtml(section.name)}</a>`).join("")}
  </nav>`;
}

export function universalView(query = {}) {
  const active = UNIVERSAL_GROUPS.find((group) => group.id === query.g) || UNIVERSAL_GROUPS[0];
  const count = countOf(active);

  return `<section class="view view-universal">
    ${pageHead({
      eyebrow: "UNIVERSAL · 通用模板",
      title: "换掉【话题】里的词，就能换一道题",
      desc: "七类骨架：议论文、主题句、万能表达、论述方法、图表、图画、书信。<mark class=\"hl\">高亮</mark>是要重点记的搭配，【话题】这类括号是可替换的主题词或数据位。新写句为 C 级，先核对再用。",
    })}

    <div class="mode-tabs">
      <a href="#/recite">背诵模板</a>
      <a class="is-active" href="#/universal">通用模板</a>
      <a href="#/templates">作文模板</a>
      <a href="#/themes">主题库</a>
      <a href="#/dictation">默写自测</a>
      <a href="#/memory">卡片背诵</a>
    </div>

    <nav class="uni-tabs" aria-label="通用模板分类">
      ${UNIVERSAL_GROUPS.map((group) => `<a href="#/universal?g=${group.id}" class="${group.id === active.id ? "is-active" : ""}">
        <b>${group.no}</b><span>${escapeHtml(group.name)}</span><small>${countOf(group)}</small>
      </a>`).join("")}
    </nav>

    <div class="uni-summary">
      <div>
        <p class="eyebrow">${escapeHtml(active.en)}</p>
        <h2>${escapeHtml(active.no)}、${escapeHtml(active.name)}</h2>
        <p>${escapeHtml(active.note)}</p>
      </div>
      <div class="uni-summary-side">
        <span class="uni-total">${count} 句</span>
        <a class="btn btn-primary" href="#/memory?scope=uni%3A${encodeURIComponent(active.id)}">${icon("target", 15)} 背这一组</a>
      </div>
    </div>

    <p class="uni-legend">图例：<mark class="hl">高亮</mark> = 重难点搭配；<span class="slot">【...】</span> = 可替换；C = 通用改写。共 ${TOTAL} 句，全部已加入卡片背诵的范围选项。</p>

    ${sectionIndex(active)}
    ${active.sections.map(sectionHtml).join("")}

    <div class="uni-reuse">
      <h3>已有模板也可直接复用</h3>
      <p>通用页只补骨架；句式参考 2020–2026 真题范文的常见套路，再与现有分组互补，避免同一句重复出现。</p>
      <div class="uni-reuse-links">
        <a href="#/recite?g=analysis">四、分析论证</a>
        <a href="#/recite?g=ending">五、结尾</a>
        <a href="#/recite?g=link">六、衔接</a>
        <a href="#/recite?g=letters">应用文模板</a>
        <a href="#/corpus">七类语料</a>
        <a href="#/themes">主题库</a>
        <a href="#/exams">历年真题示例</a>
      </div>
    </div>

    ${footer()}
  </section>`;
}
