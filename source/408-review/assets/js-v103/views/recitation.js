import { units } from '../data/recitation.js';
import { groupSize, unitById, storageKey, readSession, saveSession, temporarySession,
  startQuestion, reveal, correctResult, advance, togglePin } from '../recitation-store.js';

const cards = new Map();
for (const unit of units) {
  if (!cards.has(unit.card)) cards.set(unit.card, []);
  cards.get(unit.card).push(unit);
}
const resultName = value => value === 'known' ? '熟悉' : '待巩固';
const button = (action, label, primary = false) =>
  `<button type="button" class="btn ${primary ? 'btn-primary' : ''}" data-memory="${action}">${label}</button>`;

function pinButton(state, id) {
  const pinned = Object.hasOwn(state.pinned, id);
  return `<button type="button" class="memory-pin" data-memory="pin" data-unit="${id}" aria-pressed="${pinned}">${pinned ? '移出错题库' : '加入错题库'}</button>`;
}

function progress(state) {
  const seen = units.filter(unit => state.records[unit.id]).length;
  const chapter = units.find(unit => !state.records[unit.id])?.card;
  const group = cards.get(chapter) || [];
  const cursor = chapter ? `来源 ${[...cards.keys()].indexOf(chapter)+1} / ${cards.size} · 本考点已练 ${group.filter(u => state.records[u.id]).length}/${group.length}` : '全部记忆单元已练过';
  return `<div class="memory-progress"><div><strong>${cursor}</strong><span>已练 ${seen} / ${units.length} 单元</span></div>
    <progress value="${seen}" max="${units.length}" aria-label="新题学习进度"></progress></div>`;
}

function practice(state) {
  const { id, result, review } = state.current;
  const unit = unitById.get(id);
  const pos = state.group.length + 1;
  return `<article class="memory-card yz-body">
    <header class="memory-meta"><span>本组 ${pos} / ${groupSize}</span><span>${review ? '复习' : '新题'} · 考点 ${unit.card}</span></header>
    <h2 tabindex="-1" class="memory-question">${unit.question}</h2>
    ${result ? `<div class="memory-answer" tabindex="-1"><small>参考答案 · 本次${resultName(result)}</small><div>${unit.answer}</div><a href="#/topic/${unit.card}">查阅考点正文</a></div>` :
      '<button class="memory-blank" type="button" data-memory="weak" aria-label="显示答案并记为待巩固">点击查看答案</button>'}
    <div class="memory-actions">${result
      ? (result === 'known' ? button('correct', '记错了') : '') + button('next', pos === groupSize ? '查看本组' : '下一条', true)
      : button('weak', '不知道') + button('known', '已掌握', true)}</div>
    <footer>${pinButton(state, id)}</footer></article>`;
}

function itemRow(state, item, index, bank) {
  const unit = unitById.get(item.id);
  return `<li><details><summary><span class="memory-meta">${bank ? '' : (index + 1) + ' · '}考点 ${unit.card}${item.result ? ' · ' + resultName(item.result) : ''}</span>
    <span>${unit.question}</span></summary><div class="memory-row-answer">${unit.answer}</div></details>
    ${pinButton(state, item.id)}</li>`;
}

export function recitationView(bank = false) {
  const state = readSession();
  if (!state.current && state.group.length < groupSize && !bank) {
    startQuestion(state);
    saveSession(state);
  }
  const pins = Object.keys(state.pinned).filter(id => unitById.has(id)).sort();
  const summary = !state.current && state.group.length === groupSize;
  let content;
  if (bank || summary) {
    const items = bank ? pins.map(id => ({ id })) : state.group;
    content = `<section class="memory-card yz-body"><h2 tabindex="-1">${bank ? '错题库' : '本组复盘'}</h2>
      <p>${bank ? (items.length ? '已加入的题会定期穿插在背诵中。' : '错题库为空。练习时点「加入错题库」，这道题以后会定期回来。') : '本组 10 次作答 · 熟悉 ' + items.filter(x => x.result === 'known').length + ' 次。点题目核对答案。'}</p>
      <ol class="memory-list">${items.map((item,i) => itemRow(state,item,i,bank)).join('')}</ol>
      ${bank ? '<a class="btn" href="#/recite">返回背诵</a>' : button('group', '开始下一组', true)}</section>`;
  } else content = practice(state);
  const token = [state.count, state.group.length, state.current?.id, state.current?.result].join('/');
  return `<section class="view memory-view" data-session="${token}"><header class="memory-head"><h1>408 背诵</h1>
    <a class="btn" href="#/recite/catalog">全部题库</a><a class="btn" href="${bank ? '#/recite' : '#/recite/bank'}">${bank ? '返回背诵' : '错题库 · ' + pins.length}</a></header>
    ${progress(state)}${content}
    ${temporarySession() ? '<p role="status">浏览器存储不可用，本次进度仅在当前页面保留。</p>' : ''}</section>`;
}

export async function recitationAction(el, redraw) {
  const root = el.closest('[data-session]');
  if (!root) return;
  const act = el.dataset.memory;
  const change = () => {
    const state = readSession();
    const token = [state.count, state.group.length, state.current?.id, state.current?.result].join('/');
    if (root.isConnected && root.dataset.session === token) {
      if (act === 'known' || act === 'weak') reveal(state, act);
      if (act === 'correct') correctResult(state);
      if (act === 'next') advance(state);
      if (act === 'group' && !state.current && state.group.length === groupSize) {
        state.group = [];
        startQuestion(state);
      }
      if (act === 'pin') togglePin(state, el.dataset.unit);
      saveSession(state);
    }
    const opened = [...root.querySelectorAll('li')].map(row => row.querySelector('details').open && row.querySelector('[data-unit]').dataset.unit);
    redraw();
    const view = document.querySelector('.memory-view');
    if (!view) return;
    if (act === 'pin') {
      view.querySelectorAll('li').forEach(row => {
        if (opened.includes(row.querySelector('[data-unit]').dataset.unit)) row.querySelector('details').open = true;
      });
      (view.querySelector(`[data-unit="${el.dataset.unit}"]`) || view.querySelector('a')).focus({ preventScroll: true });
    } else {
      const focus = view.querySelector('.memory-answer, .memory-question, .memory-card h2');
      (view.querySelector('.memory-answer') || focus)?.focus({ preventScroll: true });
      if (act === 'group') view.scrollIntoView({ block: 'start' });
    }
  };
  if (navigator.locks) await navigator.locks.request(storageKey, change);
  else change();
}

