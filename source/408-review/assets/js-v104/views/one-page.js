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
    <article class="one-page-card">
      <h2>计组 2-4｜IEEE 754 浮点数表示</h2>
      <h3>① 字段与精度</h3>
      <p><b class="term">S</b> 为符号位，<b class="term">e</b> 为阶码字段，<b class="term">f</b> 为尾数字段。k 位阶码的偏置 <b class="key">B＝2<sup>k−1</sup>−1</b>。</p>
      <table><thead><tr><th>格式</th><th>S｜e｜f 位数</th><th>偏置 B</th><th>规格化有效位数</th><th>规格化实际指数</th></tr></thead><tbody>
        <tr><th scope="row">单精度</th><td>1｜8｜23</td><td>127</td><td>24</td><td>−126～+127</td></tr>
        <tr><th scope="row">双精度</th><td>1｜11｜52</td><td>1023</td><td>53</td><td>−1022～+1023</td></tr>
      </tbody></table>
      <h3>② 判类型：先看阶码，再看尾数</h3>
      <table><thead><tr><th>阶码 e</th><th>尾数 f</th><th>类型</th><th>真值或含义</th></tr></thead><tbody>
        <tr><td>全 0</td><td>全 0</td><th scope="row">±0</th><td>S 决定正零、负零</td></tr>
        <tr><td>全 0</td><td>非零</td><th scope="row">非规格化数</th><td>(−1)<sup>S</sup> × (0.f)<sub>2</sub> × 2<sup>1−B</sup></td></tr>
        <tr><td>非全 0、非全 1</td><td>任意</td><th scope="row">规格化数</th><td>(−1)<sup>S</sup> × (1.f)<sub>2</sub> × 2<sup>e−B</sup></td></tr>
        <tr><td>全 1</td><td>全 0</td><th scope="row">±∞</th><td>S 决定正负无穷</td></tr>
        <tr><td>全 1</td><td>非零</td><th scope="row">NaN</th><td>非数</td></tr>
      </tbody></table>
      <p>从最小规格化数进入非规格化区：<b class="distinction">实际指数保持 1−B，前导位由 1 变 0</b>。单精度最小规格化正数为 2<sup>−126</sup>，最小非规格化正数为 2<sup>−149</sup>。非规格化数间距固定，越接近零，相对精度越低。</p>
      <h3>③ 规格化数编码</h3>
      <ol>
        <li><strong>符号</strong>　由正负定 S，绝对值写成 (1.f)<sub>2</sub> × 2<sup>E</sup>。</li>
        <li><strong>阶码</strong>　<b class="key">e＝E＋B</b>。</li>
        <li><strong>尾数</strong>　省去前导 1，存小数点后的 f；不足补 0，超长按题设舍入。</li>
      </ol>
      <h3>④ 舍入</h3>
      <p><b class="term">就近取偶</b>　恰在中点，选<b class="key">保留的最低位为 0</b> 的候选值。</p>
      <p><b class="term">尾数进位</b>　1.111… 舍入为 10.000… 后，右规为 1.000…，<b class="key">实际指数加 1</b>。就近舍入下，若超过最大规格化指数，结果为相应符号的无穷。</p>
      <a href="#/topic/coa-2-2">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 2-5｜浮点数加减运算</h2>
      <p><b class="key">对阶 → 尾数加减 → 规格化 → 舍入一次 → 检查进位与阶码越界</b></p>
      <ol>
        <li><strong>对阶</strong>　小阶向大阶看齐。阶差为 d：小阶数的有效数<b class="key">右移 d 位</b>，实际指数加 d。右移时保留 GRS 信息。</li>
        <li><strong>尾数加减</strong>　同阶后，按符号对扩展有效数做加减。单精度规格化数初始有 <b class="term">24 位有效位</b>（隐藏 1＋23 位小数）；对阶右移后，前导 1 也随之右移。</li>
        <li><strong>规格化</strong>　进位成 10.xxx → <b class="key">右移一位，阶加 1</b>；相消成非零 0.0…1… → <b class="key">左移几位，阶减几</b>。单精度降到 E＝−126 时停止左规：1.xxx 按规格化数编码，非零 0.xxx 按非规格化数编码。</li>
        <li><strong>舍入与越界</strong>　按规格化后的保留边界判舍入。舍入若使 1.111… 进位成 10.000…，再右规、阶加 1。<b class="distinction">默认就近取偶时，阶超过上限 → 相应符号的无穷。</b></li>
      </ol>
      <h3>GRS 怎么读</h3>
      <p><b class="term">最低保留位 L｜G｜R｜S</b>：G 是右侧第 1 位，R 是第 2 位，S 是其后所有位的逻辑或。<b class="distinction">S 只记“后面还有没有 1”。</b>对阶时开始记录，规格化后按最终位置判断，<b class="key">只在最后舍入一次</b>。</p>
      <table><thead><tr><th>就近取偶</th><th>最低保留位</th></tr></thead><tbody>
        <tr><td>G＝0：不足一半</td><td>保持</td></tr>
        <tr><td>G＝1 且 R 或 S 为 1：超过一半</td><td>加 1</td></tr>
        <tr><td>GRS＝100：恰好一半</td><td>L＝0 保持，L＝1 加 1</td></tr>
      </tbody></table>
      <h3>定向舍入</h3>
      <p>向零：取靠近零的一侧；向 +∞：取数轴右侧；向 −∞：取数轴左侧。精确可表示时，四种模式结果相同。</p>
      <a href="#/topic/coa-2-3">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 2-6｜数据存放、边界对齐与类型转换</h2>
      <h3>① 大小端</h3>
      <p>看<b class="term">最低地址</b>放哪个字节：大端放最高有效字节，小端放最低有效字节。0x12345678 按地址从低到高，小端存 <strong>78 56 34 12</strong>。<b class="distinction">只调整字节顺序，字节内位序不变。</b></p>
      <h3>② 边界对齐</h3>
      <ol>
        <li><strong>成员起点</strong>　按声明顺序放置，起始地址须为自身对齐要求的整数倍；不足则在成员前填充。</li>
        <li><strong>结构体末尾</strong>　自然对齐时，总大小补到最大成员对齐要求的整数倍，使<b class="key">数组中下一个元素也对齐</b>。</li>
        <li><strong>访存次数</strong>　看对象跨几个存储字。一次读一个 4 B 对齐字时，从 0x1001 起的 4 B 横跨两个字，须读两次。</li>
      </ol>
      <h3>③ 编址与宽度</h3>
      <table><thead><tr><th>已知量</th><th>能确定什么</th></tr></thead><tbody>
        <tr><th scope="row">MAR 为 n 位</th><td>2<sup>n</sup> 个地址；<b class="key">可寻址容量＝地址数 × 编址单位大小</b></td></tr>
        <tr><th scope="row">按字节编址</th><td>每个地址对应 1 B</td></tr>
        <tr><th scope="row">存储字长</th><td>主存一次读写的位数；教材模型中等于 <strong>MDR 位数</strong></td></tr>
        <tr><th scope="row">机器字长</th><td>CPU 的基本处理宽度</td></tr>
      </tbody></table>
      <h3>④ 整数转换</h3>
      <ol>
        <li><strong>同宽</strong>　位串不变，按目标类型重新解释。</li>
        <li><strong>扩位保值</strong>　无符号数高位补 0；补码高位复制符号位。</li>
        <li><strong>补码截短</strong>　保留低位。<b class="key">被丢弃的各位都等于保留下来的符号位</b>，真值才不变。16 位截成 8 位，即最高 9 位相同。</li>
      </ol>
      <h3>⑤ 整数与浮点转换</h3>
      <p>按 32 位 int、IEEE 754 单精度 float、双精度 double。</p>
      <table><thead><tr><th>转换</th><th>必记结论</th></tr></thead><tbody>
        <tr><th scope="row">int → float</th><td>范围足够，<strong>可能舍入</strong>；单精度有 24 位有效位。</td></tr>
        <tr><th scope="row">int → double、有限 float → double</th><td><strong>精确</strong>；双精度有 53 位有效位，指数范围也足够。</td></tr>
        <tr><th scope="row">double → float</th><td>可能溢出，也可能舍入；极小非零值可能变成 0。</td></tr>
        <tr><th scope="row">float/double → int</th><td><b class="distinction">向零截断：−3.75 → −3</b>。截断后仍须落在目标整数范围内。</td></tr>
      </tbody></table>
      <a href="#/topic/coa-2-4">查看考点详解 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 2-7｜校验码</h2>
      <h3>① 冗余与码距</h3>
      <p>数据位＋校验位 → 码字。硬故障源于器件故障，软故障可由偶发干扰引起。</p>
      <p><b class="term">最小码距 d</b>＝任意两个不同合法码字之间最少相差的位数。只检错：保证检出至多 <b class="key">d−1</b> 位错；只纠错：保证纠正至多 <b class="key">⌊(d−1)/2⌋</b> 位错。</p>
      <h3>② 奇偶校验</h3>
      <p>连同校验位一起数 1：偶校验凑偶数，奇校验凑奇数。<b class="distinction">奇数位翻转必检出，偶数位翻转会漏检</b>；无法定位错位。</p>
      <h3>③ 海明码</h3>
      <ol>
        <li><strong>定数量</strong>　m 个数据位、k 个校验位：<b class="key">2<sup>k</sup> ≥ m＋k＋1</b>，末项 1 留给无错。</li>
        <li><strong>定位置</strong>　从 1 编号，校验位占 1、2、4、8…，其余填数据。</li>
        <li><strong>定分组</strong>　编号拆成 2 的幂，如 5＝4＋1 → P4、P1 检查第 5 位。</li>
        <li><strong>读综合征</strong>　各组通过记 0、失败记 1，按 …P4、P2、P1 拼接。<b class="key">单错时，综合征＝错位编号。</b></li>
      </ol>
      <p>加一位<b class="term">总偶校验位</b> → 纠一检二。假定最多错两位：</p>
      <table><thead><tr><th>原海明码综合征</th><th>总偶校验通过</th><th>总偶校验失败</th></tr></thead><tbody>
        <tr><th scope="row">全 0</th><td>无错</td><td>仅总校验位错</td></tr>
        <tr><th scope="row">非 0</th><td><b class="distinction">双错，只检不纠</b></td><td>单错，按综合征纠正</td></tr>
      </tbody></table>
      <h3>④ 循环冗余校验 CRC</h3>
      <ol>
        <li><strong>编码</strong>　生成多项式最高次为 r → 数据末尾补 r 个 0 → 模 2 除（逐位异或）→ 取 r 位余数，拼到<b class="key">原数据</b>末尾。</li>
        <li><strong>检验</strong>　收到的整串码字同除：余数非零 → 有错；余数为零 → 校验通过。</li>
        <li><strong>漏检条件</strong>　<b class="distinction">错误模式能被生成多项式整除</b>。CRC 能检出多位错，能否检出取决于翻转位置。</li>
      </ol>
      <a href="#/topic/coa-2-5">查看知识库 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 3-1｜存储器层次与半导体存储器</h2>
      <h3>① 存储层次与局部性</h3>
      <p><b class="term">寄存器 → Cache → 主存 → 辅存</b>。越靠近 CPU，通常越快、容量越小、每位越贵。</p>
      <table><thead><tr><th>层次</th><th>单位</th><th>依据与管理</th></tr></thead><tbody>
        <tr><th scope="row">Cache ↔ 主存</th><td>块</td><td>时间局部性：刚用过的可能再用。空间局部性：邻近地址可能接着用。<b class="key">Cache 控制器</b>自动调块。</td></tr>
        <tr><th scope="row">主存 ↔ 辅存（虚拟存储）</th><td>页</td><td>所需页不在主存 → <b class="key">MMU 触发缺页异常 → 操作系统安排调页</b>。</td></tr>
      </tbody></table>
      <h3>② 存储器分类</h3>
      <table><thead><tr><th>分类依据</th><th>类型与判据</th></tr></thead><tbody>
        <tr><th scope="row">介质</th><td>半导体（RAM、ROM）、磁表面（磁盘、磁带）、光（光盘）</td></tr>
        <tr><th scope="row">存取方式</th><td>随机：地址译码选中单元，耗时基本与位置无关；顺序：依次经过前面的位置，如磁带；直接：先定位再读取，耗时与位置有关，如磁盘。</td></tr>
        <tr><th scope="row">能否改写</th><td>读写、只读。<b class="distinction">ROM 也可随机读取。</b></td></tr>
        <tr><th scope="row">断电保存</th><td>易失：SRAM、DRAM。非易失：ROM、Flash、磁盘。</td></tr>
      </tbody></table>
      <h3>③ 主存读写通路</h3>
      <ol>
        <li><strong>选址</strong>　MAR 存地址 → 地址译码器选中存储单元。</li>
        <li><strong>传数</strong>　读：存储单元 → 读出电路 → MDR；写：MDR → 写入电路 → 存储单元。</li>
        <li><strong>控制</strong>　片选定芯片，读写信号定方向，时序信号协调操作。</li>
      </ol>
      <h3>④ 半导体存储器</h3>
      <table><thead><tr><th>类型</th><th>存储特点</th><th>用途</th></tr></thead><tbody>
        <tr><th scope="row">SRAM</th><td>双稳态电路；通电保持，无需刷新；快、集成度低、每位贵</td><td>Cache</td></tr>
        <tr><th scope="row">DRAM</th><td>电容存电荷；需刷新；较慢、集成度高、每位便宜</td><td>主存</td></tr>
        <tr><th scope="row">ROM</th><td>非易失，正常工作时以读为主</td><td>固件</td></tr>
        <tr><th scope="row">Flash</th><td>非易失；<b class="key">按块擦除，通常按页写入</b>；擦写次数有限</td><td>SSD、U 盘</td></tr>
      </tbody></table>
      <h3>⑤ DRAM 恢复与刷新</h3>
      <p><b class="term">读后恢复</b>：读出扰动电荷 → 恢复原值。<b class="distinction">定期刷新</b>：电荷自然泄漏 → 即使无人读取，也要在规定时间内按行刷完。</p>
      <table><thead><tr><th>方式</th><th>怎么刷</th><th>对访存的影响</th></tr></thead><tbody>
        <tr><th scope="row">集中</th><td>集中一段时间，连续逐行刷</td><td>形成连续“死区”</td></tr>
        <tr><th scope="row">分散</th><td><b class="key">每个存取周期</b>留一段刷一行</td><td>每个存取周期变长</td></tr>
        <tr><th scope="row">异步</th><td>按固定间隔刷一行，间隔约为刷新周期 ÷ 行数</td><td>避免长死区，仅刷新时占用存储体</td></tr>
      </tbody></table>
      <h3>⑥ 性能指标</h3>
      <ol>
        <li><strong>存取时间 T<sub>a</sub></strong>　本次访问开始 → 数据可用或写入完成。</li>
        <li><strong>存取周期 T<sub>m</sub></strong>　本次访问开始 → 最早可开始下次独立访问。T<sub>m</sub> ≥ T<sub>a</sub>。</li>
        <li><strong>理论带宽</strong>　每周期传 W 字节，<b class="key">B＝W/T<sub>m</sub></b>。分母取存取周期，周期用秒时，带宽单位为 B/s。</li>
      </ol>
      <a href="#/topic/coa-3-1">查看知识库 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 3-2｜主存扩展与多模块存储器</h2>
      <h3>① 主存扩展</h3>
      <table><thead><tr><th>方式</th><th>地址线与片选</th><th>数据线</th></tr></thead><tbody>
        <tr><th scope="row">位扩展（加宽）</th><td>共用片内地址、片选和读写信号，组内同时选中</td><td>各片分接不同位，拼成完整字</td></tr>
        <tr><th scope="row">字扩展（加深）</th><td>低位选片内单元，高位译码选片，每次只选一片</td><td>各片共用，仅被选片输出</td></tr>
        <tr><th scope="row">字位同时扩展</th><td>先按字宽拼组，再用高位选组。<b class="key">组间选一，组内全选</b></td><td>组内分接，组间共用</td></tr>
      </tbody></table>
      <p>每组片数＝目标字宽 ÷ 单片字宽；组数＝目标字数 ÷ 单片字数；总片数＝两者相乘。<b class="distinction">位扩展时字数不变，字宽、总位容量均增加。</b></p>
      <h3>② 片选与地址范围</h3>
      <p>16K×4 位组成 64K×8 位，按字编址：</p>
      <ol>
        <li><strong>4 组，每组 2 片</strong>　分别接 D₃～D₀、D₇～D₄。</li>
        <li><strong>高 2 位选组</strong>　A₁₅A₁₄ 经 2:4 译码器产生片选；CS 上加横线表示低电平有效。</li>
        <li><strong>低 14 位选字</strong>　A₁₃～A₀ 同时送入组内两片。低位全 0 得首地址，全 1 得末地址。</li>
      </ol>
      <table><thead><tr><th>高两位</th><th>字地址（十六进制）</th></tr></thead><tbody>
        <tr><th scope="row">00</th><td>0000～3FFF</td></tr>
        <tr><th scope="row">01</th><td>4000～7FFF</td></tr>
        <tr><th scope="row">10</th><td>8000～BFFF</td></tr>
        <tr><th scope="row">11</th><td>C000～FFFF</td></tr>
      </tbody></table>
      <h3>③ 多体交叉</h3>
      <table><thead><tr><th>编址</th><th>地址从高到低</th><th>连续读</th></tr></thead><tbody>
        <tr><th scope="row">高位交叉</th><td>体号｜体内地址</td><td>每体占一段连续地址，同段内集中访问一个体</td></tr>
        <tr><th scope="row">低位交叉</th><td>体内地址｜体号</td><td>相邻字轮流落入各体，可错峰启动</td></tr>
      </tbody></table>
      <p>字地址 A，低位交叉、m＝2<sup>k</sup> 个体：<b class="key">体号＝A mod m</b>（低 k 位），体内地址＝⌊A/m⌋。</p>
      <p><b class="distinction">体冲突</b>：上次访问尚未结束，又要启动同一体。4 体时，字地址 0、4、8、12 全落在 0 号体。</p>
      <h3>④ 轮流启动与同时启动</h3>
      <ol>
        <li><strong>轮流启动</strong>　每隔 r 启动下一体，单体周期 T。连续读时，经过 mr 再次轮到原体；<b class="key">持续无等待条件：mr ≥ T</b>。此时若首字在 T 后就绪，连续读 n 字耗时 T＋(n−1)r。稳态带宽 W/r B/s（字宽 W 字节，r 用秒）。</li>
        <li><strong>同时启动</strong>　各体取同一体内地址，一次送出一组对齐的字。总线宽度＝体数 × 单体输出位数。4 体时 0～3 一次取完，<b class="distinction">1～4 跨组，需两次</b>。</li>
      </ol>
      <a href="#/topic/coa-3-2">查看知识库 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 3-3｜DRAM 芯片：选址、读写与刷新</h2>
      <h3>① 芯片规格</h3>
      <table><thead><tr><th>4M×4 位 DRAM</th><th>含义</th></tr></thead><tbody>
        <tr><th scope="row">4M</th><td>2<sup>22</sup> 个可寻址单元，需 <b class="key">22 位地址信息</b></td></tr>
        <tr><th scope="row">×4 位</th><td>每单元含 4 个存储元，一次读写 4 位，需 <b class="key">4 根数据引脚</b></td></tr>
        <tr><th scope="row">总容量</th><td>4M × 4 bit＝16 Mbit＝2 MiB</td></tr>
      </tbody></table>
      <h3>② 普通读取｜先行后列</h3>
      <ol>
        <li><strong>送行址</strong>　11 根地址引脚送行地址，<b class="term">RAS</b> 锁存；激活目标行，读出放大器感应并恢复整行数据。</li>
        <li><strong>送列址</strong>　同一组引脚再送 11 位列地址，<b class="term">CAS</b> 锁存；从已打开的行中选出目标单元。</li>
        <li><strong>传数据</strong>　读时由 OE 允许输出，4 根数据引脚送出 4 位；写时由 WE 使能写入。</li>
      </ol>
      <p><b class="key">地址复用</b>：22 位地址分两次送，11 根地址引脚即可。</p>
      <h3>③ 行缓冲与连续读取</h3>
      <ul>
        <li><strong>同一已打开行</strong>　换列即可连续取数，支持突发传输。</li>
        <li><strong>同一存储体内换行</strong>　关闭当前行并预充电 → 激活新行 → 选列。</li>
        <li><b class="key">行缓冲容量＝列数 × 每列位数</b>。本例 2048 × 4 bit＝1024 B＝1 KiB。</li>
      </ul>
      <h3>④ 刷新｜只选行</h3>
      <ol>
        <li>刷新计数器给出行地址 → 经多路选择器送行译码器。</li>
        <li>选中整行 → <b class="key">读出放大器在芯片内部读出并恢复各列数据</b>。</li>
        <li>无需列地址，无需对外传数。刷新次数看行数：本例共 2048 行，刷完整个阵列需 2048 次行刷新。</li>
      </ol>
      <p><b class="distinction">读后恢复</b>应对读出扰动；<b class="distinction">定期刷新</b>补偿电荷泄漏。SRAM 常用六管双稳态电路，读出非破坏、无需刷新；DRAM 常用一管一电容（1T1C），读出后需恢复。两者均易失。</p>
      <a href="#/topic/coa-3-6">查看知识库 →</a>
    </article>
    <article class="one-page-card">
      <h2>计组 3-4｜ROM、Flash、磁盘与 RAID</h2>
      <h3>① ROM 家族｜断电保留，按擦写方式区分</h3>
      <table><thead><tr><th>类型</th><th>必记特点</th></tr></thead><tbody>
        <tr><th scope="row">MROM</th><td>制造时用掩膜固定内容</td></tr>
        <tr><th scope="row">PROM</th><td>用户可编程一次</td></tr>
        <tr><th scope="row">EPROM</th><td><b class="term">紫外线整片擦除</b>，再电编程</td></tr>
        <tr><th scope="row">EEPROM</th><td>可按字节电擦写</td></tr>
        <tr><th scope="row">Flash</th><td>电擦写；NAND Flash <b class="key">按页读写、按块擦除</b></td></tr>
      </tbody></table>
      <h3>② SSD｜逻辑地址不变，物理页可换</h3>
      <ol>
        <li><strong>更新</strong>　写入已擦除的空闲页 → FTL（闪存翻译层）更新映射 → 旧页标为无效。</li>
        <li><strong>垃圾回收</strong>　搬走块内的有效页 → 更新映射 → 整块擦除。无效页无需搬迁。</li>
        <li><b class="key">写放大＝闪存实际写入量 ÷ 主机请求写入量</b>。搬迁有效页也产生写入。</li>
        <li><strong>磨损均衡</strong>　分散各块的擦写次数，避免少数块提前失效。SSD 无机械寻道和旋转等待。</li>
      </ol>
      <h3>③ 磁盘结构与容量</h3>
      <ul>
        <li>盘片 → 记录面 → 磁道 → 扇区。各面上半径相同的磁道合成一个柱面。<b class="key">柱面数＝每面磁道数</b>。</li>
        <li>CHS＝柱面号／磁头号／扇区号。换柱面要寻道；同柱面换记录面只需切换磁头，仍可能要等目标扇区。</li>
        <li>道密度沿半径，位密度沿磁道；面密度 ≈ 道密度 × 位密度。</li>
        <li>各道扇区数相同时，格式化容量＝柱面数 × 记录面数 × 每道扇区数 × 每扇区<b class="distinction">用户数据字节数</b>。非格式化容量还包含扇区头、纠错码、间隔等所占空间。</li>
      </ul>
      <h3>④ 磁盘时间｜移到磁道 → 等到扇区 → 读走数据</h3>
      <table><thead><tr><th>项目</th><th>公式或判据</th></tr></thead><tbody>
        <tr><th scope="row">存取时间</th><td>寻道时间＋旋转延迟＋传输时间</td></tr>
        <tr><th scope="row">平均旋转延迟</th><td>目标位置均匀随机，平均等<b class="key">半圈</b>。转速 r 转/分，一圈 60/r 秒，平均等 30/r 秒。</td></tr>
        <tr><th scope="row">连续传输</th><td>同道每圈 S 个等长扇区，连续读 k 个：传输时间＝(k/S) × (60/r) 秒。</td></tr>
        <tr><th scope="row">响应时间</th><td>排队时间＋存取时间；另给控制器等开销时按题意计入。</td></tr>
      </tbody></table>
      <p><b class="distinction">首次等到扇区</b>算旋转延迟；连续扇区经过磁头算传输时间。</p>
      <h3>⑤ RAID｜条带看粒度，容错看冗余</h3>
      <p>设 N 块等容量盘，每盘容量 C。</p>
      <table><thead><tr><th>级别</th><th>数据与冗余</th><th>容量／辨析</th></tr></thead><tbody>
        <tr><th scope="row">0</th><td>块条带，无冗余</td><td>NC；提高吞吐，坏一盘便无法重建</td></tr>
        <tr><th scope="row">1</th><td>镜像</td><td>两两镜像时 NC/2；每对至少剩一块好盘即可保全数据</td></tr>
        <tr><th scope="row">2</th><td>位条带＋多块海明码校验盘</td><td>可纠错，校验盘数取决于编码</td></tr>
        <tr><th scope="row">3</th><td>细粒度条带＋专用校验盘</td><td>(N−1)C；多盘同步，适合大块连续传输</td></tr>
        <tr><th scope="row">4</th><td>块条带＋专用校验盘</td><td>(N−1)C；小读可用单盘，小写争用校验盘</td></tr>
        <tr><th scope="row">5</th><td>块条带＋分布式校验</td><td>(N−1)C；校验块轮流分布，缓解小写争用</td></tr>
      </tbody></table>
      <p>RAID 3、4、5 均保证容忍一块盘故障。每条带只缺一个数据块时，<b class="key">缺块＝校验块 ⊕ 其余数据块</b>。RAID 0、1 至少 2 盘；RAID 3、4、5 至少 3 盘。</p>
      <a href="#/topic/coa-3-7">查看知识库 →</a>
    </article>
  </section>`;
}
