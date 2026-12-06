import {
  topicById, chapterById, subjectOf, topicsOfChapter, questionById, chainsOfTopic, adjacentTopics,
} from '../data/index.js';
import { chapterStats } from '../stats.js';
import { today } from '../store.js';
import {
  icon, escapeHtml, importanceBars, tag, footer, sectionHead, segmentedLevel, dueLabel, subjectClass,
} from '../ui.js';
import { questionCard } from '../components/question-card.js';
import { afterArticle } from '../article.js';
import { DIAGRAMS } from '../data/diagrams.js';
import { EXAM_APPROACHES } from '../data/exam-approaches.js';
import { recallPrompts } from '../study.js';

export function topicView(store, topicId) {
  const topic = topicById.get(topicId);
  if (!topic) return null;
  const chapter = chapterById.get(topic.chapter);
  const subject = subjectOf(topic.chapter);
  const entry = store.entry(topic.id);
  const level = entry?.level || 0;
  const questions = (topic.questions || []).map((id) => questionById.get(id)).filter(Boolean);
  const links = (topic.links || []).map((l) => ({ ...l, topic: topicById.get(l.to) })).filter((l) => l.topic);
  const chains = chainsOfTopic(topic.id);
  const { prev, next, index } = adjacentTopics(topic.id);
  const siblings = topicsOfChapter(topic.chapter);
  const cstats = chapterStats(store, topic.chapter);
  const t = today();
  const diagrams = representativeFigures(topic);
  const prompts = topic.recall ? [topic.recall] : recallPrompts(topic);
  const approach = EXAM_APPROACHES[topic.id];

  return `<section class="view view-topic ${subjectClass(subject?.id)}">
    <nav class="breadcrumb" aria-label="面包屑">
      <a href="#/map?subject=${subject?.id || 'ds'}">知识地图</a>
      <span class="bc-sep">/</span>
      <a href="#/map?subject=${subject?.id || 'ds'}">${escapeHtml(subject?.name || '')}</a>
      <span class="bc-sep">/</span>
      <a href="#/chapter/${chapter.id}">${chapter.no} ${escapeHtml(chapter.short)}</a>
      <span class="bc-sep">/</span>
      <span class="bc-current">考点 ${String(topic.order).padStart(2, '0')}</span>
    </nav>

    <div class="topic-layout">
      <aside class="topic-rail">
        <div class="rail-sticky">
          <p class="eyebrow">IN THIS CHAPTER</p>
          <a class="rail-chapter" href="#/chapter/${chapter.id}">
            <span class="rc-no">${chapter.no}</span>
            <span class="rc-title">${escapeHtml(chapter.short)}<small>${siblings.length} 个考点</small></span>
          </a>
          <nav class="rail-topics" aria-label="本章考点">
            ${siblings.map((s) => `<a class="rail-topic ${s.id === topic.id ? 'is-active' : ''}" href="#/topic/${s.id}">
              <span class="rt-dot level-${store.levelOf(s.id)}"></span>
              <span class="rt-title">${String(s.order).padStart(2, '0')} ${escapeHtml(s.title)}</span>
            </a>`).join('')}
          </nav>
          <div class="rail-progress">
            <div class="rp-head"><span>本章进度</span><b>${cstats.pct}%</b></div>
            <div class="rp-track"><i style="width:${cstats.pct}%"></i></div>
          </div>
          <button type="button" class="btn btn-sm btn-block" data-action="start-chapter-runner" data-chapter="${chapter.id}">${icon('play', 14)} 滚动本章</button>
        </div>
      </aside>

      <article class="topic-article">
        <header class="topic-head">
          <p class="eyebrow">${subject?.name || ''} · CHAPTER ${chapter.no} · 考点 ${String(topic.order).padStart(2, '0')}</p>
          <h1>${escapeHtml(topic.title)}</h1>
          <p class="topic-subtitle">${escapeHtml(topic.kicker)}</p>
          <div class="topic-meta">
            <span class="meta-block"><span class="meta-label">考频</span>${importanceBars(topic.importance)}</span>
            <span class="meta-block"><span class="meta-label">题型</span>${(topic.exam?.types || []).map((x) => tag(x, 'plain')).join('')}</span>
            <span class="meta-block"><span class="meta-label">年份</span><span class="meta-years">${(topic.exam?.years || []).join(' · ') || '—'}</span></span>
            <span class="meta-block"><span class="meta-label">真题</span><span>${questions.length} 道</span></span>
          </div>
        </header>

        <section class="takeaway review-topic-recall" id="recite">
          <h2>先回忆</h2>
          <ul>${prompts.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ul>
          <a class="text-link" href="#/glossary?topic=${topic.id}">做本考点复习卡 ${icon('arrowRight', 14)}</a>
        </section>

        <div class="topic-level-row">
          <span class="eyebrow">掌握度</span>
          ${segmentedLevel(level, topic.id)}
          <span class="tl-hint">${entry?.last ? `上次 ${shortDate(entry.last)} · ` : ''}${entry?.due ? `下次 ${dueLabel(entry.due, t)}` : '标记后自动排期'}</span>
        </div>

        ${links.length ? `<div class="quick-links">
          <span class="ql-label">${icon('link', 12)} 串联</span>
          ${links.slice(0, 4).map((l) => `<a href="#/topic/${l.topic.id}">${escapeHtml(l.topic.title)}</a>`).join('')}
          <a class="ql-more" href="#/map?subject=${subject?.id || 'ds'}">知识地图 ${icon('arrowRight', 12)}</a>
        </div>` : ''}

        <nav class="study-jump" aria-label="本页学习顺序">
          <a href="#recite">01 背诵</a>
          <a href="#understand">02 理解</a>
          <a href="#diagrams">03 图解</a>
          <a href="#questions">04 真题</a>
        </nav>

        <details class="review-topic-solutions">
          <summary>核对背诵清单与答法</summary>
          <section class="study-aids">
          <article class="study-card recite-card">
            <div class="sc-head"><span class="sc-icon">${icon('book', 16)}</span><div><p class="eyebrow">MEMORIZE</p><h2>背诵清单</h2></div><span class="sc-count">${topic.points.length} 条</span></div>
            <p class="sc-take">${topic.takeaway}</p>
            <ol class="recite-list">
              ${topic.points.map((p) => `<li><b>${escapeHtml(p.t)}</b><span>${escapeHtml(p.lead)}</span></li>`).join('')}
            </ol>
            ${topic.pitfalls?.length ? `<div class="sc-pitfalls">
              <b>易错提醒</b>
              <ul>${topic.pitfalls.map((p) => `<li><strong>${escapeHtml(p.t)}</strong>${escapeHtml(p.b)}</li>`).join('')}</ul>
            </div>` : ''}
          </article>

          <article class="study-card answer-card">
            <div class="sc-head"><span class="sc-icon">${icon('target', 16)}</span><h2>${approach ? '考场答法' : '做题核对'}</h2></div>
            ${approach
              ? `<ol class="recite-list">${approach.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`
              : `<p class="answer-hint">按题目给定的条件核对左侧结论。涉及步骤或计算时，写出中间状态或公式，再对照下方正文和题目解析。</p>
                ${questions.length ? '<a class="text-link" href="#questions">看本考点真题</a>' : `<a class="text-link" href="#/questions?chapter=${chapter.id}">看本章题库</a>`}`}
          </article>
          </section>
        </details>

        ${topic.bitfields ? `<section class="topic-visual">
          <p class="eyebrow">STRUCTURE</p>
          ${topic.bitfields.map(renderBitfield).join('')}
        </section>` : ''}

        <section class="study-section" id="understand">
          <header class="study-section-head">
            <div><p class="eyebrow">02 · UNDERSTAND</p><h2>理解：把结论推一遍</h2></div>
            <button type="button" class="text-btn" data-action="print">${icon('print', 14)} 打印</button>
          </header>
          <div class="article-body" id="topic-article">
            <div class="article-loading"><span class="al-dot"></span> 正在展开全文…</div>
          </div>
        </section>

        <section class="study-section" id="diagrams">
          <header class="study-section-head">
            <div><p class="eyebrow">03 · DIAGRAMS</p><h2>图解：把一类题的图抽出来</h2><p>正文里的关键插图集中在这里；先看图回忆流程，再回正文读细节。</p></div>
            <a class="text-link" href="#/diagrams">全部图解 ${icon('arrowRight', 14)}</a>
          </header>
          <div id="topic-figure-strip" class="figure-strip"></div>
          ${diagrams.length ? `<div class="topic-figures">${diagrams.map(renderFigure).join('')}</div>` : ''}
        </section>

        <section class="topic-questions" id="questions">
          ${sectionHead({
            eyebrow: 'VERIFY',
            title: '关联真题',
            desc: questions.length ? '先自己写答案，再展开解析；做完回到上面的背诵清单复盘。' : '这个考点暂时没有配套真题。',
            actions: questions.length ? `<a class="text-link" href="#/questions?subject=${subject?.id || 'ds'}">全部真题 ${icon('arrowRight', 14)}</a>` : '',
          })}
          ${questions.length
            ? questions.map((q) => questionCard(q, { compact: true })).join('')
            : `<div class="no-questions">${icon('file', 18)}<span>可以先跳过，去真题库按章节筛选。</span><a class="text-link" href="#/questions?chapter=${chapter.id}">本章真题 ${icon('arrowRight', 14)}</a></div>`}
        </section>

        ${links.length ? `<section class="links-section">
          ${sectionHead({ eyebrow: 'CONNECT', title: '把点连起来', desc: '这些考点和它共享同一套底层逻辑。' })}
          <div class="link-cards">
          ${links.map((l) => `<a class="link-card" href="#/topic/${l.topic.id}">
              <span class="lc-top"><span class="lc-ch">${chapterById.get(l.topic.chapter)?.no || ''} ${escapeHtml(chapterById.get(l.topic.chapter)?.short || '')}</span>${icon('arrowUpRight', 15)}</span>
              <strong>${escapeHtml(l.topic.title)}</strong>
              <p>${l.why}</p>
            </a>`).join('')}
          </div>
        </section>` : ''}

        ${chains.length ? `<section class="topic-chains">
          ${sectionHead({ eyebrow: 'THREADS', title: '在这条脉络里', desc: '同一个思路，在别的章节还会再出现一次。' })}
          <div class="topic-chain-list">
            ${chains.map((c) => `<div class="topic-chain">
              <div class="tc-head"><span class="eyebrow">${c.subject === 'cross' ? '跨学科' : '本学科'}</span><h4>${escapeHtml(c.title)}</h4><p>${escapeHtml(c.note)}</p></div>
              <div class="tc-steps">
                ${c.steps.map((s, i) => {
                  const tp = topicById.get(s.topic);
                  if (!tp) return '';
                  return `${i ? `<span class="tc-arrow">${icon('arrowRight', 12)}</span>` : ''}<a class="tc-step ${s.topic === topic.id ? 'is-current' : ''}" href="#/topic/${s.topic}">${escapeHtml(s.label)}</a>`;
                }).join('')}
              </div>
            </div>`).join('')}
          </div>
        </section>` : ''}

        <nav class="topic-pager" aria-label="上下考点">
          ${prev ? `<a class="pager-link is-prev" href="#/topic/${prev.id}"><span class="pl-label">${icon('arrowLeft', 14)} 上一个</span><strong>${escapeHtml(prev.title)}</strong></a>` : '<span></span>'}
          ${next ? `<a class="pager-link is-next" href="#/topic/${next.id}"><span class="pl-label">下一个 ${icon('arrowRight', 14)}</span><strong>${escapeHtml(next.title)}</strong></a>` : '<span></span>'}
        </nav>

        <div class="study-bar">
          <div class="study-level">
            <span class="eyebrow">掌握度</span>
            ${segmentedLevel(level, topic.id)}
          </div>
          <div class="study-next">
            <span class="study-due">${entry?.due ? `下次复习：${dueLabel(entry.due, t)}` : '标记后自动排期'}</span>
            ${next ? `<a class="btn btn-primary btn-sm" href="#/topic/${next.id}">下一考点 ${icon('arrowRight', 14)}</a>` : `<a class="btn btn-primary btn-sm" href="#/chapter/${chapter.id}">回到本章 ${icon('arrowRight', 14)}</a>`}
          </div>
        </div>
      </article>
    </div>

    ${footer()}
  </section>`;
}

function shortDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日`;
}

function renderBitfield(bf) {
  return `<section class="bitfield-card">
    <div class="bf-head">
      <div><p class="eyebrow">BIT FIELD</p><h3>${escapeHtml(bf.title)}</h3></div>
      <span class="bf-total">${bf.total} 位</span>
    </div>
    <div class="bf-scroll">
      <div class="bf-bar" style="--total:${bf.total}">
        ${bf.fields.map((f) => `<div class="bf-seg bf-${f.cls}" style="flex:${f.bits}" title="${escapeHtml(f.k)} · ${f.bits} 位">
          <b>${escapeHtml(f.k)}</b>${f.bits >= 4 ? `<small>${f.bits}</small>` : ''}
        </div>`).join('')}
      </div>
    </div>
    ${bf.note ? `<p class="bf-note">${bf.note}</p>` : ''}
  </section>`;
}

function renderTable(table) {
  return `<section class="table-card">
    <div class="table-head">
      <div><p class="eyebrow">COMPARE</p><h3>${escapeHtml(table.title)}</h3></div>
      <span class="table-badge">对比表</span>
    </div>
    <div class="table-scroll">
      <table>
        <thead><tr>${table.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${table.rows.map((row) => `<tr>${row.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
    ${table.note ? `<p class="table-note">${table.note}</p>` : ''}
  </section>`;
}

function renderFigure(fig) {
  const src = fig.src || '';
  const caption = fig.caption || '';
  return `<figure class="topic-figure">
    <a class="figure-link" href="${escapeHtml(src)}" data-action="zoom-image" data-src="${escapeHtml(src)}" data-caption="${escapeHtml(stripTags(caption))}">
      <img src="${escapeHtml(src)}" alt="${escapeHtml(fig.alt || stripTags(caption) || '')}" loading="lazy" decoding="async">
    </a>
    ${caption || fig.why ? `<figcaption>${caption}${fig.why ? `<p>${fig.why}</p>` : ''}</figcaption>` : ''}
  </figure>`;
}

function stripTags(html = '') {
  return String(html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function representativeFigures(topic) {
  const figures = new Map();
  const custom = (topic.figures || []).filter((fig) => String(fig.src || '').endsWith('.svg'));
  const selected = DIAGRAMS.filter((fig) => fig.topic === topic.id);
  for (const fig of [...custom, ...selected]) figures.set(fig.src, fig);
  return [...figures.values()];
}

async function fillFigureStrip(host) {
  const strip = document.getElementById('topic-figure-strip');
  if (!strip) return;
  const available = [...host.querySelectorAll('.article-figure')];
  const shown = new Set([...document.querySelectorAll('.topic-figures img')].map((img) => img.src));
  const hasSelected = DIAGRAMS.some((fig) => fig.topic === host.dataset.topicId);
  const figures = hasSelected ? [] : available.filter((fig) => {
    const img = fig.querySelector('img');
    return img && !shown.has(img.src);
  }).slice(0, 4);
  strip.innerHTML = figures.map((fig) => {
    const link = fig.querySelector('.figure-link');
    const img = fig.querySelector('img');
    const caption = fig.querySelector('figcaption')?.textContent?.trim() || img?.alt || '';
    if (!link || !img) return '';
    return `<button type="button" class="figure-chip" data-action="zoom-image" data-src="${escapeHtml(link.dataset.src || img.src)}" data-caption="${escapeHtml(link.dataset.caption || caption)}">
      <img src="${escapeHtml(img.getAttribute('src') || img.src)}" alt="${escapeHtml(caption)}" loading="lazy" decoding="async">
      <span>${escapeHtml(caption)}</span>
    </button>`;
  }).join('');
  if (!strip.children.length && !document.querySelector('#diagrams .topic-figures')) {
    document.getElementById('diagrams')?.setAttribute('hidden', '');
    document.querySelector('.study-jump a[href="#diagrams"]')?.setAttribute('hidden', '');
  }
}

/**
 * 长文按需加载：首次进入考点时 fetch 静态 HTML，不把 50 篇文章塞进主 JS。
 * 失败时退回 topic.points 的速记版，保证页面仍然可读。
 */
export async function hydrateTopicArticle(topicId, sectionId) {
  const host = document.getElementById('topic-article');
  if (!host) return;
  host.dataset.topicId = topicId;
  const topic = topicById.get(topicId);
  if (!topic) return;

  try {
    const res = await fetch(`/408-review/assets/content/${topicId}.html?v=${topicId === 'coa-2-7' ? '20261206-1' : '20261202-4'}`, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`article ${res.status}`);
    const html = await res.text();
    if (host.dataset.topicId !== topicId) return;
    host.innerHTML = html;
    host.classList.add('is-loaded');
  } catch (err) {
    if (host.dataset.topicId !== topicId) return;
    host.innerHTML = fallbackArticle(topic);
    host.classList.add('is-loaded', 'is-fallback');
  }

  await fillFigureStrip(host);
  if (sectionId && host.isConnected) {
    const section = document.getElementById(sectionId);
    const target = section && host.contains(section) ? section : host;
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  await afterArticle(host);
}

function fallbackArticle(topic) {
  const points = (topic.points || []).map((p) => `<section class="article-fallback-point">
    <h2>${escapeHtml(p.t)}</h2>
    ${p.lead ? `<p class="article-fallback-lead">${escapeHtml(p.lead)}</p>` : ''}
    ${p.body || ''}
  </section>`).join('');
  return `<div class="article-content">
    <p class="article-fallback-note">这个考点的长文还在整理，先保留速记版；下方真题与串联仍然可用。</p>
    ${points}
  </div>`;
}

















