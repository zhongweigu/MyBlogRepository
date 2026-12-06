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
    <article class="one-page-card">
      <h2>计组 1-3｜按字节编址、按字编址与存储字长</h2>
      <h3>编址单位与存储字长</h3>
      <p><b class="term">存储字长</b>管“一个字多大”，<b class="term">编址单位</b>管“地址加 1 跨多远”。</p>
      <p>同为 32 位存储字，MAR 同为 16 位：</p>
      <table><thead><tr><th>编址方式</th><th>每个地址对应</th><th>最大可寻址容量</th></tr></thead><tbody>
        <tr><th scope="row">按字节</th><td>1 B</td><td>2<sup>16</sup> × 1 B＝64 KiB</td></tr>
        <tr><th scope="row">按字</th><td>1 字＝4 B</td><td>2<sup>16</sup> × 4 B＝256 KiB</td></tr>
      </tbody></table>
      <h3>容量计算</h3>
      <ol>
        <li>MAR 为 <i>n</i> 位 → 2<sup>n</sup> 个地址。</li>
        <li><b class="key">最大可寻址容量＝地址数 × 每个编址单元的大小</b>。</li>
        <li>1 B＝8 bit，1 KiB＝1024 B。</li>
      </ol>
      <p><strong>连续地址</strong>　按字节编址，32 位字占 <b class="key">4 个连续地址</b>：0x1000～0x1003；下一字从 <strong>0x1004</strong> 开始。</p>
      <h3>四种宽度</h3>
      <table><thead><tr><th>名称</th><th>看什么</th></tr></thead><tbody>
        <tr><th scope="row" class="term">机器字长</th><td>CPU 一次能处理多少位数据</td></tr>
        <tr><th scope="row" class="term">指令字长</th><td>一条完整机器指令占多少位</td></tr>
        <tr><th scope="row" class="term">存储字长</th><td>一个存储字含多少位；本节模型中对应 MDR 宽度</td></tr>
        <tr><th scope="row" class="term">数据总线宽度</th><td>一次总线传送能并行传多少位</td></tr>
      </tbody></table>
      <p>32 位存储字经 16 位数据总线传送 → 至少 <b class="distinction">2 次总线传送</b>。主存读了几次，单凭总线宽度无法确定。</p>
      <a href="#/topic/coa-1-4">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 1-4｜主频、CPI、CPU 时间与 MIPS</h2>
      <h3>① 主频与时钟周期</h3>
      <p><b class="term">主频 f</b>：每秒的时钟周期数。1 GHz＝10<sup>9</sup> Hz。</p>
      <p><b class="key">时钟周期 T<sub>c</sub>＝1/f</b>。速算：周期（ns）＝1 ÷ 主频（GHz）。</p>
      <h3>② 平均 CPI 与停顿</h3>
      <ol>
        <li><b class="term">CPI</b>：平均每条指令用多少个时钟周期。</li>
        <li><b class="key">平均 CPI＝Σ（各类指令的实际执行占比 × 该类 CPI）</b>。例：80% × 1＋20% × 4＝1.6。</li>
        <li><b class="distinction">实际 CPI＝理想 CPI＋总停顿周期数 ÷ 实际执行指令数</b>。若给的是实际 CPI，停顿已计入。</li>
      </ol>
      <h3>③ CPU 执行时间</h3>
      <ol>
        <li>总周期数＝实际执行指令数 N × 平均 CPI。</li>
        <li><b class="key">CPU 时间＝总周期数 × 时钟周期＝N × 平均 CPI ÷ f</b>。f 用 Hz，时间用秒。</li>
        <li><b class="distinction">比较优化前后</b>：指令数、平均 CPI、主频三项一起看；同一任务用时更短，性能更高。</li>
      </ol>
      <h3>④ IPS 与 MIPS</h3>
      <table><thead><tr><th>指标</th><th>含义</th><th>速算</th></tr></thead><tbody>
        <tr><th scope="row" class="term">IPS</th><td>每秒执行多少<strong>条</strong>指令</td><td>主频（Hz）÷ 平均 CPI</td></tr>
        <tr><th scope="row" class="term">MIPS</th><td>每秒执行多少<strong>百万条</strong>指令</td><td>主频（MHz）÷ 平均 CPI</td></tr>
      </tbody></table>
      <p><b class="key">执行时间（s）＝指令数（百万条）÷ MIPS</b>。</p>
      <p><b class="distinction">跨指令集比较</b>：MIPS 只给执行速率；同一任务所需的指令数可能不同。<strong>比快慢，看完成同一任务的时间。</strong></p>
      <a href="#/topic/coa-1-2">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 2-1｜进制转换与整数编码</h2>
      <h3>① 进制转换</h3>
      <ol>
        <li><b class="term">位权</b>：r 进制第 i 位权为 r<sup>i</sup>，小数首位权为 r<sup>−1</sup>。</li>
        <li><strong>二 ↔ 八／十六</strong>：以小数点为界，分别按 <b class="key">3／4 位</b>分组；整数左补 0，小数右补 0。</li>
        <li><strong>十 → r</strong>：整数<b class="key">除 r 取余，逆序</b>；小数<b class="key">乘 r 取整，顺序</b>。</li>
      </ol>
      <h3>② 同一位串，按编码读真值</h3>
      <p><b class="distinction">FF 只给位串</b>：8 位无符号数读 <strong>255</strong>，反码读 <strong>−0</strong>，补码读 <strong>−1</strong>。</p>
      <p>n 位整数，记 B＝2<sup>n−1</sup>。</p>
      <table><thead><tr><th>编码</th><th>要点</th><th>范围</th></tr></thead><tbody>
        <tr><th scope="row" class="term">无符号</th><td>各位均为正权</td><td>0～2<sup>n</sup>−1</td></tr>
        <tr><th scope="row" class="term">原码／反码</th><td>原码＝符号＋绝对值；负数原码→反码：<b class="key">只反数值位</b>。均有 ±0</td><td>−(B−1)～B−1</td></tr>
        <tr><th scope="row" class="term">补码</th><td>最高位权 <strong>−B</strong>；负数补码＝反码＋1。零唯一</td><td>−B～B−1</td></tr>
        <tr><th scope="row" class="term">移码</th><td>偏置 B：真值＋B＝补码翻转最高位；<b class="key">可按无符号数比大小</b></td><td>−B～B−1</td></tr>
      </tbody></table>
      <h3>③ 取负与扩展</h3>
      <ol>
        <li><strong>补码取负</strong>：全部位取反＋1。最小负数取负溢出，须<b class="key">先扩位，再取负</b>。</li>
        <li><strong>扩位保值</strong>：无符号数补 0，补码复制符号位。补码缩位仅可删冗余符号位。</li>
        <li><b class="distinction">两个偏置</b>：普通 8 位移码取 128；IEEE 754 单精度阶码取 127。</li>
      </ol>
      <h3>④ 移位</h3>
      <p><b class="term">逻辑移位</b>：空位补 0。<b class="term">补码算术右移</b>：补符号位；右移一位＝除以 2 向下取整。</p>
      <p><b class="term">补码左移</b>：低位补 0；未溢出时左移 k 位＝乘 2<sup>k</sup>。<b class="distinction">每一步符号都不变</b>才不溢出。</p>
      <a href="#/topic/coa-2-6">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 2-2｜加减法器与标志位</h2>
      <h3>① 一套加法器，两种运算</h3>
      <table><thead><tr><th>运算</th><th>Sub</th><th>右输入</th><th>最低位进位 C<sub>0</sub></th></tr></thead><tbody>
        <tr><th scope="row">X＋Y</th><td>0</td><td>Y</td><td>0</td></tr>
        <tr><th scope="row">X−Y</th><td>1</td><td>Y 按位取反</td><td>1</td></tr>
      </tbody></table>
      <p><b class="key">Sub 同时控制右输入是否取反和最低位是否加 1。</b>结果 F 保留低 n 位，最高位送出的进位记为 C<sub>n</sub>。</p>
      <h3>② 四个标志，从哪根线读</h3>
      <table><thead><tr><th>标志</th><th>硬件取法</th><th>含义</th></tr></thead><tbody>
        <tr><th scope="row" class="term">ZF</th><td>F 各位全 0 时置 1</td><td>结果为零</td></tr>
        <tr><th scope="row" class="term">SF</th><td>直接取 F 的最高位</td><td>结果位串的符号</td></tr>
        <tr><th scope="row" class="key">CF</th><td>C<sub>n</sub> ⊕ Sub</td><td>无符号：加法看进位，减法看借位</td></tr>
        <tr><th scope="row" class="key">OF</th><td>C<sub>n−1</sub> ⊕ C<sub>n</sub></td><td>有符号：进入、送出符号位的进位不同即溢出</td></tr>
      </tbody></table>
      <p><b class="distinction">减法 C<sub>n</sub>＝1 → 无借位 → CF＝0。</b>SF 看结果最高位，OF 看两根进位线。</p>
      <h3>③ 比较大小：先做 X−Y</h3>
      <table><thead><tr><th>判断</th><th>无符号</th><th>有符号补码</th></tr></thead><tbody>
        <tr><th scope="row">X &lt; Y</th><td>CF＝1</td><td>SF ⊕ OF＝1</td></tr>
        <tr><th scope="row">X＝Y</th><td>ZF＝1</td><td>ZF＝1</td></tr>
        <tr><th scope="row">X ≤ Y</th><td>CF＝1 或 ZF＝1</td><td>SF ⊕ OF＝1 或 ZF＝1</td></tr>
      </tbody></table>
      <h3>④ 看符号判溢出</h3>
      <ol>
        <li><b class="term">单符号位</b>：同号相加、结果变号 → 溢出；异号相减、结果与被减数异号 → 溢出。</li>
        <li><b class="term">双符号位</b>：00 非负正常，11 负数正常；<b class="key">01 上溢，10 下溢</b>。</li>
      </ol>
      <h3>⑤ 进位速度</h3>
      <p>串行进位逐级传递；先行进位用额外组合逻辑并行求多个进位，<b class="key">缩短进位延迟，增加门电路与连线</b>。</p>
      <a href="#/topic/coa-2-1">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 2-3｜定点整数乘除法</h2>
      <p>n 为操作数位宽（补码含符号位）。【高：低】表示拼接后一起移位。</p>
      <h3>① 无符号乘法</h3>
      <ol>
        <li><b class="term">【被乘数】【进位：乘积：乘数】</b>，进位、乘积清零。</li>
        <li>看乘数最低位：1 → 将「乘积＋被乘数」写入【进位：乘积】；0 → 进位清零，乘积保持。</li>
        <li>【进位：乘积：乘数】<b class="key">联合逻辑右移</b>，共 n 轮。末态【乘积：乘数】为完整积。</li>
      </ol>
      <p><b class="distinction">只存低 n 位：高 n 位非零即溢出。</b></p>
      <h3>② 有符号乘法（Booth）</h3>
      <ol>
        <li><b class="term">【被乘数】【乘积：乘数：附加位】</b>，乘积、附加位清零。</li>
        <li>看<b class="key">附加位 − 乘数最低位</b>：＋1 → 乘积加被乘数；−1 → 乘积减被乘数；0 → 保持。</li>
        <li>【乘积：乘数：附加位】<b class="key">联合算术右移</b>，共 n 轮。舍附加位，取完整积。</li>
      </ol>
      <p><b class="distinction">只存低 n 位：高 n 位未全部等于低半符号位，即溢出。</b></p>
      <h3>③ 无符号除法（恢复余数）</h3>
      <p>两种除法都先查<b class="distinction">除数是否为 0</b>。若 |被除数| &lt; |除数|，直接得商 0、余数＝被除数。</p>
      <ol>
        <li><b class="term">【除数】【余数：商】</b>。同宽时装【0：被除数】，商不会溢出。</li>
        <li>2n ÷ n 时装入被除数高、低半。<b class="distinction">先不左移，试商一位</b>：高半 ≥ 除数 → 试商 1，溢出；否则试商 0，继续。预检不写回、不计轮数。</li>
        <li>【余数：商】左移，试算「余数 − 除数」。≥ 0 → 留差、上 1；&lt; 0 → <b class="key">恢复左移后、试减前的余数</b>，上 0。商位写入最低位，共 n 轮。</li>
      </ol>
      <h3>④ 有符号除法（补码恢复余数）</h3>
      <ol>
        <li>同宽 n ÷ n：仅<b class="distinction">最小负数 ÷（−1）</b>溢出。【余数：商】低半装被除数，高半补符号。</li>
        <li>【余数：商】左移，按余数与除数的符号<b class="key">同号减、异号加</b>。试算结果非零：余数符号不变 → 留结果、上 1；变号 → 恢复到本轮左移后、试算前，上 0。</li>
        <li><b class="distinction">试算恰为 0：</b>被除数非负可上 1；被除数为负，仅当尚未移入的被除数位全 0（含已移完）才上 1，否则恢复、上 0。恰好除尽时余下商位补 0。</li>
        <li>通常 n 轮。低半为商的绝对值，两数异号则取负；高半为余数，非零余数与被除数同号。</li>
      </ol>
      <a href="#/topic/coa-2-7">查看考点详解 →</a>
    </article>
  </section>`;
}
