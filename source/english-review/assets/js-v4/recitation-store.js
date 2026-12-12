// 卡片背诵状态：与政治复习台共用同一套作答、间隔与分组规则。
// 额外维护 ignored（忽略库）：被忽略的单元不再进入新题/复习队列，也不计入覆盖率。
import { units, unitById } from "./data/recitation.js";

export { unitById };
export const storageKey = "english.recitation.v1";
export const groupSize = 10;

const randomInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const choose = (items) => items[randomInt(0, items.length - 1)];
const empty = () => ({ count: 0, records: {}, pinned: {}, ignored: {}, group: [], current: null });

let memory = empty();
let localOnly = false;

export function readSession() {
  if (!localOnly) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        memory = {
          ...empty(),
          ...parsed,
          records: parsed.records || {},
          pinned: parsed.pinned || {},
          ignored: parsed.ignored || {},
          group: Array.isArray(parsed.group) ? parsed.group : [],
        };
        // 题库删改后，旧记录里的陌生 ID 不应让页面崩溃。
        for (const field of ["records", "pinned", "ignored"]) {
          for (const id of Object.keys(memory[field])) {
            if (!unitById.has(id)) delete memory[field][id];
          }
        }
        memory.group = memory.group.filter((item) => unitById.has(item.id));
        if (memory.current && (!unitById.has(memory.current.id) || Object.hasOwn(memory.ignored, memory.current.id))) {
          memory.current = null;
        }
      } else {
        // 另一个标签页清空进度后，本页也跟着回到初始状态。
        memory = empty();
      }
    } catch {
      localOnly = true;
    }
  }
  return memory;
}

export function saveSession(state) {
  memory = state;
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    localOnly = true;
  }
}

export const temporarySession = () => localOnly;

const active = (state, unit) => !Object.hasOwn(state.ignored, unit.id);

function selectUnit(state) {
  const fresh = units.filter((unit) => active(state, unit) && !state.records[unit.id]);
  const reviewed = units.filter((unit) => active(state, unit) && state.records[unit.id]);
  if (!fresh.length && !reviewed.length) return null;

  const deadline = (unit) => Math.min(state.records[unit.id].due, state.pinned[unit.id] ?? Infinity);
  const due = reviewed.filter((unit) => deadline(unit) <= state.count);

  // 每组第 1、6 题优先推进新内容，即使旧题积压。
  if (fresh.length && (!due.length || state.group.length % 5 === 0)) {
    const card = fresh[0].card;
    const nearby = fresh.filter((unit) => unit.card === card).slice(0, 3);
    // 每个来源先出开篇题；本卡已经开始后，才在最近 3 个未练单元里随机。
    return reviewed.some((unit) => unit.card === card) ? choose(nearby) : nearby[0];
  }

  // 手动错题、待巩固题、普通逾期题轮流获得机会。
  const pinned = due.filter((unit) => state.pinned[unit.id] <= state.count);
  const weak = due.filter((unit) => !state.records[unit.id].streak);
  let pool = due.length ? due : reviewed;
  if (pinned.length && state.count % 3 === 1) pool = pinned;
  else if (weak.length && state.count % 3 !== 0) pool = weak;
  const firstDue = Math.min(...pool.map(deadline));
  return choose(pool.filter((unit) => deadline(unit) === firstDue));
}

export function startQuestion(state) {
  if (state.current || state.group.length === groupSize) return false;
  const unit = selectUnit(state);
  if (!unit) return false;
  state.current = { id: unit.id, result: null, review: !!state.records[unit.id] };
  return true;
}

export function reveal(state, result) {
  const current = state.current;
  if (!current || current.result) return;
  const id = current.id;
  const previous = state.records[id];
  const streak = result === "known" ? (previous?.streak || 0) + 1 : 0;
  state.count++;
  const gap = streak ? randomInt(13, 19) * 2 ** Math.min(5, streak - 1) : randomInt(3, 6);
  state.records[id] = { streak, due: state.count + gap };
  if (Object.hasOwn(state.pinned, id)) state.pinned[id] = state.count + randomInt(18, 22);
  current.result = result;
}

export function correctResult(state) {
  if (state.current?.result !== "known") return;
  state.current.result = "weak";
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
  if (Object.hasOwn(state.pinned, id)) {
    delete state.pinned[id];
  } else {
    state.pinned[id] = state.count + randomInt(18, 22);
    // 错题库和忽略库互斥：从忽略库恢复时直接进错题库。
    delete state.ignored[id];
  }
}

export function toggleIgnore(state, id) {
  if (!unitById.has(id)) return;
  if (Object.hasOwn(state.ignored, id)) {
    delete state.ignored[id];
    return;
  }

  state.ignored[id] = state.count;
  delete state.pinned[id];

  // 忽略当前题：未揭晓的不计作答；已揭晓的保留本次结果并进入本组复盘。
  if (state.current?.id === id) {
    if (state.current.result && state.group.length < groupSize) {
      state.group.push({ id, result: state.current.result, ignored: true });
    }
    state.current = null;
    if (state.group.length < groupSize) startQuestion(state);
  }
}
