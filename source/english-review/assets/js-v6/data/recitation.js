// 卡片背诵题库：从背诵模板六类、应用文 13 类、七类语料自动派生。
// 中文是题面，英文是答案；ID 与 data/ 里的顺序绑定：修订措辞不改 ID，新增句请追加到 section/槽位末尾，
// 插到中间会顺移后续序号并让旧进度错位。新增内容只用未用过的 ID。
// 本文件只读派生，不另存副本；模板/语料改动后题库自动变化。

import { RECITE_GROUPS } from "./recite-groups.js";
import { LETTER_TPL } from "./letter-templates.js";
import { LETTERS } from "./letters.js";
import { CORPUS, EXTRA_CORPUS } from "./corpus.js";
import { LIFE_CORPUS } from "./life-corpus.js";
import { UNIVERSAL_GROUPS } from "./universal.js";

const SLOT_NAME = {
  behavior: "个人行为",
  outcome: "个人成果",
  field: "政策领域",
  capacity: "政策能力",
  effect: "社会效果",
  strategy: "相关战略",
  change: "社会变化",
};

const PHASES = [
  ["opening", "开头"],
  ["body", "主体"],
  ["closing", "结尾"],
];

const cards = new Map();
const cardNames = new Map();

function card(id, name) {
  if (!cards.has(id)) {
    cards.set(id, []);
    cardNames.set(id, name);
  }
  return cards.get(id);
}

// 一、背诵模板六类：一张卡 = 一个 section（4–12 句）
for (const group of RECITE_GROUPS) {
  for (const section of group.sections) {
    const id = `tpl:${group.id}:${section.id}`;
    // 寓意/分析/结尾/衔接各组的 section 名已带类别前缀，去掉后避免“五、结尾 · 结尾 · 总结”。
    const sectionLabel = section.name.replace(/^(寓意|分析|结尾|衔接) · /, "");
    const name = `${group.no}、${group.name} · ${sectionLabel}`;
    const list = card(id, name);
    section.items.forEach((item, i) => {
      list.push({
        id: `${id}:${i}`,
        card: id,
        scope: `tpl:${group.id}`,
        question: item.zh || "",
        answer: item.en || "",
        note: item.use || "",
        noteLabel: "用在哪",
        source: item.src || "C",
      });
    });
  }
}

// 二、应用文：一张卡 = 一类信的一个段落
for (const letter of LETTERS) {
  const tpl = LETTER_TPL[letter.id];
  if (!tpl) continue;
  for (const [key, phase] of PHASES) {
    const items = tpl[key] || [];
    if (!items.length) continue;
    const id = `letter:${letter.id}:${key}`;
    const list = card(id, `应用文 · ${letter.name} · ${phase}`);
    items.forEach((item, i) => {
      list.push({
        id: `${id}:${i}`,
        card: id,
        scope: "letters",
        question: item.zh || "",
        answer: item.en || "",
        note: item.use || letter.use || "",
        noteLabel: "用在哪",
        source: "C",
      });
    });
  }
}

// 三、语料：一张卡 = 一个价值观的一个槽位
for (const value of CORPUS) {
  for (const [slot, slotName] of Object.entries(SLOT_NAME)) {
    const list = value.slots[slot] || [];
    if (!list.length) continue;
    const id = `corpus:${value.id}:${slot}`;
    const bucket = card(id, `语料 · ${value.name} · ${slotName}`);
    list.forEach((entry, i) => {
      if (slot === "strategy") {
        bucket.push({
          id: `${id}:${i}`,
          card: id,
          scope: `corpus:${value.id}`,
          question: entry.zh || "",
          answer: entry.en || "",
          note: value.themes || "",
          noteLabel: "适用主题",
          source: "A",
        });
        (entry.subs || []).forEach(([zh, en], j) => {
          bucket.push({
            id: `${id}:${i}:sub${j}`,
            card: id,
            scope: `corpus:${value.id}`,
            question: zh || "",
            answer: en || "",
            note: entry.zh || "",
            noteLabel: "所属战略",
            source: "A",
          });
        });
      } else {
        bucket.push({
          id: `${id}:${i}`,
          card: id,
          scope: `corpus:${value.id}`,
          question: entry[1] || "",
          answer: entry[0] || "",
          note: value.themes || "",
          noteLabel: "适用主题",
          source: "A",
        });
      }
    });
  }
}

// 四、选背：原 PDF 末尾单列
{
  const id = "corpus:extra";
  const list = card(id, "语料 · 选背 · 总论");
  EXTRA_CORPUS.forEach(([en, zh], i) => {
    list.push({
      id: `${id}:${i}`,
      card: id,
      scope: "corpus:extra",
      question: zh || "",
      answer: en || "",
      note: "原 PDF 末尾单列",
      noteLabel: "出处",
      source: "A",
    });
  });
}

// 五、通用模板：议论文、主题句、表达、论述、图表、图画、书信
for (const group of UNIVERSAL_GROUPS) {
  for (const section of group.sections) {
    const id = `uni:${group.id}:${section.id}`;
    const list = card(id, `${group.no}、${group.name} · ${section.name}`);
    section.items.forEach((item, i) => {
      list.push({
        id: `${id}:${i}`,
        card: id,
        scope: `uni:${group.id}`,
        question: item.zh || "",
        answer: item.en || "",
        note: item.use || "",
        noteLabel: "用在哪",
        source: item.src || "C",
      });
    });
  }
}

// 六、生活常用名词：一张卡 = 一个生活场景
for (const category of LIFE_CORPUS) {
  const id = `corpus:life:${category.id}`;
  const list = card(id, `语料 · 生活名词 · ${category.name}`);
  category.items.forEach(([en, zh], i) => {
    list.push({
      id: `${id}:${i}`,
      card: id,
      scope: "corpus:life",
      question: zh || "",
      answer: en || "",
      note: category.name,
      noteLabel: "场景",
      source: "C",
    });
  });
}

export const cardOrder = [...cards.keys()];
export const units = cardOrder.flatMap((id) => cards.get(id));
export const unitById = new Map(units.map((unit) => [unit.id, unit]));
export const cardName = (id) => cardNames.get(id) || id;

export const DEFAULT_SCOPE = "all";

const scopeUnits = (scope) => units.filter((unit) => unit.scope === scope);

export const SCOPES = [
  { value: "all", label: `全部（${units.length} 条）` },
  {
    label: "通用模板",
    options: UNIVERSAL_GROUPS.map((group) => ({
      value: `uni:${group.id}`,
      label: `${group.no}、${group.name}（${scopeUnits(`uni:${group.id}`).length} 条）`,
    })),
  },
  {
    label: "背诵 · 六类",
    options: RECITE_GROUPS.map((group) => ({
      value: `tpl:${group.id}`,
      label: `${group.no}、${group.name}（${scopeUnits(`tpl:${group.id}`).length} 条）`,
    })),
  },
  { value: "letters", label: `应用文（${LETTERS.length} 类，${scopeUnits("letters").length} 条）` },
  {
    label: "语料 · 七类",
    options: CORPUS.map((value) => ({
      value: `corpus:${value.id}`,
      label: `语料 · ${value.name}（${scopeUnits(`corpus:${value.id}`).length} 条）`,
    })),
  },
  { value: "corpus:extra", label: `语料 · 选背（${scopeUnits("corpus:extra").length} 条）` },
  { value: "corpus:life", label: `语料 · 生活名词（14 类，${scopeUnits("corpus:life").length} 条）` },
];

const VALID_SCOPES = new Set([
  "all",
  "letters",
  "corpus:extra",
  "corpus:life",
  ...UNIVERSAL_GROUPS.map((group) => `uni:${group.id}`),
  ...RECITE_GROUPS.map((group) => `tpl:${group.id}`),
  ...CORPUS.map((value) => `corpus:${value.id}`),
]);

export function normalizeScope(scope) {
  return VALID_SCOPES.has(scope) ? scope : DEFAULT_SCOPE;
}

export function unitsForScope(scope) {
  const value = normalizeScope(scope);
  return value === "all" ? units.slice() : units.filter((unit) => unit.scope === value);
}

export function scopeLabel(scope) {
  const value = normalizeScope(scope);
  for (const group of SCOPES) {
    if (group.value === value) return group.label;
    const hit = (group.options || []).find((option) => option.value === value);
    if (hit) return hit.label;
  }
  return "全部";
}
