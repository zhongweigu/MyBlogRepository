import { REVIEW_CARDS } from '../data/review-cards.js';
import { SUBJECT_LIST, chapterById, topicById, subjectById } from '../data/index.js';
import { cardAnswer, topicHref } from '../study.js';
import { escapeHtml, icon, footer } from '../ui.js';

const cardsByTopic = new Map();
for (const card of REVIEW_CARDS) {
  if (!cardsByTopic.has(card.topic)) cardsByTopic.set(card.topic, []);
  cardsByTopic.get(card.topic).push(card);
}

function taskType(card) {
  return card.taskType || (card.kind === 'flow' ? '流程' : '概念');
}

export function glossaryView(store, query = {}) {
  const topic = topicById.get(query.topic);
  const chapter = chapterById.get(topic?.chapter || query.chapter);
  const subject = chapter?.subject || (subjectById.has(query.subject) ? query.subject : 'all');
  const subjects = SUBJECT_LIST.filter((s) => subject === 'all' || subject === s.id);
  const groups = subjects.flatMap((s) => s.chapters.map((c) => ({
    ...c,
    subjectName: s.name,
    cards: c.topics.filter((t) => !topic || topic.id === t.id)
      .flatMap((t) => (cardsByTopic.get(t.id) || []).map((card) => ({ card, topic: t }))),
  }))).filter((c) => c.cards.length);
  const cards = groups.flatMap((c) => c.cards);
  const tasks = [...new Set(cards.map(({ card }) => taskType(card)))];

  return `<section class="view view-glossary">
    <header class="lib-hero">
      <h1>复习库</h1>
      <p class="lib-lede">${topic
        ? `${escapeHtml(topic.title)} · <a href="#/glossary?chapter=${chapter.id}">查看本章复习卡</a>`
        : '按已收录的考点练习。先作答，再展开核对。'}</p>
    </header>
    <div class="glossary-toolbar">
      <nav class="lib-tabs" aria-label="科目筛选">
        <a class="lib-tab ${subject === 'all' ? 'is-active' : ''}" href="#/glossary">全部</a>
        ${SUBJECT_LIST.map((s) => `<a class="lib-tab ${subject === s.id ? 'is-active' : ''}" href="#/glossary?subject=${s.id}">${escapeHtml(s.name)}</a>`).join('')}
      </nav>
      <div class="review-card-filters">
        ${topic ? '' : `<label>章节
          <select data-glossary-chapter>
            <option value="">全部章节</option>
            ${groups.map((c) => `<option value="${c.id}" ${chapter?.id === c.id ? 'selected' : ''}>${escapeHtml(subject === 'all' ? `${c.subjectName} · ${c.short}` : c.short)}</option>`).join('')}
          </select>
        </label>`}
        <label>任务
          <select data-glossary-task>
            <option value="">全部任务</option>
            ${tasks.map((task) => `<option value="${escapeHtml(task)}">${escapeHtml(task)}</option>`).join('')}
          </select>
        </label>
        <label class="glossary-search">
          <span>${icon('search', 15)}</span>
          <input type="search" data-glossary-search placeholder="搜考点、别名、问题或答案" aria-label="搜索复习卡片">
        </label>
      </div>
      <p class="review-card-count" role="status">匹配 <b data-glossary-count>${cards.length}</b> 张卡片</p>
    </div>
    ${groups.map((c) => `<section class="glossary-section" data-glossary-group="${c.id}">
      <div class="glossary-section-head"><h2><a href="#/chapter/${c.id}">${escapeHtml(c.short)}</a></h2>
        ${subject === 'all' ? `<p>${escapeHtml(c.subjectName)}</p>` : ''}</div>
      <div class="glossary-grid">${c.cards.map(({ card, topic: t }) => cardItem(card, t)).join('')}</div>
    </section>`).join('')}
    <p class="glossary-empty" data-glossary-empty hidden>没有匹配的复习卡。</p>
    ${footer()}
  </section>`;
}

function cardItem(card, topic) {
  const type = taskType(card);
  const searchText = [topic.title, card.id, card.title, card.question, card.answer, ...(card.aliases || [])].flat().join(' ');
  return `<details class="glossary-item card-${card.kind}" data-term="${escapeHtml(searchText)}" data-task="${escapeHtml(type)}">
    <summary class="gi-head">
      <span class="gi-kind">${escapeHtml(type)}</span>
      <strong>${escapeHtml(card.question || card.title)}</strong>
      <span class="review-card-disclosure" aria-hidden="true">${icon('chevron', 14)}</span>
    </summary>
    <div class="review-card-answer">
      ${cardAnswer(card)}
      ${card.goal ? `<p class="card-goal"><strong>复习目标：</strong>${escapeHtml(card.goal)}</p>` : ''}
      ${card.checkpoints?.length ? `<ul class="card-checks">${card.checkpoints.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` : ''}
      <div class="gi-foot"><a href="${topicHref(topic.id, card.source?.section)}">${escapeHtml(topic.title)} ${icon('arrowRight', 12)}</a></div>
    </div>
  </details>`;
}

export function filterGlossary() {
  const query = document.querySelector('[data-glossary-search]')?.value.trim().toLowerCase();
  const chapter = document.querySelector('[data-glossary-chapter]')?.value;
  const task = document.querySelector('[data-glossary-task]')?.value;
  let shown = 0;
  for (const group of document.querySelectorAll('[data-glossary-group]')) {
    let matches = 0;
    const inChapter = !chapter || chapter === group.dataset.glossaryGroup;
    for (const item of group.querySelectorAll('.glossary-item')) {
      const hit = inChapter && (!task || task === item.dataset.task)
        && (!query || item.dataset.term.toLowerCase().includes(query));
      item.hidden = !hit;
      if (hit) matches += 1;
    }
    group.hidden = matches === 0;
    shown += matches;
  }
  document.querySelector('[data-glossary-empty]').hidden = shown !== 0;
  document.querySelector('[data-glossary-count]').textContent = shown;
}
