export function onePageView() {
  return `<section class="view one-page">
    <h1>一页纸</h1>
    <article class="one-page-card">
      <h2>计组 1-1｜冯·诺依曼机与存储程序</h2>
      <h3>存储程序</h3>
      <p>程序和所需数据预先以二进制形式存入主存。程序入口地址送入 <strong>PC</strong>，CPU 反复完成<strong>取指 → 译码 → 执行</strong>。通常按地址顺序执行，遇到转移指令可改变执行顺序。</p>
      <h3>五大功能部件</h3>
      <table><thead><tr><th>部件</th><th>必记职责</th></tr></thead><tbody>
        <tr><td>运算器</td><td>对数据进行算术运算和逻辑运算。</td></tr>
        <tr><td>控制器</td><td>解释指令，按时序发出控制信号，协调各部件工作。</td></tr>
        <tr><td>存储器</td><td>存放指令和数据。</td></tr>
        <tr><td>输入设备</td><td>把外部信息转换为计算机可接收的形式并输入。</td></tr>
        <tr><td>输出设备</td><td>把处理结果转换为外界可接收的形式并输出。</td></tr>
      </tbody></table>
      <p>现代 CPU 通常集成<strong>运算器、控制器和寄存器</strong>。外设通过 <strong>I/O 接口</strong>接入系统；CPU 查询设备是否就绪时读<strong>状态寄存器</strong>，取输入数据时读<strong>数据寄存器</strong>。</p>
      <h3>取指与取数</h3>
      <p>指令和数据同存于主存，<strong>单看二进制位串无法区分二者</strong>。在简化数据通路中，用途取决于 CPU 当前执行的操作：</p>
      <table><thead><tr><th>访存目的</th><th>谁给出地址</th><th>主存读出的内容送到哪里</th></tr></thead><tbody>
        <tr><td>取指令</td><td><strong>PC</strong> 给出待取指令地址</td><td>经 <strong>MDR</strong> 送入 <strong>IR</strong>，供控制器译码</td></tr>
        <tr><td>从主存取操作数</td><td>按当前指令的寻址方式确定<strong>有效地址</strong></td><td>经 <strong>MDR</strong> 送往指令指定的位置，如通用寄存器</td></tr>
      </tbody></table>
      <p><strong>MAR 存本次访存地址，MDR 暂存本次读写的内容。</strong>取指可简写为 <code>MAR ← PC</code>，<code>MDR ← M[MAR]</code>，<code>IR ← MDR</code>。若操作数已在寄存器中，执行时可以直接送入运算器，无需为它再读一次主存。</p>
      <h3>PC 怎样更新</h3>
      <p>顺序执行时，<strong>下一条指令地址 = 当前指令地址 + 本条指令占用的可编址单元数</strong>。按字节编址、指令长 32 位，PC 就加 4；一条指令恰占一个编址单元时，PC 才加 1。转移生效时，下一次按<strong>转移目标地址</strong>取指。</p>
      <h3>总线读写主存</h3>
      <p><strong>地址总线</strong>传地址，<strong>数据总线</strong>传内容，<strong>控制总线</strong>传读写等控制信号。CPU 读、写主存时都由 CPU 给出地址；<strong>读</strong>时数据由主存送往 CPU，<strong>写</strong>时数据由 CPU 送往主存。</p>
      <a href="#/topic/coa-1-1">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 1-2｜CPU、主存、I/O 与总线</h2>
      <table><thead><tr><th>部件</th><th>必记要点</th></tr></thead><tbody>
        <tr><td>CPU</td><td>ALU 运算，控制器译码并发控制信号。PC 存下条指令地址，IR 存当前指令；MAR 存访存地址，MDR 暂存读写数据。通用寄存器存操作数和结果，PSW 存状态标志，如零标志 ZF。</td></tr>
        <tr><td>主存</td><td>地址译码选中单元，读写电路传送内容。<strong>存取时间</strong>指一次读写所需时间，<strong>存取周期</strong>指相邻两次独立访存的最短启动间隔，包含必要的恢复时间。</td></tr>
        <tr><td>I/O 接口</td><td>连接外设，缓冲数据、适配格式和时序。<strong>查状态、传数据、发命令</strong>，分别用状态、数据、控制寄存器。</td></tr>
        <tr><td>系统总线</td><td>地址线传地址，数据线传内容，控制线传读写命令、中断请求等信号。CPU 读写主存时均由 CPU 给地址；读时主存给数据，写时 CPU 给数据。</td></tr>
      </tbody></table>
      <p><strong>存储层次</strong>　寄存器 → Cache → 主存 → 辅存，通常越往后越慢、容量越大。指令可指定通用寄存器；Cache 由硬件查有效位、比标记来判断命中。</p>
      <p><strong>I/O 传送</strong>　查询靠 CPU 查就绪，中断靠设备发请求，两者都由 CPU 搬数据。DMA 由 CPU 设置传送参数，DMA 控制器在设备与主存间直接传送。</p>
      <p><strong>总线宽度</strong>　<i>n</i> 根地址线可区分 2<sup>n</sup> 个地址，<strong>可寻址容量＝地址数 × 编址单位大小</strong>。<i>w</i> 根数据线一次最多并行传 <i>w</i> 位。</p>
      <a href="#/topic/coa-1-3">查看考点详解 →</a>
    </article>
  </section>`;
}
