# 408 复习台 · 维护手册

> 适用对象：以后接手这个页面的 agent。用户会持续发来新的考点、知识点和图片，要求「提取、补充、加进复习台」，**不再改博客帖子**。
>
> **用户提供图片/文字/文件/教材/课件/笔记/真题要求更新知识库时，先读 `docs/rules/408-knowledge-update.md`，再读 `docs/rules/408-visualization.md` 与 `docs/rules/408-knowledge-base.md`；改完按 `docs/rules/408-review-cards.md` 同步卡片。**
>
> 页面入口：`https://milvelas.cn/408-review/`（博客友链「复习工具」）。
> 源码：`source/408-review/`，由 Hexo 的 `skip_render: 408-review/**` 原样复制到 `public/408-review/`。

---

## 1. 先记住这几件事

1. **不要编辑 `source/_posts/*.md`。** 帖子是历史归档；新内容只进复习台。
2. **今日页只有一个模块**：固定 20 个术语 + 5 个流程，按日期确定性随机，折叠答案。不要加回计划、每日一题、热力图、复习指引、进度/打卡等模块。
3. **考点页是长文，不是几条摘要；但顶部要先给背诵和答法。** 结构是：背诵清单 / 考场答法 → 理解长文 → 图解 → 关联真题。长文要接近一篇小教材：定义、推导、示例片段、表格、图、易错点都要有；**完整例题不放在正文**。
4. **图要放到对应位置。** 用户发的图、原帖里的图、自己画的图，都要落到 `assets/textbook/` 或 `assets/img/`，并在正文相应段落插入，不能只堆在文末；代表一类题型的图再收进 `data/diagrams.js`。
5. **术语和图解是独立入口**：`#/glossary`、`#/diagrams`。不要加评论、路线 / 纲领、P0–P3 优先级、英文版——用户明确不要。

---

## 2. 目录与加载关系

```
source/408-review/
├── index.html                     # 壳、主题启动；公式/图表库按需加载
├── assets/
│   ├── css/app.css                # 设计系统 + 长文排版 + 今日页
│   ├── js-v67/
│   │   ├── app.js                 # 路由、动作、渲染入口
│   │   ├── store.js               # localStorage 进度 / dailyQueue
│   │   ├── article.js             # MathJax / Mermaid 按需增强
│   │   ├── data/
│   │   │   ├── review-cards.js  # 统一复习卡片（ID/问题/答案/来源）
│   │   │   ├── review-terms.js  # 旧术语数据（历史）
│   │   │   ├── review-flows.js  # 旧流程数据（历史）
│   │   │   ├── meta.js            # 科目、章节、跨章脉络
│   │   │   ├── ds.js / coa.js / os.js  # 原有考点（OS 从 2026-11-09 开始）
│   │   │   ├── ds-extra.js        # 新增 DS 考点
│   │   │   ├── coa-extra.js       # 新增 COA 考点
│   │   │   ├── supplements-*.js   # 原有考点的补充点/图/题
│   │   │   ├── questions.js       # 手写精选题
│   │   │   ├── questions-extra.js # 自动抽取题（脚本生成，勿手改）
│   │   │   ├── questions-manual-extra.js # 裸题手工补充
│   │   │   ├── diagrams.js        # 图解库（代表题型 + 流程）
│   │   │   ├── glossary.js        # 旧术语数据（页面已不用）
│   │   │   ├── code.js            # 数据结构代码（脚本抽取）
│   │   │   └── index.js           # 合并、排序、索引
│   │   ├── study.js               # 先回忆 / 背诵清单的公共文案
│   │   ├── views/today.js         # 今日页（25 张混合卡片，日期随机）
│   │   ├── views/topic.js         # 考点页壳 + 背诵/答法/图解 + 长文 fetch
│   │   ├── views/glossary.js      # 完整复习库（术语 + 流程）
│   │   ├── views/diagrams.js      # 图解库
│   │   ├── views/code.js          # 代码库
│   │   └── ...
│   ├── content/<topic-id>.html    # 每篇长文（按需 fetch）
│   ├── textbook/*.webp            # 从帖子复制/压缩的原图
│   └── img/*.webp|*.svg           # 补充图 + 自绘 SVG（含地址翻译全链路）
└── ...
```

脚本：`scripts/build-review-content.py`（切长文、压图片、删正文例题；`coa-4-3`/`coa-4-4`/`coa-4-5`/`coa-4-6`/`coa-5-1` 手写跳过，`ds-1-1`/`ds-1-2` 保留例题）、`scripts/extract-questions.py`（抽取题库）、`scripts/extract-code.py`（抽取数据结构代码）。

- 考点页只加载当前那篇 `content/<id>.html`，共 75 篇，不会把所有长文塞进主 JS。
- 图片是普通静态文件，靠 `skip_render` 复制。
- 进度只存浏览器 `localStorage`，没有后端。

---

## 3. 新增 / 修改一个考点

### 3.1 选位置

先看 `data/meta.js` 里的 `CHAPTERS`：

- 数据结构 6 章：`ds-1` 基本概念与复杂度、`ds-2` 线性、`ds-3` 树、`ds-4` 图、`ds-5` 查找、`ds-6` 排序
- 组成原理 6 章：`coa-1` 概述、`coa-2` 数据表示、`coa-3` 存储、`coa-4` 指令与 CPU、`coa-5` 总线、`coa-6` 输入/输出
- 操作系统：`os-1` 概述（发展分类、CPU 模式、系统调用、OS 引导、虚拟机）；`os-2` 进程与线程（进程控制、线程、调度指标、调度算法、同步互斥、死锁）

新考点加到对应章节的 `ds-extra.js` / `coa-extra.js` / `os.js`；如果只是给已有考点补内容，改 `supplements-ds.js` / `supplements-coa.js`，或直接改 base 文件。

### 3.2 数据字段（最少）

```js
{
  id: 'ds-2-8',              // 稳定 id，别改；问题/链路都靠它
  chapter: 'ds-2',
  order: 8,                  // 同章唯一，不能和已有 order 重复
  title: '考点标题',
  kicker: '一句副标题',
  takeaway: '一句话抓手，复习队列和页面顶部会用到',
  recall: '回忆模式的问题，2~3 个关键词或一条结论',
  importance: 1~5,
  exam: { types: ['选择'], years: [2017, 2023], score: '2 分' },
  points: [                  // 供每日队列/搜索/速记，不必等于长文
    { t: '小节名', lead: '一句线索', body: '<p>…</p>' }
  ],
  pitfalls: [{ t: '易错点', b: '解释' }],
  links: [{ to: 'ds-2-5', why: '为什么相关' }],
  questions: ['q-2017-ds-1']
}
```

- `order` 必须同章唯一；`data/index.js` 会按 `order` 排序。
- 新考点会出现在地图、章节页、搜索、今日队列、上一/下一考点里，不需要手改导航。
- `points` 仍然要写，但它是「速记层」，不是页面正文；页面正文在 `content/<id>.html`。

### 3.3 长文正文

有两种做法：

**A. 从站内帖子生成（推荐，适用于已有帖子）**

`scripts/build-review-content.py` 把源帖子按 `MAPPING` 里的标题片段切段，生成 46 篇长文 + 图片；`coa-4-3`（流水线）、`coa-4-4`（数据通路）、`coa-4-5`（微程序控制器）、`coa-4-6`（多处理器）、`coa-5-1`（总线概念）、`coa-5-2`（总线结构/事务/定时）、`coa-6-1`（I/O 接口与端口）、`coa-6-2`（I/O 方式与 DMA）、`coa-6-3`（中断完整流程）和 `os-1-1` 到 `os-1-5`、`os-2-1` 到 `os-2-6`、`os-3-1` 到 `os-3-5`、`os-4-1` 到 `os-4-4`、`os-5-1` 到 `os-5-9`、`os-6-1` 到 `os-6-9`、`cn-1-1` 到 `cn-1-6`、`cn-2-1` 到 `cn-2-5`、`ds-1-3` 是手写文件，脚本会跳过、不要覆盖：

```powershell
python scripts/build-review-content.py
```

依赖：`markdown`、`beautifulsoup4`、`Pillow`（当前环境已装）。

- 映射在脚本顶部的 `MAPPING`：`topic id -> [(source, 标题片段, 选项)]`。
- 生成：`assets/content/<id>.html`、`assets/textbook/*.webp`。
- 源帖子只读，不要改。
- 新增文章时，在 `MAPPING` 里加一段；标题片段必须唯一，否则脚本会报错。
- 生成后仍要人工检查页面，尤其是图的位置、公式、表格。

**B. 手写长文（适用于用户新发的笔记/图片）**

直接写 `assets/content/<id>.html`，建议结构：

```html
<details class="article-toc">
<summary>本页目录 <span>N 节</span></summary>
<div class="toc"><ul>…</ul></div>
</details>
<div class="article-content">
  <h2>一级小节</h2>
  <p>…</p>
  <h3>二级小节</h3>
  <p>…</p>
  <table>…</table>
  <figure class="article-figure">
    <a class="figure-link" href="/408-review/assets/textbook/xxx.webp"
       data-action="zoom-image" data-src="/408-review/assets/textbook/xxx.webp"
       data-caption="图注">
      <img class="article-img" src="/408-review/assets/textbook/xxx.webp" alt="图注" loading="lazy">
    </a>
    <figcaption>图注</figcaption>
  </figure>
  <details class="article-details"><summary>查看答案解析</summary>…</details>
</div>
<p class="article-source">内容整理自……</p>
```

- 公式写 `$...$` / `$$...$$`，MathJax 会渲染；不要把公式转成图片。
- Mermaid 写 `<pre class="mermaid">…</pre>`，页面会渲染；失败时保留代码。
- 答案、例题解析**不进正文**；正文里只保留非题目的补充说明，用 `<details class="article-details"><summary>…</summary>` 折叠。
- 标题层级：文章用 `h2`，小节用 `h3`；不再给例题留 `h4`。
- 正文长度按内容需要，不要为了「结构统一」把内容压成 3 句话。

### 3.4 图片

- **原帖图片**：`scripts/build-review-content.py` 会复制/压缩到 `assets/textbook/<前缀>-<原名>.webp`，并把正文路径改绝对。原帖里所有被选中段落的图片都会带进来。
- **用户新发的图片**：
  1. 文件名用可读英文短横线，例如 `b-tree-split.webp`；
  2. 长边压到 1200~1500，WebP quality 90；
  3. 放到 `assets/textbook/`（原帖图）或 `assets/img/`（自绘图/补充图）；
  4. 在正文对应段落插 `<figure class="article-figure">`，路径用 `/408-review/assets/...`；
  5. 图注写清楚「这张图在讲什么」，不要只写文件名。
- **自绘图**用 SVG，保持纸色/墨色/青绿/琥珀色系，放在 `assets/img/`；参考已有的 `ds-stack-queue.svg`、`coa-pipeline.svg`。
- 图片点击会走 `data-action="zoom-image"` 放大；没有这个属性的 `<img>` 只能看小图。

### 3.5 真题

题库分三层：

- `data/questions.js`：手写/早期的 29 道精选题，保留。
- `data/questions-extra.js`：由 `scripts/extract-questions.py` 从两篇《408 考点强化》自动抽取，**不要手改**。
- `data/questions-manual-extra.js`：源帖里没有 `<u>例题` 标记、但确实完整的“裸题”（例如 2010 队列、2025 复杂度、习题训练四题），手工补。
- `data/questions-pv.js`：PV 专题真题（2009–2021，9 道）。
- `data/questions-memory.js`：内存管理真题（2009–2022，16 道；选择题与综合题分开）。

字段：

```js
{
  id: 'q-2024-ds-xx',
  year: 2024,              // 没有年份就写 null，并用 label
  no: '12',                // 没有题号就写 ''
  label: '例题',            // 无年份/题号时显示
  subject: 'ds', chapter: 'ds-5', topics: ['ds-5-2'],
  type: '选择', difficulty: 1~5, score: '2 分',
  stem: '题干（可含 <code>、<pre>、图）',
  options: ['A 选项', …],   // 综合题可省略
  answer: 'B',             // 综合题可省略
  analysis: `<p>解析…</p>`
}
```

规则：

- **所有完整例题、真题都进题库**；知识点正文里**不再保留任何例题/解析**。生成器会自动删 `<u>例题` / `<u>练习` / `查看答案解析` / `## 习题训练` / “小例题”折叠块。
- **“存储专题”里的小例题不记录**：没有选项、没有分问、篇幅很短的说明性小例，不是完整题目。自动抽取会跳过 `not year and not options and not numbered_parts and len(stem)<120` 的块；正文里也会删掉“小例题”折叠块。
- **例外**：`ds-1-1`（循环计数）和 `ds-1-2`（递归与主定理）是“边做边讲”的复杂度课，例题必须留在正文里；生成器用 `KEEP_EXAMPLES` 保留这两节的例题，题库里同时保留归档。其余考点正文不放完整例题。
- 自动抽取的题会按 `topics` 自动挂回考点页；不需要再改 `topic.questions`。手写题仍保留原来的 id。
- 每题必须有 `topics` 指向相关考点；解析里写清楚“怎么想到 / 易错点”，能链回考点。
- 重新抽取：
  ```powershell
  python scripts/extract-questions.py
  ```
  然后重新生成正文（见 3.3），因为正文里的例题也要同步删除。

### 3.6 背诵清单 / 先回忆 / 考场答法 / 图解

考点页顶部和复习弹层共用 `study.js` 的 `recallPrompts(topic)`：

1. **先回忆**：不是只问一句 `recall`，而是 3~4 个宽问题：包括哪些核心内容、顺序/步骤是什么、公式/复杂度是什么、最容易错在哪里。`recall` 仍是第一问；没有就自动补。
2. **背诵清单**：`takeaway` + **全部** `points` 的 `t` / `lead` + 前 3 条 `pitfalls`。`points` 要写得短、能背；长文放 `content/<id>.html`。
3. **考场答法**：`takeaway` + 前 4 个 `points.t` + 第一个 `pitfalls[0].b` 自动拼成“定义 → 要点 → 收口”。
4. **本章背诵清单**：章节页有一个折叠区，把所有考点的 `takeaway` + 全部 `points` 汇总；每章都能直接过一遍。
5. **图解**：文章加载后自动抽取前 4 张 `.article-figure`，加上 `figures` 里的自绘 SVG。要新增“代表一类题型”的图，优先放进 `data/diagrams.js` 和图解库。

### 3.7 复习库（术语 + 流程）与图解库

- `data/review-cards.js`：当前 375 张术语卡 + 118 张流程卡，每张有 `id/question/answer/goal/checkpoints/source/aliases`；术语必须是一个明确概念，不能写“地址结构”“方法 3”这类歧义词。
- `data/review-terms.js` / `review-flows.js` 是迁移前历史数据，页面不再直接读取；不要在这两个文件里新增卡片。
- `#/glossary` 现在是**完整复习库**：上面是术语库、下面是流程库，支持科目筛选和搜索；顶部导航标签为「复习库」。
- 旧的 `data/glossary.js`（`CORE_TERMS` / 自动抽取）不再被页面使用，不要继续往里加；新词加到 `review-terms.js`。
- `data/diagrams.js`：`DIAGRAMS` 每项字段：
  ```js
  { id, subject: 'ds'|'coa'|'os', group, topic, title, src, caption, why }
  ```
  `src` 必须是 `assets/img/` 或 `assets/textbook/` 下真实存在的文件；`why` 写“这类题怎么用这张图”。`group: 'process'` 专门放流程 / 读图类：复杂度判断、KMP、拓扑排序、指令周期、中断流程、DFS/BFS、流水线等。
- **流程类优先**：凡是“xxx 的流程 / 步骤 / 判断顺序”，先想能不能画成一张流程图；不要只写文字。缺图可以用 SVG 画，也可以让用户上传原图。
- 术语 / 图解 / 代码库都从顶部导航进入；移动端底部导航也有入口。

### 3.8 代码库

- `scripts/extract-code.py` 从 `content/ds-*.html`、`content/os-2-5.html`、`content/os-3-1.html` 到 `os-3-4.html` 自动抽取 `<pre><code>`，取最近的 `h2/h3/h4` 当标题、代码前最近一段当说明，输出 `data/code.js`。**只收知识点代码**：跳过 `ds-1-1`/`ds-1-2`（复杂度例题）、标题含“例题/练习/习题/真题/题目”、summary 含“答案/解析/查看”的折叠块，以及带 `data-code-skip` 的 `<pre>`。
- 页面路由 `#/code`，按章节筛选 + 搜索；顶部导航「代码」、移动端底部也有入口。
- 题目卡和解析里的 `<pre><code>` 必须覆盖全局 `code { white-space: nowrap }`；现有 `.q-stem pre, .q-analysis-body pre` 已设 `white-space: pre` 和横向滚动，否则真题代码会挤成一行。
- 改完数据结构/OS 同步长文后重跑：
  ```powershell
  python scripts/extract-code.py
  ```
  代码库收数据结构和 OS 知识点代码；计组不建代码库。

---

## 4. 今日页规则

- 今日页固定 **20 个术语 + 5 个流程**，不再按考点/复习进度出题。
- 随机是**日期确定性随机**：用上海日期 `YYYY-MM-DD` 做种子，从 `data/review-cards.js` 洗牌；同一天多次打开内容相同，次日自动换一批。不要改成 `Math.random()`，否则每次刷新都变。
- 卡片库 375 张术语卡 + 118 张流程卡；术语必须是一个明确概念（“最佳适应算法”“Belady 异常”），不能写“地址结构”“方法 3”这类歧义词。每张卡以问题开头，答案默认折叠。
- 不使用 `store.dailyQueue`、SRS、连续天数、已掌握标记；今日页不显示“开始复习/复习按钮”。
- 不要加回：今日三件事、每日一题、每日一点 tab、复习指引、科目进度、热力图、7 天预测。
- 改数量：`today.js` 的 `TERM_COUNT` / `FLOW_COUNT`。
- 新增/修改知识库后，按卡片规则增量同步 `review-cards.js`；今日页每次构建都会读最新卡片库，不要全量重生成。

---

## 5. 验证与发布

**默认只做快速验证，不每次跑全量：**

```powershell
npx hexo generate
# 只有改了 _config / 路由 / 数据合并逻辑，或生成结果异常时才：
# npx hexo clean && npx hexo generate
```

快速验证（2~3 个页面）：

1. 打开本次改动的考点页：长文加载、公式/图正常、没有横向溢出；
2. 如果改了题目：打开 `#/questions`，确认题数、题目和解析出现，再点一次对应考点链接；
3. 390px 宽度看改动页；
4. 只检查本次涉及的 `assets/content/<id>.html` 和图片是否 200，不需要遍历全部 75 篇。

**全量 75 篇只在以下情况跑**：改了路由、数据 schema、批量图片重写、模板/CSS 大改。日常加一个知识点或一道题，不要跑全量。

发布：

```powershell
git add source/408-review docs/408-review-maintenance.md AGENTS.md scripts/build-review-content.py scripts/extract-questions.py
git commit -m "…"
git push origin main
```

Netlify 由 `npm run netlify`（`hexo clean && hexo generate`）构建，发布 `public`。推送后等 1~2 分钟，只验本次改动页 + 一个入口。

> **缓存（重要）**：Netlify / Cloudflare 对 `/408-review/assets/*` 仍可能返回 `max-age=14400`，普通刷新会继续用旧 JS。**每次改 JS/CSS，必须递增版本**：把 `assets/js-vN` 改成下一个 `js-v(N+1)`（同时改 `index.html` 的入口、本手册与 `guide.js` 里的路径），或至少改 `index.html` 里 `app.css?v=...`。只改文件内容、不改 URL，用户很可能看不到更新。

---

## 6. 用户发来新内容时的流程

1. **读图/笔记**：先判断属于哪科、哪章、哪个考点；是和已有考点相关，还是新考点。
2. **决定落点**：
   - 已有考点：补 `supplements-*` 或改对应 base 数据；长文可以追加到 `content/<id>.html`。
   - 新考点：在 `*-extra.js` 加对象，分配稳定 id 和同章唯一 order。
3. **提取信息**：定义、条件、公式、步骤、例子、易错点、与相邻考点的关系。
4. **补充**：原帖/笔记没讲清的地方，用教材口径补足；不要只复述一句话。
5. **配图**：图片压缩后放进 assets，插到对应段落；能自绘的结构图用 SVG。
6. **交叉链接**：`links`、`CHAINS`（如果形成跨章线索）、真题 `topics`。
7. **写长文**：按第 3.3 节；先保证内容，再考虑版式。
8. **验证**：第 5 节。
9. **提交**：自动 commit + push；只提交本次相关文件；`public/`、`db.json`、临时截图不提交。

---

## 7. 用户发来图片 / 知识点 / 真题时

用户以后只发图片、笔记或一句知识点，不再改帖子。收到后按这个顺序处理：

1. **先归类**：是“知识点/图解”还是“完整题目”？
   - 完整题目（有题干、选项或分问，能独立做）→ 进真题。
   - 只是两三行的说明性小例 → 不记录；可以吸收成正文里的一句话。
2. **提取与补全**：读图/读笔记，先写出一句结论和 3~6 个关键词；缺的背景自己补，但不要把猜的当原文。
3. **画图或截图**：
   - 结构、字段、流程、访问路径这类“要画得像课本”的图，用 SVG 重画（纸色/墨色/青红配色，参考 `coa-address-path.svg`、`ds-kmp-flow.svg`）。
   - 原图本身就是课件截图、指针链、带权图、代码截图的，直接压缩后放到 `assets/textbook/`，在对应段落插入；不要硬转 mermaid。
   - 流程题（“先做什么、再做什么、什么时候回退”）优先补 `data/diagrams.js` 的 `process` 分类；没有图就自己画，或明确告诉用户“这张需要你上传原图”。
   - 代表一类题型的图，同时加入 `data/diagrams.js` 和图解库。
4. **融进已有体系**：先找它属于哪科、哪章、哪个考点；优先补现有 `points` / `content/<id>.html` / `supplements-*`，不要新建孤立页面。确实没有合适考点时才建新 topic，并补 `chapter/order/title/kicker/takeaway/points`。
5. **写成学习卡**：背诵清单（能直接背的短句）→ 理解（推导、例子、表格、图）→ 考场答法（怎么开头、怎么收口、易错）。正文里**不放完整例题**。
6. **题目入库**：能自动识别的走 `scripts/extract-questions.py`；裸题补到 `questions-manual-extra.js`。每题写 `topics`、答案和解析；解析最后一句尽量点出“这题在考哪个考点”。同时从正文里删掉这道题。
7. **顺手更新复习库/图解**：新卡片加到 `review-cards.js`；新代表图加到 `DIAGRAMS`。
8. **快速验证**：只查本次改动的 2~3 个页面 + 一个 390px 宽度，不必每次全量跑 105 个考点。改数据/图片时 `npx hexo generate` 即可；只有配置或缓存异常才 `clean`。推上去后只验一个入口 + 一个改动页。
9. **提交**：源帖不改；只提交复习台、脚本和手册相关文件。

---

## 8. 不要做

- 不要编辑 `source/_posts/*.md`（用户明确说帖子不再改）。
- 不要为了「统一」把详细内容压成 3 条要点。
- **知识点正文里不要保留完整例题或答案解析**；完整题目一律进真题。存储专题里“没有选项、没有分问”的小例题不录。
- 不要手改 `data/questions-extra.js`（重新抽取会覆盖）；裸题放 `questions-manual-extra.js`。
- 不要把原帖图片只放文末；要放到对应段落。
- 不要给今日页加回旧模块。
- 不要改已有考点 id（真题、链路、进度都依赖它）。
- 不要在同一个章节里让两个考点 `order` 相同。
- 不要把 `public/`、`db.json`、`.tmp*` 提交。
- 不要在没有本地验证的情况下直接承诺线上正常。
- **不要加**：评论、路线 / 纲领、P0–P3 优先级筛选、英文版 / 中英切换。用户明确不要这些。
- **样式**：参考 `docs.cpl.icu/kangaroo-review/site/` 的编辑型阅读感——网格纸、衬线标题、硬边卡片、红色索引；不要改回大圆角 + 渐变阴影。
- **改 JS/CSS 必须递增版本**（`js-vN` / `app.css?v=`），否则 CDN 4 小时缓存会让用户看不到更新。

---

## 9. 已知取舍

- 长文由帖子生成时，`points` 仍是速记层；两者不要求一一对应。
- 背诵清单 / 考场答法由 `points` 自动派生，所以 `points` 的标题和一句线索要写清楚；特殊题型之后再手写覆盖。
- 复习库使用统一 `review-cards.js`，不再从 `points.lead` 自动生成；新卡直接加到 `review-cards.js`。
- MathJax / Mermaid 走 jsDelivr CDN，**按需加载**（只有文章里出现公式 / mermaid 才注入脚本）；加载失败时公式/图退化为原始文本，正文仍可读。
- `coa-4-3`（流水线）在 `content/coa-4-3.html` 手写维护；流水线分类、五段式 IF/ID/EX/MEM/WB、多发技术都直接改这个文件，生成器跳过。
- `coa-4-4`（数据通路与控制信号）在 `content/coa-4-4.html` 手写维护；生成器的 `MANUAL_TOPICS` 已跳过它。新增组合/状态元件、时钟、单总线、2015-43/44、2022-43 的内容直接改这个文件。
- `coa-4-5`（微程序控制器）在 `content/coa-4-5.html` 手写维护；结构、工作流程、字段直接编码和红框常考点都直接改这个文件，生成器跳过。
- `coa-4-6`（多处理器）在 `content/coa-4-6.html` 手写维护；SISD/SIMD/MISD/MIMD、SMP、多核、硬件多线程都直接改这个文件，生成器跳过。
- `coa-5-1`（总线）在 `content/coa-5-1.html` 手写维护；核心特征、分类、带宽、结构、南北桥、事务、突发/串并行、四种定时都直接改这个文件，生成器跳过。
- `coa-5-1`（总线概念/性能）在 `content/coa-5-1.html` 手写维护。
- `coa-5-2`（总线结构/事务/定时）在 `content/coa-5-2.html` 手写维护。
- `coa-6-1`（I/O 接口与端口）在 `content/coa-6-1.html` 手写维护。
- `coa-6-2`（I/O 方式与 DMA）在 `content/coa-6-2.html` 手写维护。
- `coa-6-3`（中断完整流程）在 `content/coa-6-3.html` 手写维护；从中断源请求到 IRET 返回、数据流、栈帧和多重中断都直接改这个文件。
- `os-1-1`（操作系统的发展与分类）在 `content/os-1-1.html` 手写维护；人工操作、脱机 I/O、单道/多道批处理、分时、实时、微机/网络/分布式/嵌入式都直接改这个文件。
- `os-1-2`（CPU 工作模式与 OS 内核）在 `content/os-1-2.html` 手写维护；PSW 模式位、特权指令、模式切换、内核支撑功能与资源管理都直接改这个文件。
- `os-1-3`（系统调用与陷入）在 `content/os-1-3.html` 手写维护；read 代码、trap/int/syscall/softirq 辨析、系统调用表都直接改这个文件。
- `os-1-4`（OS 引导）在 `content/os-1-4.html` 手写维护；MBR/PBR 位置、BIOS/UEFI 流程和简化/详细背诵版都直接改这个文件。
- `os-1-5`（虚拟机与 VMM）在 `content/os-1-5.html` 手写维护；1/2 型 VMM、虚拟化内核态和 VM/容器边界都直接改这个文件。
- 今日队列是考点级，不是知识点级；`points` 用于搜索/速记，不单独记录 SRS 进度。
- 题库是“完整题目”优先：自动抽取会跳过没有年份、没有选项、没有分问的短小例；如果发现漏题，先检查它是否有 `<u>例题`/`<u>练习` 标记，没有就补到 `questions-manual-extra.js`。
- 自动抽取的题干和解析来自原帖；如果原帖解析太薄，先在 `questions-manual-extra.js` 补，或在源帖补充后再抽取。
- Netlify / Cloudflare 对 `assets/*` 可能仍给 4 小时缓存；当前用 `js-vN` 目录 + CSS query 版本化绕过，发布后让用户走一次新 URL。

---

## 10. 操作系统章节（2026-11-09 起）

操作系统作为第三个科目接入，`id` 前缀 `os`，目前六章：

| 章节 | 考点 | 主题 |
| --- | --- | --- |
| `os-1` 概述 | `os-1-1` | 操作系统的发展与分类 |
| | `os-1-2` | CPU 工作模式与操作系统内核 |
| | `os-1-3` | 系统调用与陷入 |
| | `os-1-4` | OS 引导 |
| | `os-1-5` | 虚拟机与 VMM |
| `os-2` 进程与线程 | `os-2-1` | 进程与进程控制 |
| | `os-2-2` | 线程与多线程模型 |
| | `os-2-3` | CPU 调度：时机与指标 |
| | `os-2-4` | 典型 CPU 调度算法 |
| | `os-2-5` | 同步与互斥 |
| | `os-2-6` | 死锁与银行家算法 |
| `os-3` 信号量与 PV | `os-3-1` | 信号量与 PV：三类基本模型 |
| | `os-3-2` | 生产者-消费者 |
| | `os-3-3` | 读者-写者 |
| | `os-3-4` | 哲学家进餐 |
| | `os-3-5` | PV 题方法与真题策略 |
| `os-4` 内存管理 | `os-4-1` | 装入、链接与连续分配 |
| | `os-4-2` | 分页、多级页表与地址转换 |
| | `os-4-3` | 分段与段页式 |
| | `os-4-4` | 虚拟存储与页面置换 |
| `os-5` 文件管理 | `os-5-1` | 文件、目录与索引结点 |
| | `os-5-2` | 文件的逻辑结构 |
| | `os-5-3` | 文件的物理结构 |
| | `os-5-4` | 目录、文件共享与打开文件 |
| | `os-5-5` | 外存空闲空间管理 |
| | `os-5-6` | 文件系统布局与磁盘结构 |
| | `os-5-7` | 虚拟文件系统 VFS |
| | `os-5-8` | 文件系统挂载 |
| | `os-5-9` | 文件保护与访问控制 |
| `os-6` I/O 管理 | `os-6-1` | I/O 系统层次与设备控制器 |
| | `os-6-2` | I/O 控制方式：查询、中断与 DMA |
| | `os-6-3` | 中断处理与设备驱动程序 |
| | `os-6-4` | 缓冲管理：单缓冲与双缓冲 |
| | `os-6-5` | 设备分配、LUT 与 SPOOLing |
| | `os-6-6` | 磁盘结构与磁盘调度 |
| | `os-6-7` | 磁盘格式化、分区与系统安装 |
| | `os-6-8` | I/O 全流程串联 |
| | `os-6-9` | 固态硬盘：闪存、FTL 与磨损均衡 |
| `cn-1` 物理层 | `cn-1-1` | 通信基础：信号、码元与传输方式 |
| | `cn-1-2` | 编码与调制：从基带到带通 |
| | `cn-1-3` | 信道极限速率：奈氏准则与香农定理 |
| | `cn-1-4` | 物理层特性、传输介质与设备 |
| | `cn-1-5` | 交换方式：电路、报文与分组 |
| | `cn-1-6` | 性能指标：带宽、吞吐量与时延 |
| `cn-2` 数据链路层 | `cn-2-1` | 链路层功能、帧定界与 PPP |
| | `cn-2-2` | 差错控制：CRC 与海明距离 |
| | `cn-2-3` | 可靠传输与流量控制：停等、GBN、SR |
| | `cn-2-4` | 介质访问控制与 CSMA/CD |
| | `cn-2-5` | 以太网、交换机、VLAN 与无线局域网 |

- 数据在 `data/os.js` 与 `data/os-extra.js`，由 `data/index.js` 并入 `TOPICS`；`meta.js` 的 `SUBJECTS.os`、`CHAPTERS` 的 `os-1` 到 `os-6` 已登记。
- 长文手写在 `assets/content/os-1-1.html` 到 `os-6-9.html`，**不要**交给 `build-review-content.py` 生成，也不要从帖子切段。
- `os-1-2` 讲模式切换时复用了计组「中断完整流程」的 `assets/img/coa-interrupt-timeline.svg` 和 `assets/textbook/coa-interrupt-single-multiple.webp`；重点写清“旧 PSW 保存后、handler 第一条指令前”这个切换点，不要改成“设备请求时”或“服务程序执行中”。
- `os-1-5` 的 1/2 型 VMM 层次图用 `.vm-stack-grid` / `.vm-layer` 的 HTML/CSS，不用图片；桌面双列、手机自动单列。
- `os-2` 的图片在 `assets/textbook/`：`os-process-image.webp`、`os-process-state.webp`、`os-thread-schedule.webp`、`os-ult.webp`、`os-klt.webp`、`os-mlfq.webp`、`os-banker-table.webp`、`os-deadlock-graph.webp`；正文按段落插入，不要只堆文末。
- `os-2-1` 的七状态图是 `assets/img/os-process-state-7.svg`，固定 700px 宽、外包 `.state7-wrap` 横向滚动；手机不缩放文字。`os-2-2` 的内核级线程统一写 **KLT**（Kernel-Level Thread），不要写成 KST；图片 `os-klt.webp` 已裁掉原图底部的 KST 标题。
- `os-3` 是从第二章同步互斥拆出的 **PV 专题**，不是教材第三章内存管理；`os-3-1` 讲三类模型与五步法，`os-3-2` / `os-3-3` / `os-3-4` 分别对应生产者-消费者、读者-写者、哲学家，`os-3-5` 收束做题策略。
- `os-6` 是 I/O 专题：`os-6-1` 层次/控制器，`os-6-2` 查询/中断/DMA，`os-6-3` 中断/驱动，`os-6-4` 缓冲，`os-6-5` 分配/LUT/SPOOLing，`os-6-6` 磁盘结构与调度，`os-6-7` 格式化/分区/启动，`os-6-8` 七个完整流程，`os-6-9` 固态硬盘。图片在 `assets/img/os-io-*.png/svg` 与 `os-ssd-*.svg`；真题在 `questions-io.js`。
- `cn-1` 是计算机网络物理层：`cn-1-1` 通信基础，`cn-1-2` 编码/调制，`cn-1-3` 奈氏/香农，`cn-1-4` 接口四特性/介质/中继器/Hub，`cn-1-5` 三种交换，`cn-1-6` 性能指标/时延。`cn-2` 是数据链路层：`cn-2-1` 成帧/PPP，`cn-2-2` CRC/海明，`cn-2-3` 停等/GBN/SR，`cn-2-4` MAC/CSMA-CD，`cn-2-5` 以太网/交换机/VLAN/802.11。数据在 `data/cn.js` / `data/cn2.js`，长文在 `content/cn-1-*.html` / `content/cn-2-*.html`，卡片在 `review-cards-cn.js` / `review-cards-cn2.js`，真题在 `questions-cn.js`。
- `os-3` 的代码块用 `class="language-c"`，由 `extract-code.py` 收进代码库的「操作系统」章节；改 PV 代码后要重跑脚本。
- `os-4` 是教材**第三章内存管理**，站点编号排在 PV 专题之后；图片在 `assets/textbook/`：`os-mem-paging.webp`、`os-mem-segmentation.webp`、`os-mem-segments.webp`（段页式的段内分页图）、`os-mem-segpage.webp`、`os-mem-partition-table.webp`、`os-mem-free-list.webp`，按段落插入。
- `os-5` 文件管理图片在 `assets/textbook/`：`os-file-index.webp`、`os-file-index-seq.webp`、`os-file-contiguous.webp`、`os-file-implicit-link.webp`、`os-file-explicit-link.webp`、`os-file-single-index.webp`、`os-file-multi-index.webp`、`os-file-free-table.webp`、`os-file-free-list.webp`、`os-file-bitmap.webp`、`os-file-group-link.webp`、`os-file-hardlink.webp`、`os-file-softlink.webp`、`os-file-inode.webp`；布局/VFS/挂载图是 `assets/img/os-fs-layout.svg`、`os-vfs.svg`、`os-mount.svg`；本轮新增的图有 `ds-threaded-tree.svg`、`ds-graph-storage.svg`、`coa-hamming.svg`、`coa-memory-hierarchy.svg`、`coa-instruction-format.svg`。
- 科目主题色为紫（`--violet`）。`views/map.js` / `chapter.js` / `topic.js` / `runner.js` / `questions.js` 都通过 `ui.js` 的 `subjectClass()` 取 `is-os`，新增科目时不要再写 `coa ? is-coa : is-ds` 的三元。
- 已录入 91 道 OS 真题（原 71 道 + I/O 20 道），题库存量为 298；计算机网络 42 道在 `data/questions-cn.js`、`data/questions-cn2.js` 与 `data/questions-cn2-more.js`。I/O 题在 `data/questions-io.js`，以后补 OS 真题时，`subject: 'os'`，`chapter: 'os-1'` 到 `os-6`，`topics` 指向对应考点。
- 后续加 OS 章节：在 `meta.js` 加章节、在 `os.js` / `os-extra.js` 加 `order` 唯一的考点、写 `content/os-*.html`；不要改已有 id。
- 写作遵守 `AGENTS.md` 第 22 节「知识库编写原则」：先框架后细节，讲原理、做对比、写边界，不写成知识点罗列。



































