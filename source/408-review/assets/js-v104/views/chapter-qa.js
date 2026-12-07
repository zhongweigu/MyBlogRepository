import { SUBJECT_LIST, chapterById, topicById } from '../data/index.js';
import { REVIEW_CARDS } from '../data/review-cards.js?v=33';
import { pointPrompts } from '../data/chapter-qa-prompts.js?v=33';
import { dialogue } from '../data/chapter-qa-dialogue.js?v=33';
import { extraQa, qaHidden } from '../data/chapter-qa-extra.js?v=33';
import { cardAnswer } from '../study.js';
import { escapeHtml } from '../ui.js';

const cardsByTopic = new Map();
for (const card of REVIEW_CARDS) {
  if (!cardsByTopic.has(card.topic)) cardsByTopic.set(card.topic, []);
  cardsByTopic.get(card.topic).push(card);
}

// 与正文及已核对的课堂口径一致。这里的解析仅供本板块使用。
const explanations = {
  'coa-2-1': {
    '符号扩展与截断': '补码拓宽时向高位复制原符号位；缩窄时丢弃高位、保留低位。只有被丢弃的每一位都等于保留结果的符号位，截断才保值。',
  },
  'coa-3-2': {
    '位扩展：加字长': '地址线和片选共用，各片并行提供不同数据位。字数不变，字长和总位容量增加。',
    '多模块存储器：用并行换带宽': '高位交叉的连续地址集中在同一体；低位交叉的连续字轮流落入各体。若有 m 个体、启动间隔 r、单体周期 T，持续无等待需 mr ≥ T。每次传 W 字节时稳态带宽是 W/r（r 用秒）。',
  },
  'coa-2-4': {
    '强制类型转换：位不变，解释变': '同宽有符号与无符号整数在教材补码模型下保留位串，改变解释；拓宽时按源类型扩展，缩窄时保留低位。整数转浮点需重新编码，可能舍入；有限浮点数转整数向零截断，截断结果须可表示。',
  },
  'os-4-3': {
    '分段地址转换': '先检查段号是否小于段表长度。用段号查得段长和基址，检查非负段内偏移是否小于段长。合法时物理地址＝段基址＋段内偏移，否则触发异常。',
  },
};

const plain = (html) => String(html || '').replace(/<[^>]+>/g, '').trim();

export function questionsFor(topic) {
  const questions = [];
  const byKey = new Map();
  const hidden = new Set(qaHidden[topic.id] || []);
  function add(question, answer, kind) {
    const text = String(question || '').trim();
    if (!text) return;
    const key = text.replace(/[\s？?。]/g, '');
    const existing = byKey.get(key);
    if (existing) {
      // 同一道题只保留一条；若后加入的解析明显更完整，用它替换短解析。
      if (plain(answer).length > plain(existing.answer).length + 10) {
        existing.answer = answer;
        existing.kind = kind;
      }
      return;
    }
    const item = { question: text, answer, kind };
    byKey.set(key, item);
    questions.push(item);
  }
  for (const [question, answer, kind] of dialogue[topic.id] || []) {
    if (hidden.has(question)) continue;
    add(question, '<p>' + escapeHtml(answer) + '</p>', kind);
  }
  for (const [question, answer, kind] of extraQa[topic.id] || []) {
    if (hidden.has(question)) continue;
    add(question, '<p>' + escapeHtml(answer) + '</p>', kind);
  }
  for (const point of topic.points) {
    const prompt = pointPrompts[topic.id]?.[point.t];
    const question = prompt || point.lead;
    const lead = prompt && !point.lead?.endsWith('？') && (point.lead || point.d);
    const correction = explanations[topic.id]?.[point.t];
    const answer = correction ? '<p>' + escapeHtml(correction) + '</p>'
      : (lead ? '<p>' + lead + '</p>' : '') + point.body;
    add(question, answer, '知识点');
  }
  for (const card of cardsByTopic.get(topic.id) || []) {
    if (hidden.has(card.question)) continue;
    add(card.question, cardAnswer(card), card.taskType || '自测');
  }
  for (const trap of topic.pitfalls || []) {
    const title = String(trap.t || '');
    // 只剥掉“整句被引号包住”的外层引号；不能剥掉句末属于术语的右引号。
    const cleanTitle = title.startsWith('“') && title.endsWith('”')
      ? title.slice(1, -1)
      : title;
    // 把“辨析标题”展开成完整判断句：先明确要判断的说法，再问为什么不准确。
    // qaHidden 里仍保留旧题面，因此同时检查旧题面，避免已隐藏的重复项重新出现。
    const label = cleanTitle.replace(/[“”]/g, '');
    // 有些标题是“A 与 B”这类比较项，不是一句错误判断；用“关于……”提问，避免出现“A 与 B 是常见错误”的病句。
    const isComparison = (/与|和/.test(label)
      && !/[是把当看算用只直接一定都就等=<>≤≥忽略混错漏可以有关无关相加无法]/.test(label)
      && !label.includes('参与'))
      || /(判断|关系|区别|比较|用法|计算|选择|理解|区分)$/.test(label);
    const question = isComparison
      ? '关于“' + label + '”，常见的错误理解是什么？请说明正确结论。'
      : '“' + label + '”是常见错误。它具体错在哪里？请说明正确结论。';
    const legacyQuestion = '怎样辨析「' + cleanTitle + '」？';
    if (hidden.has(question) || hidden.has(legacyQuestion)) continue;
    const answer = isComparison
      ? '<p>关于“' + escapeHtml(label) + '”，正确的理解是：' + trap.b + '</p>'
      : '<p>“' + escapeHtml(label) + '”是常见错误。正确的理解是：' + trap.b + '</p>';
    add(question, answer, '易混辨析');
  }
  return questions;
}

const url = (id, n = 1) => '#/qa/' + id + '/' + n;

export function chapterQaView(parts, query) {
  const topic = topicById.get(parts[1]);
  if (!topic) {
    const subject = SUBJECT_LIST.find(s => s.id === query.subject) || SUBJECT_LIST[0];
    return `<section class="view chapter-qa"><header class="lib-hero"><h1>章节问答</h1></header>
      <nav class="lib-tabs" aria-label="科目">${SUBJECT_LIST.map(s => `<a class="lib-tab ${s === subject ? 'is-active' : ''}" href="#/qa?subject=${s.id}">${escapeHtml(s.name)}</a>`).join('')}</nav>
      ${subject.chapters.map(ch => `<section class="qa-chapter"><h2>${escapeHtml(ch.title)}</h2>
        <ul>${ch.topics.map(t => `<li><a href="${url(t.id)}">${escapeHtml(t.title)}</a></li>`).join('')}</ul></section>`).join('')}
    </section>`;
  }
  const chapter = chapterById.get(topic.chapter);
  const items = questionsFor(topic);
  const page = Math.min(items.length, Math.max(1, Number.parseInt(parts[2], 10) || 1));
  const item = items[page - 1];
  const subject = SUBJECT_LIST.find(s => s.id === chapter.subject);
  const topics = subject.chapters.flatMap(ch => ch.topics);
  const next = topics[topics.findIndex(t => t.id === topic.id) + 1];
  return `<section class="view chapter-qa"><nav class="qa-links"><a href="#/qa?subject=${subject.id}">← ${escapeHtml(subject.name)}目录</a>
      <a href="#/topic/${topic.id}">知识库正文 ↗</a></nav>
    <header class="lib-hero"><p>${escapeHtml(chapter.title)}</p><h1>${escapeHtml(topic.title)}</h1></header>
    <article class="qa-current"><p class="qa-count">第 ${page} / ${items.length} 题 · ${escapeHtml(item.kind)}</p>
      <h2>${escapeHtml(item.question)}</h2>
      <details><summary>查看解析</summary><div class="qa-answer">${item.answer}</div></details>
    </article>
    <nav class="qa-links" aria-label="切换题目">
      ${page > 1 ? `<a href="${url(topic.id, page - 1)}">← 上一题</a>` : '<span></span>'}
      ${page < items.length ? `<a href="${url(topic.id, page + 1)}">下一题 →</a>` : next ? `<a href="${url(next.id)}">下一节 · ${escapeHtml(next.title)} →</a>` : `<a href="#/qa?subject=${subject.id}">返回目录</a>`}
    </nav>
    <details class="qa-list"><summary>本节题目（${items.length}）</summary>
      <ol>${items.map((it, i) => `<li><a href="${url(topic.id, i + 1)}"${page === i + 1 ? ' aria-current="page"' : ''}>${escapeHtml(it.question)}</a></li>`).join('')}</ol>
    </details></section>`;
}
