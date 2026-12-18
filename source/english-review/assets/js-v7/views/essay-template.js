import { ESSAY_TEMPLATES, ESSAY_TEMPLATE_COUNT } from "../data/essay-templates.js";
import { footer, pageHead, renderEn } from "../ui.js";

function row(sentence) {
  return `<li class="tpl-row"><span class="tpl-no">${sentence.id.replace(/[^0-9]/g, "").padStart(2, "0")}</span>
    <span class="tpl-en">${renderEn(sentence.text)}</span>
    ${sentence.tag ? `<span class="tpl-tag">${sentence.tag}</span>` : ""}
  </li>`;
}

function group(title, sentences, note = "") {
  return `<section class="tpl-group">
    <div class="tpl-group-head"><h3>${title}</h3><span>${sentences.length} 句</span></div>
    ${note ? `<p class="tpl-note">${note}</p>` : ""}
    <ol class="tpl-list">${sentences.map(row).join("")}</ol>
  </section>`;
}

export function essayTemplateView() {
  return `<section class="view view-essay-template">
    ${pageHead({
      eyebrow: "ESSAY TEMPLATE · 作文模板",
      title: "一套模板，从图画到结尾",
      desc: "按第一段、第二段、第三段整理；英文是主体，<span class=\"slot\">【...】</span>里填主题短语。主题库只用这里的句子拼第二、三段。",
    })}

    <div class="mode-tabs">
      <a href="#/recite">背诵模板</a>
      <a href="#/universal">通用模板</a>
      <a class="is-active" href="#/templates">作文模板</a>
      <a href="#/themes">主题库</a>
      <a href="#/dictation">默写自测</a>
      <a href="#/memory">卡片背诵</a>
    </div>

    <nav class="tpl-index" aria-label="作文模板段落">
      <a href="#tpl-para1" data-local-anchor><b>01</b>第一段 · 图画与图表</a>
      <a href="#tpl-para2" data-local-anchor><b>02</b>第二段 · 开头 / 归因 / 重要性 / 影响</a>
      <a href="#tpl-para3" data-local-anchor><b>03</b>第三段 · 总结 / 行动 / 结尾</a>
    </nav>

    <div class="tpl-guide">
      <p><b>怎么用</b>一段只选 1–2 句，不要把整组都抄进去；<span class="slot">【...】</span>按题填，<b>...</b>表示继续写。第一段图表只列 8 句代表句，具体数据描述法仍在<a href="#/universal">通用模板</a>。</p>
      <p><b>和主题库的关系</b>主题库的 43 个主题只从这里取第二、三段句子，再替换成主题短语；第一段的图画/图表词在本页自行选。去<a href="#/themes">主题库</a>看组合。</p>
    </div>

    <section class="tpl-section" id="tpl-para1">
      <div class="tpl-section-head"><span class="tpl-section-no">01</span><h2>第一段</h2><span>图画与图表</span></div>
      ${group("图画 · 画面描述", ESSAY_TEMPLATES.picture.description, "先写画面，再写对比；细节只选最能支撑主旨的。")}
      ${group("图画 · 寓意引出", ESSAY_TEMPLATES.picture.meaning, "这是从“画”转到“理”的地方；不要停在画面本身。")}
      ${group("图表 · 代表句", ESSAY_TEMPLATES.chart, "只选 8 句：柱、线、饼、表、比例、趋势、对比、组合各一句。")}
    </section>

    <section class="tpl-section" id="tpl-para2">
      <div class="tpl-section-head"><span class="tpl-section-no">02</span><h2>第二段</h2><span>分析论证</span></div>
      ${group("开头", ESSAY_TEMPLATES.body.opening, "承接第一段；第一句不要直接重复图表数字。")}
      ${group("归因", ESSAY_TEMPLATES.body.causes, "按主题选 1–2 句：经济、技术、压力、竞争、价值变化、宏观发展。")}
      ${group("重要性", ESSAY_TEMPLATES.body.importance, "选 1–2 句：主题词、个人能力、品质、愿景，不要全部堆上。")}
      ${group("影响", ESSAY_TEMPLATES.body.impact, "正面、负面、两面各备一句；注意和结论的语气一致。")}
    </section>

    <section class="tpl-section" id="tpl-para3">
      <div class="tpl-section-head"><span class="tpl-section-no">03</span><h2>第三段</h2><span>总结与行动</span></div>
      ${group("总结", ESSAY_TEMPLATES.ending.conclusion, "判断语气：鼓励、紧迫、平衡；只选一句。")}
      ${group("行动", ESSAY_TEMPLATES.ending.action, "个人行动 + 社会行动；不要三句全写。")}
      ${group("结尾", ESSAY_TEMPLATES.ending.closing, "最后一句收束，不要再引新观点。")}
    </section>

    <p class="tpl-footnote">本页共 ${ESSAY_TEMPLATE_COUNT} 句；句子结构参考考研英语一作文常见写法，措辞为 C 级仿写，不冒充真题原文。主题短语见<a href="#/themes">主题库</a>。</p>
    ${footer()}
  </section>`;
}
