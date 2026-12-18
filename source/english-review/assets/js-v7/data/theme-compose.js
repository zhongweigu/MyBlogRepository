// 主题库在「作文模板」里的组合配置。
// 只负责给模板句填入主题短语，不再自带另一套模板句。
// compose.causes: 第二段归因句；compose.impact: 第二段影响句；compose.conclusion: 第三段总结句。
// 句子 ID 来自 data/essay-templates.js。

const E = (specificAction, causes, impact, conclusion, extra = {}) => ({
  specificAction,
  ...extra,
  compose: { causes, impact, conclusion },
});

// 中性/负面主题不用“主题词 plays a crucial role / 被 valued”的句子；
// 改用“the ability to ...”与个人行动，避免把问题本身当成值得鼓励的价值。
const NEUTRAL = { importance: ["imp-2"], actions: ["act-1"] };

export const THEME_COMPOSE = {
  // ---------------- 经济与消费 ----------------
  "fuel-ev": E(
    "choose public transport or electric cars for daily commuting",
    ["cause-7", "cause-9"], "impact-3", "conclusion-2",
    { direction: "promote green transport" },
  ),
  "market-product": E(
    "compare products carefully and resist impulse buying",
    ["cause-8", "cause-10"], "impact-3", "conclusion-4",
    { causeNoun: "social media marketing", balanceA: "market vitality", balanceB: "rational consumption", ...NEUTRAL },
  ),
  "consumption-gap": E(
    "spend according to their own needs rather than social comparison",
    ["cause-8", "cause-7"], "impact-3", "conclusion-2",
    NEUTRAL,
  ),
  "delivery": E(
    "order takeaway thoughtfully and respect delivery riders",
    ["cause-4", "cause-7"], "impact-3", "conclusion-4",
    { causeNoun: "mobile delivery platforms", balanceA: "convenience", balanceB: "labour rights and environmental protection", ...NEUTRAL },
  ),
  "ecommerce": E(
    "shop online rationally and check product quality",
    ["cause-4", "cause-10"], "impact-3", "conclusion-4",
    { causeNoun: "online shopping platforms", balanceA: "shopping convenience", balanceB: "rational consumption", ...NEUTRAL },
  ),
  "industry-upgrade": E(
    "keep learning new skills to keep pace with industrial change",
    ["cause-8", "cause-9"], "impact-3", "conclusion-2",
    { direction: "promote innovation-driven development" },
  ),
  // ---------------- 科技与数字生活 ----------------
  "ai-dependence": E(
    "use AI tools critically and verify their output",
    ["cause-4", "cause-10"], "impact-4", "conclusion-4",
    { causeNoun: "AI tools", balanceA: "efficiency", balanceB: "independent thinking", ...NEUTRAL },
  ),
  "ai-information": E(
    "check sources before sharing AI-generated content",
    ["cause-8", "cause-10"], "impact-1", "conclusion-3",
    { causeNoun: "generative AI", negativeVerb: "tell reliable information from false claims", ...NEUTRAL },
  ),
  "digital-governance": E(
    "protect personal data and use digital services responsibly",
    ["cause-4", "cause-8"], "impact-3", "conclusion-4",
    { causeNoun: "digital technology", balanceA: "digital convenience", balanceB: "privacy and security" },
  ),
  "digital-attention": E(
    "turn off notifications and protect time for focused work",
    ["cause-7", "cause-10"], "impact-1", "conclusion-4",
    { negativeVerb: "manage their time and attention wisely", balanceA: "digital convenience", balanceB: "focused attention", ...NEUTRAL },
  ),
  "short-video": E(
    "use short videos for learning rather than endless scrolling",
    ["cause-4", "cause-10"], "impact-1", "conclusion-4",
    { causeNoun: "short-video platforms", negativeVerb: "concentrate for long periods", balanceA: "entertainment and information", balanceB: "deep attention", ...NEUTRAL },
  ),
  // ---------------- 绿色与发展 ----------------
  "green-waste": E(
    "sort waste and reduce unnecessary consumption",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "urban-rural": E(
    "support rural development by buying local products and sharing opportunities",
    ["cause-8", "cause-9"], "impact-3", "conclusion-2",
    { direction: "promote urban-rural integration" },
  ),
  "public-facilities": E(
    "use public facilities responsibly and help maintain them",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "pets-city": E(
    "keep pets on a leash and clean up after them",
    ["cause-7", "cause-8"], "impact-3", "conclusion-4",
    { balanceA: "companionship", balanceB: "public order", ...NEUTRAL },
  ),
  // ---------------- 文化与传承 ----------------
  "tradition": E(
    "take part in traditional festivals and learn a traditional craft",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "heritage-art": E(
    "learn about local heritage and support young artisans",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "domestic-products": E(
    "choose quality domestic products and share their stories",
    ["cause-4", "cause-7"], "impact-3", "conclusion-2",
    { causeNoun: "domestic brands and cultural products" },
  ),
  "china-travel": E(
    "welcome foreign visitors with openness and helpfulness",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "chinese-food": E(
    "learn to cook a traditional dish and share it with others",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "reading": E(
    "set aside time for deep reading and take notes",
    ["cause-7", "cause-10"], "impact-1", "conclusion-4",
    { negativeVerb: "read deeply and think carefully", balanceA: "digital convenience", balanceB: "deep reading", ...NEUTRAL },
  ),
  // ---------------- 教育与学习 ----------------
  "lifelong-learning": E(
    "keep learning new skills beyond formal education",
    ["cause-6", "cause-7"], "impact-3", "conclusion-2",
  ),
  "graduate-education": E(
    "look beyond the degree and develop research skills",
    ["cause-6", "cause-7"], "impact-3", "conclusion-4",
    { balanceA: "access to advanced education", balanceB: "quality and career preparation", ...NEUTRAL },
  ),
  "incentive-education": E(
    "give honest praise and encourage effort",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "family-education": E(
    "spend quality time with children and model good habits",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "independent-thinking": E(
    "question assumptions and compare different sources",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "study-norms": E(
    "cite sources honestly and use AI tools responsibly",
    ["cause-8", "cause-10"], "impact-1", "conclusion-3",
    { causeNoun: "AI tools", negativeVerb: "develop sound study habits and respect intellectual property" },
  ),
  "night-school": E(
    "join a night course and learn something new",
    ["cause-1", "cause-7"], "impact-3", "conclusion-2",
  ),
  "academic-planning": E(
    "weigh personal interest against career prospects",
    ["cause-6", "cause-7"], "impact-3", "conclusion-4",
    { balanceA: "personal interest", balanceB: "employment prospects" },
  ),
  "study-abroad": E(
    "learn from other cultures and bring useful ideas home",
    ["cause-1", "cause-7"], "impact-3", "conclusion-4",
    { balanceA: "international experience", balanceB: "talent retention" },
  ),
  // ---------------- 青年与成长 ----------------
  "companionship": E(
    "put down phones and spend undistracted time with family",
    ["cause-7", "cause-10"], "impact-1", "conclusion-3",
    { negativeVerb: "spend enough time with their children" },
  ),
  "popularity-passion": E(
    "explore personal interests before following the crowd",
    ["cause-6", "cause-7"], "impact-3", "conclusion-2",
  ),
  "confidence": E(
    "speak up in class and take on new challenges",
    ["cause-1", "cause-7"], "impact-3", "conclusion-2",
  ),
  "idol-worship": E(
    "learn from idols' efforts rather than imitating their image",
    ["cause-7", "cause-10"], "impact-1", "conclusion-4",
    { negativeVerb: "form independent judgments", balanceA: "admiration for role models", balanceB: "independent judgment", ...NEUTRAL },
  ),
  "inner-friction": E(
    "break a task into small steps and start today",
    ["cause-10", "cause-11"], "impact-1", "conclusion-3",
    { negativeVerb: "take the first step", ...NEUTRAL },
  ),
  "self-reliance": E(
    "solve a problem independently before asking for help",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "character": E(
    "keep a small habit and finish it consistently",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "life-attitude": E(
    "reframe a setback as a lesson and take the next step",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  "volunteer-youth": E(
    "join a local volunteer program and serve the community",
    ["cause-7", "cause-8"], "impact-3", "conclusion-2",
  ),
  // ---------------- 职业与社会 ----------------
  "career-planning": E(
    "talk to people in the field and test career options early",
    ["cause-6", "cause-7"], "impact-3", "conclusion-2",
  ),
  "practical-experience": E(
    "take an internship and learn from real tasks",
    ["cause-6", "cause-7"], "impact-3", "conclusion-2",
  ),
  "communication": E(
    "put away phones and listen attentively during conversations",
    ["cause-7", "cause-10"], "impact-1", "conclusion-4",
    { negativeVerb: "communicate with greater empathy and patience", balanceA: "online convenience", balanceB: "face-to-face understanding" },
  ),
  "health-life": E(
    "exercise regularly and protect time for sleep",
    ["cause-5", "cause-7"], "impact-3", "conclusion-2",
  ),
};

// 模板里的【主题词】在句首作主语时需要用单数/抽象名词短语；
// 这里给每个主题一个可作主语的名词短语，避免 "new energy vehicles plays" 这类主谓不一致。
export const THEME_SUBJECTS = {
  "fuel-ev": "the shift to new energy vehicles",
  "market-product": "the rise of hit consumer products",
  "consumption-gap": "the change in consumption patterns across generations",
  "delivery": "the growth of the food delivery industry",
  "ecommerce": "the rise of the e-commerce economy",
  "industry-upgrade": "the development of new industries and business forms",
  "ai-dependence": "the use of AI-assisted learning and working",
  "ai-information": "the spread of AI-generated information",
  "digital-governance": "the advance of digital technology and digital governance",
  "digital-attention": "the rise of the attention economy",
  "short-video": "the popularity of short-video culture",
  "green-waste": "the pursuit of green living and sustainable development",
  "urban-rural": "the progress of urban-rural integration and regional development",
  "public-facilities": "the improvement of public facilities and convenient services",
  "pets-city": "the rise of urban pet ownership",
  "tradition": "the revival of traditional culture",
  "heritage-art": "the preservation of traditional arts and cultural heritage",
  "domestic-products": "the rise of domestic brands and cultural products",
  "china-travel": "the growth of inbound tourism in China",
  "chinese-food": "the global spread of Chinese cuisine",
  "reading": "the change in reading in the digital age",
  "lifelong-learning": "the pursuit of lifelong learning and self-improvement",
  "graduate-education": "the expansion of graduate education and campus life",
  "incentive-education": "the adoption of incentive-based education",
  "family-education": "the growing attention to family education",
  "independent-thinking": "the cultivation of independent thinking",
  "study-norms": "the pursuit of sound learning methods and academic integrity",
  "night-school": "the rise of night schools for young adults",
  "academic-planning": "the practice of academic planning and major selection",
  "study-abroad": "the growth of study abroad and talent mobility",
  "companionship": "the pursuit of quality companionship",
  "popularity-passion": "the choice between popularity and genuine passion",
  "confidence": "the cultivation of self-confidence and self-identity",
  "idol-worship": "the phenomenon of idol worship among young people",
  "inner-friction": "the tendency to overthink rather than act",
  "self-reliance": "the value of self-reliance and independence",
  "character": "the development of character qualities and the spirit of hard work",
  "life-attitude": "the cultivation of a positive attitude towards life",
  "volunteer-youth": "the growth of community volunteer service and youth responsibility",
  "career-planning": "the practice of career planning and job preparation",
  "practical-experience": "the development of practical experience and comprehensive ability",
  "communication": "the improvement of communication and interpersonal relationships",
  "health-life": "the improvement of physical and mental health and the quality of life",
};
