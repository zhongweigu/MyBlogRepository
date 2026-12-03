import { units } from '../data/recitation.js';
import { ORDERED_TOPICS } from '../data/index.js';

const subjects = { ds: '数据结构', coa: '计算机组成原理', os: '操作系统', cn: '计算机网络' };
const byTopic = new Map();
for (const unit of units) {
  if (!byTopic.has(unit.card)) byTopic.set(unit.card, []);
  byTopic.get(unit.card).push(unit);
}

export function catalogView(subject) {
  const topics = ORDERED_TOPICS.filter(topic => byTopic.has(topic.id) &&
    (!Object.hasOwn(subjects, subject) || topic.id.startsWith(subject + '-')));
  const count = topics.reduce((sum, topic) => sum + byTopic.get(topic.id).length, 0);
  const nav = [['', '全部'], ...Object.entries(subjects)].map(([id, label]) =>
    `<a class="btn" ${(subject || '') === id ? 'aria-current="page"' : ''} href="#/recite/catalog${id ? '?subject=' + id : ''}">${label}</a>`).join(' ');
  const sections = topics.map(topic => {
    const items = byTopic.get(topic.id);
    const rows = items.map(unit => `<li><details><summary>${unit.question}</summary>
      <div class="memory-row-answer">${unit.answer}</div></details></li>`).join('');
    return `<section class="memory-card"><h2>${topic.id} · ${topic.title}</h2><ol>${rows}</ol></section>`;
  }).join('');
  return `<section class="view memory-view"><header class="memory-head"><h1>背诵题库</h1>
    <a class="btn" href="#/recite">返回背诵</a></header><nav aria-label="按科目筛选">${nav}</nav>
    <p>${topics.length} 个考点 · ${count} 道题。点击题面查看答案。</p>${sections}</section>`;
}
