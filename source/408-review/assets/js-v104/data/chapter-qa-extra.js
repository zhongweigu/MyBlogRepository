import { DS_QA_EXTRA } from './chapter-qa-extra-ds.js?v=3';
import { COA_QA_EXTRA } from './chapter-qa-extra-coa.js?v=3';
import { OS_QA_EXTRA } from './chapter-qa-extra-os.js?v=3';
import { CN_QA_EXTRA } from './chapter-qa-extra-cn.js?v=3';
import { CN_QA_EXTRA2 } from './chapter-qa-extra-cn2.js?v=3';

// 练习题按考点 id 合并；同一考点可分批追加，不覆盖已有题目。
function mergeQa(...groups) {
  const merged = {};
  for (const group of groups) {
    for (const [topicId, items] of Object.entries(group)) {
      merged[topicId] = [...(merged[topicId] || []), ...items];
    }
  }
  return merged;
}

// 四科补充问答按考点 id 合并；同题时由 chapter-qa.js 保留信息量更大的解析。
export const extraQa = mergeQa(DS_QA_EXTRA, COA_QA_EXTRA, OS_QA_EXTRA, CN_QA_EXTRA, CN_QA_EXTRA2);
