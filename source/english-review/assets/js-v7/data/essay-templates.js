// 作文模板：第一段（图画/图表）+ 第二段（开头/归因/重要性/影响）+ 第三段（总结/行动/结尾）。
// 这是主题库唯一可用的句式来源。主题词只负责替换【】里的短语，不再另写模板句。
// 图表只选 8 句代表句；更细的数据描述法仍在 universal / g3-chart 里。

export const ESSAY_TEMPLATES = {
  picture: {
    description: [
      { id: "pic-1", text: "As is vividly depicted in the picture, 【画面内容】." },
      { id: "pic-2", text: "In sharp contrast to the first picture, the second one shows 【对比内容】." },
      { id: "pic-3", text: "Upon closer inspection, we can see that 【细节】." },
      { id: "pic-4", text: "The two pictures present a striking contrast. In the first picture, 【第一幅内容】, whereas in the second, 【第二幅内容】." },
      { id: "pic-5", text: "Accompanying the picture is a caption that reads, “【文字说明】”." },
    ],
    meaning: [
      { id: "pic-6", text: "The seemingly ordinary scene invites us to reflect on a much deeper issue that 【深层问题】." },
      { id: "pic-7", text: "Simple as the picture may seem, it conveys a profound message that 【寓意】." },
      { id: "pic-8", text: "The striking contrast between the two figures invites us to reconsider 【议题】." },
    ],
  },
  chart: [
    { id: "chart-1", text: "The bar chart compares 【类别】 in terms of 【指标】." },
    { id: "chart-2", text: "The line chart illustrates how 【指标】 changed over the period from 【年份】 to 【年份】." },
    { id: "chart-3", text: "The pie chart breaks down 【主题词】 by 【类别】." },
    { id: "chart-4", text: "The table summarises 【数据】 by 【行】 and 【列】." },
    { id: "chart-5", text: "【类别】 accounts for the largest share, at 【比例】." },
    { id: "chart-6", text: "The figure for 【类别】 rose steadily from 【数值】 to 【数值】, with a sharp increase in 【年份】." },
    { id: "chart-7", text: "By contrast, the figure for 【类别】 dropped to 【数值】." },
    { id: "chart-8", text: "Taken together, the two charts offer a fuller picture of 【主题词】." },
  ],
  body: {
    opening: [
      { id: "open-1", text: "The picture serves as a vivid reminder that 【论点】." },
      { id: "open-2", text: "Several factors may account for the trend illustrated above." },
      { id: "open-3", text: "This trend can be attributed to a combination of economic, social and individual factors." },
      { id: "open-4", text: "What is illustrated above reflects a broader trend in contemporary society." },
    ],
    causes: [
      { id: "cause-1", text: "With the steady growth of the economy and the improvement of living standards, people are increasingly willing to 【个体行为】." },
      { id: "cause-2", text: "Rising disposable incomes have enabled more people to 【个体行为】." },
      { id: "cause-3", text: "The rapid development of 【技术或平台】 has made it easier than ever for people to 【个体行为】." },
      { id: "cause-4", text: "The widespread use of 【技术或平台】 has fundamentally changed the way people 【个体行为】." },
      { id: "cause-5", text: "The mounting pressure of modern life leaves people with little time or energy to 【个体行为】." },
      { id: "cause-6", text: "Faced with increasingly intense competition, many individuals tend to 【个体行为】." },
      { id: "cause-7", text: "As people's priorities change, greater emphasis is placed on 【主题词】." },
      { id: "cause-8", text: "At a deeper level, this phenomenon reflects China's sustained economic and social development, as well as people's growing aspirations for a better life." },
      { id: "cause-9", text: "This trend is in line with China's ongoing efforts to 【国家方向】, which have contributed significantly to 【愿景】." },
      { id: "cause-10", text: "People often tend to favor immediate rewards over long-term benefits." },
      { id: "cause-11", text: "The fear of failure often prevents individuals from taking the first step." },
    ],
    importance: [
      { id: "imp-1", text: "【主题词】 plays a crucial role in both personal growth and social progress." },
      { id: "imp-2", text: "In an increasingly complex and competitive world, the ability to 【能力】 has become more important than ever." },
      { id: "imp-3", text: "It enables individuals to 【个体行为】." },
      { id: "imp-4", text: "It equips individuals with 【品质】 needed to 【个体行为】." },
      { id: "imp-5", text: "It lays a solid foundation for 【愿景】." },
      { id: "imp-6", text: "Those who possess this quality are more likely to 【个体行为】." },
      { id: "imp-7", text: "Without 【主题词】, even the most talented individuals may fail to realize their full potential." },
      { id: "imp-8", text: "Were we to ignore the importance of 【主题词】, we might find ourselves ill-prepared for future challenges." },
    ],
    impact: [
      { id: "impact-1", text: "At the individual level, this tendency may undermine people's ability to 【被削弱的能力】.", tag: "负面" },
      { id: "impact-2", text: "At the individual level, this trend may mean greater opportunities to 【个体行为】.", tag: "正面" },
      { id: "impact-3", text: "On a broader scale, this trend may contribute to the development of a more inclusive and dynamic society.", tag: "正面" },
      { id: "impact-4", text: "Although 【主题词】 has greatly improved our efficiency, excessive reliance on it may weaken our ability to think independently.", tag: "两面" },
    ],
  },
  ending: {
    conclusion: [
      { id: "conclusion-1", text: "In light of the above analysis, it is reasonable to conclude that 【结论】." },
      { id: "conclusion-2", text: "From my perspective, this is an encouraging trend that deserves continued support and encouragement.", tag: "正面" },
      { id: "conclusion-3", text: "From my perspective, this is a pressing issue that calls for immediate attention and effective action.", tag: "负面" },
      { id: "conclusion-4", text: "In my view, the key lies in striking a proper balance between 【A】 and 【B】.", tag: "平衡" },
    ],
    action: [
      { id: "act-1", text: "As members of the younger generation, we should take it upon ourselves to 【具体行动】." },
      { id: "act-2", text: "Greater emphasis should be placed on fostering 【品质】 through education and everyday practice." },
      { id: "act-3", text: "Society as a whole should foster an environment in which 【主题词】 is valued and encouraged." },
    ],
    closing: [
      { id: "end-1", text: "Only in this way can we 【社会效果】." },
      { id: "end-2", text: "Ultimately, these efforts can lay a solid foundation for the sustainable development of our society." },
    ],
  },
};

export const ESSAY_TEMPLATE_COUNT = [
  ...ESSAY_TEMPLATES.picture.description,
  ...ESSAY_TEMPLATES.picture.meaning,
  ...ESSAY_TEMPLATES.chart,
  ...ESSAY_TEMPLATES.body.opening,
  ...ESSAY_TEMPLATES.body.causes,
  ...ESSAY_TEMPLATES.body.importance,
  ...ESSAY_TEMPLATES.body.impact,
  ...ESSAY_TEMPLATES.ending.conclusion,
  ...ESSAY_TEMPLATES.ending.action,
  ...ESSAY_TEMPLATES.ending.closing,
].length;
