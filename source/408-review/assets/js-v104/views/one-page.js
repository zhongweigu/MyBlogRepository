export function onePageView() {
  return `<section class="view one-page">
    <h1>一页纸</h1>
    <article class="one-page-card">
      <h2>计组 1-1｜冯·诺依曼机与存储程序</h2>
      <h3>五大部件</h3>
      <p>运算器（算术、逻辑）｜控制器（译码、发控制信号）｜存储器（存指令和数据）｜输入设备｜输出设备。现代 CPU 集成运算器、控制器和寄存器。</p>
      <h3>存储程序</h3>
      <ol>
        <li><strong>预存</strong>　程序和所需数据，运行前装入主存。</li>
        <li><strong>同存</strong>　指令、数据均用<b class="term">二进制</b>表示，共用主存。哈佛结构则将指令存储器与数据存储器分开。</li>
        <li><strong>启动</strong>　程序入口地址 → <b class="term">PC</b>（程序计数器）。</li>
        <li><strong>执行</strong>　<b class="key">取指 → 译码 → 执行</b>，循环往复。默认顺序取指，转移生效时改写 PC。</li>
      </ol>
      <h3>同一串二进制位，怎样区分指令和数据？</h3>
      <table><thead><tr><th>用途</th><th>地址来源</th><th>读出后</th></tr></thead><tbody>
        <tr><th scope="row" class="term">取指</th><td>PC → MAR</td><td>主存[MAR] → MDR → <strong>IR</strong>，按指令译码</td></tr>
        <tr><th scope="row" class="term">取数</th><td>按寻址方式求有效地址 → MAR</td><td>主存[MAR] → MDR → 运算器或寄存器</td></tr>
      </tbody></table>
      <p><b class="distinction">看用途才能区分。</b>寄存器操作数可直接取用，省去一次主存读数。</p>
      <p>顺序执行时，<b class="key">PC 增量＝本条指令占用的编址单元数</b>。按字节编址，32 位指令 → <strong>PC＋4</strong>；一条指令恰占一个编址单元 → <strong>PC＋1</strong>。</p>
      <a href="#/topic/coa-1-1">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 1-2｜CPU、主存、I/O 与总线</h2>
      <h3>① CPU 寄存器</h3>
      <table><thead><tr><th>对照</th><th>记忆点</th></tr></thead><tbody>
        <tr><th scope="row" class="term">PC / IR</th><td>PC 存<strong>下一条待取指令的地址</strong>；IR 存<strong>当前整条指令</strong>。</td></tr>
        <tr><th scope="row" class="term">MAR / MDR</th><td>MAR 存<strong>本次访存地址</strong>；MDR 暂存<strong>本次读写内容</strong>，可为指令或数据。</td></tr>
        <tr><th scope="row" class="term">通用寄存器 / PSW</th><td>通用寄存器存操作数、地址、结果；PSW（程序状态字）存状态标志，如 <strong>ZF</strong>（零标志），供条件转移判断。</td></tr>
      </tbody></table>
      <h3>② 主存与存储层次</h3>
      <ol>
        <li><strong>访存</strong>　地址译码选单元 → 读写电路传内容。</li>
        <li><b class="distinction">存取时间</b>看一次读写的<strong>开始 → 完成</strong>；<b class="distinction">存取周期</b>看相邻两次独立访存的<strong>启动 → 启动</strong>，取最短间隔，含必要恢复时间。</li>
        <li><strong>层次</strong>　寄存器 → Cache → 主存 → 辅存。通常速度↓、容量↑；辅存中的程序先调入主存再执行。</li>
        <li><strong>访问</strong>　指令可指定通用寄存器；Cache 由硬件查找。<b class="key">候选行有效＋标记匹配＝命中</b>。</li>
      </ol>
      <h3>③ I/O 接口与传送</h3>
      <p>接口负责地址译码、数据缓冲、格式与时序适配。<b class="key">查就绪 → 读状态；收发数据 → 读写数据；发命令 → 写控制。</b></p>
      <table><thead><tr><th>方式</th><th>谁发起、谁搬数据</th></tr></thead><tbody>
        <tr><th scope="row">查询</th><td>CPU 反复查就绪 → <b class="key">CPU 搬</b></td></tr>
        <tr><th scope="row">中断</th><td>设备就绪发中断请求 → <b class="key">CPU 搬</b></td></tr>
        <tr><th scope="row">DMA</th><td>CPU 设置地址、方向、长度 → <b class="key">DMA 控制器在设备与主存间成批搬</b> → CPU 收尾</td></tr>
      </tbody></table>
      <h3>④ 系统总线</h3>
      <ol>
        <li><b class="term">地址线</b>选主存单元或 I/O 端口。<i>n</i> 位地址 → 2<sup>n</sup> 个地址；<b class="key">可寻址容量＝2<sup>n</sup> × 编址单元大小</b>。</li>
        <li><b class="term">数据线</b>传内容。<b class="key"><i>w</i> 位宽 → 一次最多并行传 <i>w</i> 位</b>。CPU 访存均由 CPU 给地址；读：主存 → CPU，写：CPU → 主存。</li>
        <li><b class="term">控制线</b>传读写命令、中断请求、应答等信号。</li>
      </ol>
      <p><b class="distinction">按字节编址＝每个地址对应 1 B</b>；MDR 和数据总线的宽度需另看题设。</p>
      <a href="#/topic/coa-1-3">查看考点详解 →</a>
    </article>
  </section>`;
}
