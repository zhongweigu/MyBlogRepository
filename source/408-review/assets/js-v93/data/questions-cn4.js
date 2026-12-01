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
    "stem": "<p>甲连续发送两个 TCP 段，分别含 300 B 和 500 B 有效载荷。第一个段的序号为 200。乙正确收到两段后发出的确认序号是多少？</p>",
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
    "stem": "<p>一个 TCP 连接始终以 1 KB 为 MSS，发送方数据充足。拥塞窗口为 16 KB 时超时。之后 4 RTT 均成功，第 4 个 RTT 发出的所有段得到确认时，拥塞窗口多大？</p>",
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
    "stem": "<p>甲乙已建 TCP 连接，MSS=1000 B，甲当前 cwnd=4000 B。甲连续发两个最大段后收到第一个段的确认，确认中通告 rwnd=2000 B。甲还能发送多少新数据？</p>",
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
    "stem": "<p>甲向乙发 SYN=1、seq=11220 的 TCP 段，乙接受连接。乙可能回复哪一个报文段？</p>",
    "options": [
      "SYN=0，ACK=0，seq=11221，ack=11221",
      "SYN=1，ACK=1，seq=11220，ack=11220",
      "SYN=1，ACK=1，seq=11221，ack=11221",
      "SYN=0，ACK=0，seq=11220，ack=11220"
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
    "stem": "<p>甲依次发送含 300 B、400 B、500 B 载荷的三个 TCP 段。第 3 段 seq=900。若乙仅正确收到第 1、3 段，乙发出的确认序号是多少？</p>",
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
    "stem": "<p>甲乙的 TCP 连接双向持续传输，数据无差错和丢失。甲收到乙发来的 TCP 段，seq=1913、ack=2046、载荷 100 B。甲立即发给乙的报文段中，seq 与 ack 分别是多少？</p>",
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
    "stem": "<p>甲始终以 MSS=1 KB 有数据可发，乙逐段确认并始终通告 rwnd=10 KB。甲在 t 时刻以 8 KB 的 cwnd 遇到超时。此后无超时，10 RTT 后甲的发送窗口多大？</p>",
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
    "stem": "<p>甲乙新建 TCP 连接，初始门限 32 KB，MSS=1 KB，甲始终有数据，乙接收缓存 16 KB，逐段确认且不取走缓存数据。忽略段传输时延，4 RTT 后甲的发送窗口是多少？</p>",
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
    "stem": "<p>甲向乙发起 TCP 连接，MSS=1 KB，RTT=5 ms，乙接收缓存 64 KB。从连接建立成功到发送窗口达到 32 KB，至少多久？</p>",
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
    "stem": "<p>客户在 t₀ 首次收到 ack_seq=100 后发 seq=100 的 TCP 段，该段丢失。客户支持快重传。根据时序图，客户何时重发 seq=100？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q2019-tcp-fast-retransmit.svg\" alt=\"seq 100 丢失，t₁ 至 t₃ 依次收到三个冗余 ACK，t₄ 为超时\" /></p>",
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
    "stem": "<p>甲主动与乙建立 TCP 连接，甲乙的初始序号分别为 2018、2046。第三次握手的确认序号是多少？</p>",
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
    "stem": "<p>TCP 连接的 MSS=1 KB、RTT=2 ms。未出现拥塞时，cwnd 从 8 KB 增到 32 KB 所需的最长时间是多少？</p>",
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
    "stem": "<p>甲发 SYN 的序号为 1000，后来发 FIN 的序号为 5001。按题目的普通无数据 FIN 口径且无重传，甲共发了多少字节应用数据？</p>",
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
    "stem": "<p>客户先发 FIN 请求断开，收到服务器的 FIN 后回复 ACK。此时客户端进入什么状态？</p>",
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
    "stem": "<p>MSS=1 KB，甲一直向乙发数据。cwnd=16 KB 时发生超时，cwnd 再次达到 16 KB 至少需要多久？</p>",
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
    "stem": "<p>TCP 连接的 RTT=50 ms，MSL=800 ms。传输结束后 C 主动断开。从 C 发 FIN 算起，C 与 S 最早分别多久进入 CLOSED？</p>",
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
    "stem": "<p>H 通过 TCP 向服务器发送 3000 B，RTT=10 ms，MSL=30 s，MSS=1000 B，忽略段传输时延。发送结束后 H 主动断开。从请求建立连接到 H 进入 CLOSED，至少多久？</p>",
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
    "stem": "<p>题图中 H3 访问 Web 服务器 S。S 为 TCP 连接分配 20 KB 接收缓存（K=1024），MSS=1 KB，RTT=200 ms。H3 初始序号 100，初始慢开始门限 32 KB，持续发送满 MSS 的段。S 逐段确认并通告窗口，连接建立后接收缓存有进无出。</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q2016-nat-topology-original.png\" alt=\"H3 通过交换机和路由器访问 Web 服务器 S，共用题图\" /></p><ol><li>第二次握手中 S 发来的 SYN、ACK 标志与确认序号是多少？</li><li>第 8 个数据确认到达时，通告接收窗口、H3 的拥塞窗口和发送窗口各是多少？</li><li>发送窗口变为 0 时，下一个待发段的序号是多少？从开始发送首个数据段到窗口为 0 的时刻，平均数据传输速率是多少？忽略段传输时延。</li><li>通信结束后 H3 在 t 时刻请求断开，S 最早多久可释放连接？</li></ol>",
    "answer": "（1）1、1、101。（2）12 KB、9 KB、9 KB。（3）20581，20 KB/s。（4）300 ms。",
    "analysis": "<ol><li>第二次握手同时同步 S 的初始序号并确认 H3 的 SYN，故 SYN=1、ACK=1、ack=100+1=101。</li><li>第 8 个数据 ACK 对应 S 已存入 8 KB，rwnd=20−8=12 KB。慢开始每个新 ACK 增 1 MSS，所以 cwnd=1+8=9 KB，整个发送窗口上限取 9 KB。</li><li>首个数据字节是 101，接收缓存满时共发了 20×1024 B，所以下一序号为 20581。前四轮分别发 1、2、4、8 KB，累计 15 KB。第五轮此时只剩 5 KB 的接收空间，发完该轮并收到零窗口通告总计 5 RTT=1 s，平均速率为 20 KB/s，即 20480 B/s 或 163840 bit/s。<div class=\"q-table-wrap\"><table><thead><tr><th>轮次</th><th>发送数据（KB）</th><th>累计（KB）</th><th>轮末 rwnd（KB）</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>1</td><td>19</td></tr><tr><td>2</td><td>2</td><td>3</td><td>17</td></tr><tr><td>3</td><td>4</td><td>7</td><td>13</td></tr><tr><td>4</td><td>8</td><td>15</td><td>5</td></tr><tr><td>5</td><td>5</td><td>20</td><td>0</td></tr></tbody></table></div></li><li>S 最快在半个 RTT 收到 H3 的 FIN，立即回复 ACK 和自己的 FIN；H3 在 1 RTT 时回复最终 ACK，S 再过半个 RTT 收到它后释放连接。合计 1.5 RTT=300 ms。</li></ol>"
  }
];
