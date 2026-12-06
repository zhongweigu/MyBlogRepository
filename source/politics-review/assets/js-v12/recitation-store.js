import { units } from './data/recitation.js';

export const unitById = new Map(units.map(unit => [unit.id, unit]));
export const storageKey = 'politics.recitation.v1';
export const groupSize = 10;
const randomInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const choose = items => items[randomInt(0, items.length - 1)];
const empty = () => ({ count: 0, records: {}, pinned: {}, group: [], current: null });
let memory = empty();
let localOnly = false;

export function readSession() {
  if (!localOnly) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) memory = JSON.parse(raw);
    } catch { localOnly = true; }
  }
  return memory;
}

export function saveSession(state) {
  memory = state;
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { localOnly = true; }
}

export const temporarySession = () => localOnly;

function selectUnit(state) {
  const fresh = units.filter(unit => !state.records[unit.id]);
  const reviewed = units.filter(unit => state.records[unit.id]);
  const deadline = unit => Math.min(state.records[unit.id].due, state.pinned[unit.id] ?? Infinity);
  const due = reviewed.filter(unit => deadline(unit) <= state.count);
  // Reserve two places per group for forward progress even with a large review backlog.
  if (fresh.length && (!due.length || state.group.length % 5 === 0)) {
    const card = fresh[0].card;
    const nearby = fresh.filter(unit => unit.card === card).slice(0, 3);
    // Introduce each source with its opening question before shuffling nearby details.
    return reviewed.some(unit => unit.card === card) ? choose(nearby) : nearby[0];
  }
  // Keep overdue familiar questions from displacing all weak or manually pinned ones.
  const pinned = due.filter(unit => state.pinned[unit.id] <= state.count);
  const weak = due.filter(unit => !state.records[unit.id].streak);
  let pool = due.length ? due : reviewed;
  if (pinned.length && state.count % 3 === 1) pool = pinned;
  else if (weak.length && state.count % 3 !== 0) pool = weak;
  const firstDue = Math.min(...pool.map(deadline));
  return choose(pool.filter(unit => deadline(unit) === firstDue));
}

export function startQuestion(state) {
  if (state.current || state.group.length === groupSize) return;
  const unit = selectUnit(state);
  state.current = { id: unit.id, result: null, review: !!state.records[unit.id] };
}

export function reveal(state, result) {
  const current = state.current;
  if (!current || current.result) return;
  const id = current.id;
  const previous = state.records[id];
  const streak = result === 'known' ? (previous?.streak || 0) + 1 : 0;
  state.count++;
  const gap = streak ? randomInt(13, 19) * 2 ** Math.min(5, streak - 1) : randomInt(3, 6);
  state.records[id] = { streak, due: state.count + gap };
  if (Object.hasOwn(state.pinned, id)) state.pinned[id] = state.count + randomInt(18, 22);
  current.result = result;
}

export function correctResult(state) {
  if (state.current?.result !== 'known') return;
  state.current.result = 'weak';
  state.records[state.current.id] = { streak: 0, due: state.count + randomInt(3, 6) };
}

export function advance(state) {
  if (!state.current?.result) return;
  state.group.push({ id: state.current.id, result: state.current.result });
  state.current = null;
  startQuestion(state);
}

export function togglePin(state, id) {
  if (!unitById.has(id)) return;
  if (Object.hasOwn(state.pinned, id)) delete state.pinned[id];
  else state.pinned[id] = state.count + randomInt(18, 22);
}

