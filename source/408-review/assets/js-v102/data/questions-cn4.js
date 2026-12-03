export const CN4_QUESTIONS = [
  {
    "id": "q-2009-cn-tcp-cumulative-basic",
    "year": 2009,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2"
    ],
    "type": "选择",
    "tags": [
      "确认号",
      "序号"
    ],
    "stem": "<p>主机甲与主机乙之间已建立一个 TCP 连接，主机甲向主机乙发送了两个连续的 TCP 段，分别包含 300B 和 500B 的有效载荷，第一个段的序号为 200，主机乙正确接收到这两个数据段后，发送给主机甲的确认序列号是（ ）。</p>",
    "options": [
      "500",
      "700",
      "800",
      "1000"
    ],
    "answer": "D",
    "analysis": "<p>两段覆盖字节 200～499 和 500～999。连续收到后，下一个期望字节是 200+300+500=1000。</p>"
  },
  {
    "id": "q-2009-cn-tcp-timeout-four-rtt",
    "year": 2009,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "慢开始",
      "超时"
    ],
    "stem": "<p>一个 TCP 连接总以 1KB 的最大段长发送 TCP 段，发送方有足够多的数据要发送，当拥塞窗口为 16KB 时发生了超时，若接下来的 4 RTT 时间内的 TCP 段的传输都是成功的，则当第 4 个 RTT 时间内发送的所有 TCP 段都得到肯定应答时，拥塞窗口大小是（ ）。</p>",
    "options": [
      "7 KB",
      "8 KB",
      "9 KB",
      "16 KB"
    ],
    "answer": "C",
    "analysis": "<p>在超时当下设 ssthresh=8 KB、cwnd=1 KB。之后三轮为 1→2→4→8，到门限转入拥塞避免。第 4 轮结束为 9 KB。</p>"
  },
  {
    "id": "q-2010-cn-tcp-available-send-window",
    "year": 2010,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "发送窗口",
      "接收窗口"
    ],
    "stem": "<p>主机甲和主机乙之间已建立一个 TCP 连接，TCP 最大段长为 1000B。若主机甲的当前拥塞窗口为 4000B，在主机甲向主机乙连续发送两个最大段后，成功收到主机乙发送的第一个段的确认段，确认段中通告的接收窗口大小为 2000B，则此时主机甲还可以向主机乙发送的最大字节数是（ ）。</p>",
    "options": [
      "1000",
      "2000",
      "3000",
      "4000"
    ],
    "answer": "A",
    "analysis": "<p>有效发送窗口取 min(cwnd, rwnd)=2000 B。第一个段已确认，第二个段仍占 1000 B，故还能发 1000 B。即使正常 ACK 使 cwnd 增长，rwnd 仍是上限。</p>"
  },
  {
    "id": "q-2011-cn-tcp-syn-ack",
    "year": 2011,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2"
    ],
    "type": "选择",
    "tags": [
      "三次握手",
      "SYN"
    ],
    "stem": "<p>主机甲向主机乙发送一个（SYN=1，seq=11220）的 TCP 段，期望与主机乙建立 TCP 连接，若主机乙接受该连接请求，则主机乙向主机甲发送的正确的 TCP 段可能是（ ）。</p>",
    "options": [
      "（SYN=0，ACK=0，seq=11221，ack=11221）",
      "（SYN=1，ACK=1，seq=11220，ack=11220）",
      "（SYN=1，ACK=1，seq=11221，ack=11221）",
      "（SYN=0，ACK=0，seq=11220，ack=11220）"
    ],
    "answer": "C",
    "analysis": "<p>第二次握手必须 SYN=1、ACK=1。甲的 SYN 占 1 个序号，所以乙的 ack=11221。乙自己的 seq 独立选取，11221 是可能值。</p>"
  },
  {
    "id": "q-2011-cn-tcp-ack-with-gap",
    "year": 2011,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2"
    ],
    "type": "选择",
    "tags": [
      "累积确认",
      "失序"
    ],
    "stem": "<p>主机甲与主机乙之间已建立一个 TCP 连接，主机甲向主机乙发送了 3 个连续的 TCP 段，分别包含 300B、400B 和 500B 的有效载荷，第 3 个段的序号为 900。若主机乙仅正确接收到第 1 个段和第 3 个段，则主机乙发送给主机甲的确认序号是（ ）。</p>",
    "options": [
      "300",
      "500",
      "1200",
      "1400"
    ],
    "answer": "B",
    "analysis": "<p>第 2 段 seq=900−400=500，第 1 段从 200 开始。第 1 段只补齐至字节 499。累计确认停在第一个缺口 500，即使第 3 段已到达也是如此。</p>"
  },
  {
    "id": "q-2013-cn-tcp-piggyback",
    "year": 2013,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2"
    ],
    "type": "选择",
    "tags": [
      "捎带确认",
      "序号"
    ],
    "stem": "<p>主机甲与主机乙之间已建立一个 TCP 连接，双方持续有数据传输，且数据无差错与丢失。若甲收到一个来自乙的 TCP 段，该段的序号为 1913、确认序号为 2046、有效载荷为 100B，则甲立即发送给乙的 TCP 段的序号和确认序号分别是（ ）。</p>",
    "options": [
      "2046，2012",
      "2046，2013",
      "2047，2012",
      "2047，2013"
    ],
    "answer": "B",
    "analysis": "<p>乙的 ack=2046 表示甲的下一字节为 2046；乙本段覆盖 1913～2012，甲确认时写 1913+100=2013。</p>"
  },
  {
    "id": "q-2014-cn-tcp-timeout-cap",
    "year": 2014,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "拥塞窗口",
      "接收窗口"
    ],
    "stem": "<p>主机甲和乙建立了 TCP 连接，甲始终以 MSS=1KB 大小的段发送数据，并一直有数据发送；乙每收到一个数据段都会发出一个接收窗口为 10KB 的确认段。若甲在 t 时刻发生超时的时候拥塞窗口为 8KB，则从 t 时刻起，不再发生超时的情况下，经过 10RTT 后，甲的发送窗口是（ ）。</p>",
    "options": [
      "10 KB",
      "12 KB",
      "14 KB",
      "15 KB"
    ],
    "answer": "A",
    "analysis": "<p>超时后 cwnd=1 KB、ssthresh=4 KB，两个 RTT 后到 4 KB。之后进入拥塞避免；按题目的逐轮模型，剩下 8 RTT 增长到 12 KB。发送窗口仍受 rwnd 限制，为 min(12,10)=10 KB。</p>"
  },
  {
    "id": "q-2015-cn-tcp-buffer-no-read",
    "year": 2015,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "慢开始",
      "接收缓存"
    ],
    "stem": "<p>主机甲和主机乙新建一个 TCP 连接，甲的拥塞控制初始阈值为 32KB，甲向乙始终以 MSS=1KB 大小的段发送数据，并一直有数据发送；乙为该连接分配 16KB 接收缓存，并对每个数据段进行确认，忽略段传输延迟。若乙收到的数据全部存入缓存，不被取走，则甲从连接建立成功时刻起，未出现发送超时的情况下，经过 4RTT 后，甲的发送窗口是（ ）。</p>",
    "options": [
      "1 KB",
      "8 KB",
      "16 KB",
      "32 KB"
    ],
    "answer": "A",
    "analysis": "<p>四轮分别发 1、2、4、8 KB，共 15 KB。乙剩 1 KB 缓存，通告 rwnd=1 KB。按慢开始 cwnd=16 KB，发送窗口取 1 KB。</p>"
  },
  {
    "id": "q-2017-cn-tcp-shortest-growth",
    "year": 2017,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "慢开始",
      "RTT"
    ],
    "stem": "<p>若甲向乙发起一个 TCP 连接，最大段长 MSS=1KB、RTT=5ms，乙开辟的接收缓存为 64KB，则甲从连接建立成功至发送窗口达到 32KB，需经过的时间至少是（ ）。</p>",
    "options": [
      "25 ms",
      "30 ms",
      "160 ms",
      "165 ms"
    ],
    "answer": "A",
    "analysis": "<p>求最短时间，按慢开始窗口 1→2→4→8→16→32 KB。5 RTT=25 ms，题目从连接建立成功起算。即使前 31 KB 暂留缓存，也还剩 33 KB，足以容纳 32 KB 的发送窗口。</p>"
  },
  {
    "id": "q-2019-cn-tcp-fast-retransmit-time",
    "year": 2019,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2",
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "快重传",
      "冗余 ACK"
    ],
    "stem": "<p>某客户通过一个 TCP 连接向服务器发送数据的部分过程如下图所示。客户在 t₀ 时刻第一次收到确认序列号 ack_seq=100 的段，并发送序列号 seq=100 的段，但发生丢失。若 TCP 支持快速重传，则客户重新发送 seq=100 段的时刻是（ ）。</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q2019-tcp-fast-retransmit.svg\" alt=\"seq 100 丢失，t₁ 至 t₃ 依次收到三个冗余 ACK，t₄ 为超时\" /></p>",
    "options": [
      "t₁",
      "t₂",
      "t₃",
      "t₄"
    ],
    "answer": "C",
    "analysis": "<p>t₀ 是正常确认。后续 seq=200、300、400 到达后，缺口仍为 100，分别触发 t₁、t₂、t₃ 三次冗余确认。收到第三个冗余 ACK 时立即重传。</p>"
  },
  {
    "id": "q-2019-cn-tcp-third-handshake",
    "year": 2019,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2"
    ],
    "type": "选择",
    "tags": [
      "三次握手",
      "确认号"
    ],
    "stem": "<p>若主机甲主动发起一个与主机乙的 TCP 连接，甲、乙选择的初始序列号分别为 2018 和 2046，则第三次握手 TCP 段的确认序列号是（ ）。</p>",
    "options": [
      "2018",
      "2019",
      "2046",
      "2047"
    ],
    "answer": "D",
    "analysis": "<p>第三次握手由甲发出，确认乙的 SYN。SYN 占一个序号，所以 ack=2046+1=2047。</p>"
  },
  {
    "id": "q-2020-cn-tcp-longest-growth",
    "year": 2020,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "拥塞避免",
      "RTT"
    ],
    "stem": "<p>若主机甲与主机乙已建立一条 TCP 连接，最大段长（MSS）为 1KB，往返时间（RTT）为 2ms，则在不出现拥塞的前提下，拥塞窗口从 8KB 增长到 32KB 所需的最长时间是（ ）。</p>",
    "options": [
      "4 ms",
      "8 ms",
      "24 ms",
      "48 ms"
    ],
    "answer": "D",
    "analysis": "<p>最长情形全程拥塞避免，每 RTT 加 1 KB。需要 32−8=24 RTT，即 48 ms。</p>"
  },
  {
    "id": "q-2020-cn-tcp-syn-fin-byte-count",
    "year": 2020,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2"
    ],
    "type": "选择",
    "tags": [
      "序号",
      "SYN",
      "FIN"
    ],
    "stem": "<p>若主机甲与主机乙建立 TCP 连接时，发送的 SYN 段中的序号为 1000，在断开连接时，主机甲发送给主机乙的 FIN 段中的序号为 5001，则在无任何重传的情况下，甲向乙已经发送的应用层数据的字节数为（ ）。</p>",
    "options": [
      "4002",
      "4001",
      "4000",
      "3999"
    ],
    "answer": "C",
    "analysis": "<p>SYN 占 1000，首个应用字节编号从 1001 开始。无数据 FIN 占 5001，所以应用数据字节为 1001～5000，共 4000 B。</p>"
  },
  {
    "id": "q-2021-cn-tcp-close-state",
    "year": 2021,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2"
    ],
    "type": "选择",
    "tags": [
      "连接释放",
      "TIME-WAIT"
    ],
    "stem": "<p>若客户首先向服务器发送 FIN 段请求断开 TCP 连接，则当客户收到服务器发送的 FIN 段并向服务器发送 ACK 段后，客户的 TCP 状态转换为（ ）。</p>",
    "options": [
      "CLOSE_WAIT",
      "TIME_WAIT",
      "FIN_WAIT_1",
      "FIN_WAIT_2"
    ],
    "answer": "B",
    "analysis": "<p>按正常主动关闭流程，客户发出对服务器 FIN 的最后一个 ACK 后进入 TIME-WAIT，等 2MSL 后关闭。</p>"
  },
  {
    "id": "q-2022-cn-tcp-timeout-back-to-16",
    "year": 2022,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "超时",
      "拥塞避免"
    ],
    "stem": "<p>假设主机甲和主机乙已建立一个 TCP 连接，最大段长 MSS=1KB，甲一直向乙发送数据，当甲的拥塞窗口为 16KB 时，计时器发生了超时，则甲的拥塞窗口再次增长到 16KB 所需要的时间至少是（ ）。</p>",
    "options": [
      "4 RTT",
      "5 RTT",
      "11 RTT",
      "16 RTT"
    ],
    "answer": "C",
    "analysis": "<p>从超时发生时起算。门限降为 8 KB，cwnd 设为 1 KB。慢开始 3 RTT 到 8 KB，再以每 RTT 1 KB 增长 8 RTT，共 11 RTT。</p>"
  },
  {
    "id": "q-2022-cn-tcp-close-minimum",
    "year": 2022,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2"
    ],
    "type": "选择",
    "tags": [
      "连接释放",
      "2MSL"
    ],
    "stem": "<p>假设客户 C 和服务器 S 已建立一个 TCP 连接，通信往返时间 RTT=50ms，最长报文段寿命 MSL=800ms，数据传输结束后，C 主动请求断开连接。若从 C 主动向 S 发出 FIN 段时刻算起，则 C 和 S 进入 CLOSED 状态所需的时间至少分别是（ ）。</p>",
    "options": [
      "850 ms，50 ms",
      "1650 ms，50 ms",
      "850 ms，75 ms",
      "1650 ms，75 ms"
    ],
    "answer": "D",
    "analysis": "<p>最短情况下 S 在 25 ms 收到 FIN，并立即送出 ACK 和自己的 FIN。C 在 50 ms 收到后发最后的 ACK 并进入 TIME-WAIT，等待 1600 ms 后关闭，即 1650 ms。S 在 75 ms 收到最后的 ACK 就关闭。</p>"
  },
  {
    "id": "q-2024-cn-tcp-lifecycle-minimum",
    "year": 2024,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2",
      "cn-4-3"
    ],
    "type": "选择",
    "tags": [
      "慢开始",
      "连接释放",
      "RTT"
    ],
    "stem": "<p>假设主机 H 通过 TCP 向服务器发送长度为 3000B 的报文，往返时间 RTT=10ms，最长报文段寿命 MSL=30s，最大报文段长度 MSS=1000B，忽略 TCP 段的传输时延，报文传输结束后 H 首先请求断开连接，则从 H 请求建立 TCP 连接时刻起，到 H 进入 CLOSED 状态为止，所需的时间至少是（ ）。</p>",
    "options": [
      "30.03 s",
      "30.04 s",
      "60.03 s",
      "60.04 s"
    ],
    "answer": "D",
    "analysis": "<p>从 H 发 SYN 到收到 SYN+ACK 用 1 RTT。H 可用第三次握手同时送第 1 个 MSS；收到确认后第二轮送余下两个 MSS，传输并等全部确认共用 2 RTT。H 发 FIN 后最快 1 RTT 收到服务器的 ACK 与 FIN，回最后一个 ACK 并进入 TIME-WAIT，再等 2MSL。合计 4 RTT+2MSL=60.04 s。</p>"
  },
  {
    "id": "q-2016-cn-tcp-h3-buffer-connection",
    "year": 2016,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-2",
      "cn-4-3"
    ],
    "type": "综合",
    "tags": [
      "三次握手",
      "接收窗口",
      "慢开始",
      "释放连接"
    ],
    "stem": "<p>假设下图中的 H3 访问 Web 服务器 S 时，S 为新建的 TCP 连接分配了 20KB（K=1024）的接收缓存，最大段长 MSS=1KB，平均往返时间 RTT=200ms。H3 建立连接时的初始序号为 100，且持续以 MSS 大小的段向 S 发送数据，拥塞窗口初始阈值为 32KB；S 对收到的每个段进行确认，并通告新的接收窗口。假定 TCP 连接建立完成后，S 端的 TCP 接收缓存仅有数据存入而无数据取出。请回答下列问题：</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q2016-nat-topology-original.png\" alt=\"H3 通过交换机和路由器访问 Web 服务器 S，共用题图\" /></p><p>1）在 TCP 连接建立过程中，H3 收到的 S 发送过来的第二次握手 TCP 段的 SYN 和 ACK 标志位的值分别是多少？确认序号是多少？</p><p>2）H3 收到的第 8 个确认段所通告的接收窗口是多少？此时 H3 的拥塞窗口变为多少？H3 的发送窗口变为多少？</p><p>3）H3 的发送窗口等于 0 时，下一个待发送的数据段序号是多少？H3 从发送第 1 个数据段到发送窗口等于 0 时刻为止，平均数据传输速率是多少？（忽略段的传输时延。）</p><p>4）若 H3 与 S 之间通信已经结束，在 t 时刻 H3 请求断开连接，则从 t 时刻起，S 释放该连接的最短时间是多少？</p>",
    "answer": "（1）1、1、101。（2）12 KB、9 KB、9 KB。（3）20581，20 KB/s。（4）300 ms。",
    "analysis": "<ol><li>第二次握手同时同步 S 的初始序号并确认 H3 的 SYN，故 SYN=1、ACK=1、ack=100+1=101。</li><li>第 8 个数据 ACK 对应 S 已存入 8 KB，rwnd=20−8=12 KB。慢开始每个新 ACK 增 1 MSS，所以 cwnd=1+8=9 KB，整个发送窗口上限取 9 KB。</li><li>首个数据字节是 101，接收缓存满时共发了 20×1024 B，所以下一序号为 20581。前四轮分别发 1、2、4、8 KB，累计 15 KB。第五轮此时只剩 5 KB 的接收空间，发完该轮并收到零窗口通告总计 5 RTT=1 s，平均速率为 20 KB/s，即 20480 B/s 或 163840 bit/s。<div class=\"q-table-wrap\"><table><thead><tr><th>轮次</th><th>发送数据（KB）</th><th>累计（KB）</th><th>轮末 rwnd（KB）</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>1</td><td>19</td></tr><tr><td>2</td><td>2</td><td>3</td><td>17</td></tr><tr><td>3</td><td>4</td><td>7</td><td>13</td></tr><tr><td>4</td><td>8</td><td>15</td><td>5</td></tr><tr><td>5</td><td>5</td><td>20</td><td>0</td></tr></tbody></table></div></li><li>S 最快在半个 RTT 收到 H3 的 FIN，立即回复 ACK 和自己的 FIN；H3 在 1 RTT 时回复最终 ACK，S 再过半个 RTT 收到它后释放连接。合计 1.5 RTT=300 ms。</li></ol>"
  },
  {
    "id": "q-2014-cn-udp-services",
    "year": 2014,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-4"
    ],
    "type": "选择",
    "stem": "<p>下列关于 UDP 的叙述中，正确的是（ ）。</p><ol type=\"I\"><li>提供无连接服务</li><li>提供复用/分用服务</li><li>通过差错检验，保障可靠数据传输</li></ol>",
    "options": [
      "仅 Ⅰ",
      "仅 Ⅰ、Ⅱ",
      "仅 Ⅱ、Ⅲ",
      "Ⅰ、Ⅱ、Ⅲ"
    ],
    "answer": "B",
    "analysis": "<p>Ⅰ、Ⅱ正确。UDP 发送前无需建立连接，接收端根据目的端口分用。Ⅲ错误。校验和可检测差错，UDP 发现检验失败便丢弃数据报，且没有可靠交付所需的确认和重传机制。</p>",
    "tags": [
      "UDP",
      "无连接",
      "复用与分用"
    ]
  },
  {
    "id": "q-2018-cn-udp-demultiplex",
    "year": 2018,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-4"
    ],
    "type": "选择",
    "stem": "<p>UDP 实现分用时所依据的首部字段是（ ）。</p>",
    "options": [
      "源端口号",
      "目的端口号",
      "长度",
      "检验和"
    ],
    "answer": "B",
    "analysis": "<p>分用是接收端决定将数据交给哪个本地应用，因此依据 UDP 首部的目的端口号。源端口描述发送端的应用端点，在需要回信时可用作回信报文的目的端口。</p>",
    "tags": [
      "UDP",
      "目的端口",
      "分用"
    ]
  },
  {
    "id": "q-2024-cn-udp-checksum",
    "year": 2024,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-4",
    "topics": [
      "cn-4-4"
    ],
    "type": "选择",
    "stem": "<p>若 UDP 在计算检验和的过程中，计算得到中间结果为 1011 1001 1011 0110 时，还需要加上最后一个 16 位数 0110 0101 1100 0101，则最终计算得到的检验和是（ ）。</p>",
    "options": [
      "0001 1111 0111 1011",
      "0001 1111 0111 1100",
      "1110 0000 1000 0011",
      "1110 0000 1000 0100"
    ],
    "answer": "C",
    "analysis": "<p>两个 16 位数分别为 0xB9B6 与 0x65C5。普通相加得 0x11F7B，把最高位进位 1 加回低 16 位得到 0x1F7C（0001 1111 0111 1100）。最后逐位取反得 0xE083，即 1110 0000 1000 0011。</p>",
    "tags": [
      "UDP",
      "检验和",
      "反码求和"
    ]
  }
];
