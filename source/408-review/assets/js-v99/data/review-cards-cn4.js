export const CN4_CARDS = [
  {
    "id": "T-CN4-PORT-01",
    "topic": "cn-4-1",
    "kind": "term",
    "taskType": "概念",
    "title": "服务访问点与分用",
    "question": "类型、协议号、端口号和用户界面各对应哪一层？",
    "answer": "按教材口径，依次对应链路层、网络层、传输层、应用层。以太网类型选 IPv4，IPv4 协议号选 TCP，TCP 目的端口定位应用端点。",
    "goal": "能准确判读服务访问点与分用。",
    "checkpoints": [
      "按教材口径，依次对应链路层、网络层、传输层、应用层。以太网类型选 IPv4，IPv4 协议号选 TCP，TCP 目的端口定位应用端点。"
    ],
    "source": {
      "topic": "cn-4-1",
      "section": "ports",
      "path": "/408-review/assets/content/cn-4-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-PORT-02",
    "topic": "cn-4-1",
    "kind": "term",
    "taskType": "概念",
    "title": "端口的本地意义",
    "question": "端口号占几位？不同主机或协议能用相同端口吗？",
    "answer": "16 位。不同主机可独立使用同一个号，TCP 和 UDP 端口空间也独立。",
    "goal": "能准确判读端口的本地意义。",
    "checkpoints": [
      "16 位。不同主机可独立使用同一个号，TCP 和 UDP 端口空间也独立。"
    ],
    "source": {
      "topic": "cn-4-1",
      "section": "ports",
      "path": "/408-review/assets/content/cn-4-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-PORT-03",
    "topic": "cn-4-1",
    "kind": "term",
    "taskType": "概念",
    "title": "三类端口号",
    "question": "熟知、登记、动态端口范围是什么？",
    "answer": "0～1023、1024～49151、49152～65535。",
    "goal": "能准确判读三类端口号。",
    "checkpoints": [
      "0～1023、1024～49151、49152～65535。"
    ],
    "source": {
      "topic": "cn-4-1",
      "section": "ranges",
      "path": "/408-review/assets/content/cn-4-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-PORT-04",
    "topic": "cn-4-1",
    "kind": "term",
    "taskType": "概念",
    "title": "常见服务端口",
    "question": "FTP 控制、Telnet、SMTP、DNS、TFTP、HTTP、SNMP、Trap、HTTPS 分别用什么熟知端口？",
    "answer": "顺序为 21、23、25、53、69、80、161、162、443。",
    "goal": "能准确判读常见服务端口。",
    "checkpoints": [
      "顺序为 21、23、25、53、69、80、161、162、443。"
    ],
    "source": {
      "topic": "cn-4-1",
      "section": "ranges",
      "path": "/408-review/assets/content/cn-4-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-PORT-05",
    "topic": "cn-4-1",
    "kind": "term",
    "taskType": "概念",
    "title": "套接字与 TCP 四元组",
    "question": "为什么同一个服务器的 IP:80 可以同时服务多个 TCP 连接？",
    "answer": "一个套接字是 IP 和端口。已建立 TCP 连接由两端的 IP 与端口共同标识，客户端 IP 或端口不同就可区分连接。",
    "goal": "能准确判读套接字与 TCP 四元组。",
    "checkpoints": [
      "一个套接字是 IP 和端口。已建立 TCP 连接由两端的 IP 与端口共同标识，客户端 IP 或端口不同就可区分连接。"
    ],
    "source": {
      "topic": "cn-4-1",
      "section": "sockets",
      "path": "/408-review/assets/content/cn-4-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-TCP-01",
    "topic": "cn-4-2",
    "kind": "term",
    "taskType": "概念",
    "title": "TCP 服务特点",
    "question": "TCP 提供什么服务？",
    "answer": "面向连接、点对点、可靠、全双工、面向字节流。",
    "goal": "能准确判读TCP 服务特点。",
    "checkpoints": [
      "面向连接、点对点、可靠、全双工、面向字节流。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "overview",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-TCP-02",
    "topic": "cn-4-2",
    "kind": "term",
    "taskType": "概念",
    "title": "序号与确认号",
    "question": "seq、ACK、ack 分别怎么读？",
    "answer": "普通数据段的 seq 是首字节序号。ACK=1 才解释确认号，ack=N 表示下一个期望字节是 N。",
    "goal": "能准确判读序号与确认号。",
    "checkpoints": [
      "普通数据段的 seq 是首字节序号。ACK=1 才解释确认号，ack=N 表示下一个期望字节是 N。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "header",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-TCP-03",
    "topic": "cn-4-2",
    "kind": "term",
    "taskType": "概念",
    "title": "TCP 首部长度与窗口",
    "question": "数据偏移和窗口各使用什么单位？",
    "answer": "数据偏移 4 位，以 4 B 为单位，首部 20～60 B。窗口是当前发送者通告给对方的接收窗口，按字节计。",
    "goal": "能准确判读TCP 首部长度与窗口。",
    "checkpoints": [
      "数据偏移 4 位，以 4 B 为单位，首部 20～60 B。窗口是当前发送者通告给对方的接收窗口，按字节计。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "header",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-TCP-04",
    "topic": "cn-4-2",
    "kind": "term",
    "taskType": "概念",
    "title": "紧急指针",
    "question": "何时读取紧急指针？它指向哪里？",
    "answer": "URG=1 时从 seq 加偏移。RFC 9293 指向紧急数据后第一个字节，若题目给出末字节口径则照题目处理。",
    "goal": "能准确判读紧急指针。",
    "checkpoints": [
      "URG=1 时从 seq 加偏移。RFC 9293 指向紧急数据后第一个字节，若题目给出末字节口径则照题目处理。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "header",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-TCP-05",
    "topic": "cn-4-2",
    "kind": "term",
    "taskType": "概念",
    "title": "MSS 与 MTU",
    "question": "TCP 分段和 IPv4 分片各切什么，在哪里恢复？",
    "answer": "MSS 只计 TCP 数据，发送端在 IP 封装前分段。MTU 限制完整 IP 包，IPv4 分片在目的 IP 重组后才交 TCP。",
    "goal": "能准确判读MSS 与 MTU。",
    "checkpoints": [
      "MSS 只计 TCP 数据，发送端在 IP 封装前分段。MTU 限制完整 IP 包，IPv4 分片在目的 IP 重组后才交 TCP。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "mss",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-TCP-06",
    "topic": "cn-4-2",
    "kind": "term",
    "taskType": "概念",
    "title": "累积确认与捎带确认",
    "question": "累积与捎带分别描述确认的什么性质？",
    "answer": "累积确认用一个确认号覆盖连续字节，捎带确认用反向数据段同时回 ACK。",
    "goal": "能准确判读累积确认与捎带确认。",
    "checkpoints": [
      "累积确认用一个确认号覆盖连续字节，捎带确认用反向数据段同时回 ACK。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "reliability",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-TCP-07",
    "topic": "cn-4-2",
    "kind": "term",
    "taskType": "概念",
    "title": "TCP 重传",
    "question": "快重传之前一共收到几个相同确认号的 ACK？",
    "answer": "先有 1 个正常 ACK，再有 3 个冗余 ACK，共 4 个；超时重传则由 RTO 到期触发。",
    "goal": "能准确判读TCP 重传。",
    "checkpoints": [
      "先有 1 个正常 ACK，再有 3 个冗余 ACK，共 4 个；超时重传则由 RTO 到期触发。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "reliability",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN4-TCP-08",
    "topic": "cn-4-2",
    "kind": "flow",
    "taskType": "流程",
    "title": "三次握手",
    "question": "三次握手的 seq、ack 和状态怎样推进？",
    "answer": [
      "A 发 SYN seq=x 后 SYN-SENT。",
      "B 回 SYN+ACK seq=y, ack=x+1 后 SYN-RCVD。",
      "A 回 ACK seq=x+1, ack=y+1，B 收到后双方均 ESTABLISHED。"
    ],
    "goal": "能准确判读三次握手。",
    "checkpoints": [
      "A 发 SYN seq=x 后 SYN-SENT。",
      "B 回 SYN+ACK seq=y, ack=x+1 后 SYN-RCVD。",
      "A 回 ACK seq=x+1, ack=y+1，B 收到后双方均 ESTABLISHED。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "handshake",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN4-TCP-09",
    "topic": "cn-4-2",
    "kind": "flow",
    "taskType": "流程",
    "title": "四次挥手",
    "question": "两端状态怎样变化，为什么要等 2MSL？",
    "answer": [
      "主动端发 FIN 后 FIN-WAIT-1，收到 ACK 后 FIN-WAIT-2；被动端接 FIN 后 CLOSE-WAIT。",
      "被动端发 FIN 后 LAST-ACK；主动端回 ACK 后 TIME-WAIT，被动端收 ACK 后关闭。",
      "主动端等 2MSL，可补认重传的 FIN，并等旧报文消失。"
    ],
    "goal": "能准确判读四次挥手。",
    "checkpoints": [
      "主动端发 FIN 后 FIN-WAIT-1，收到 ACK 后 FIN-WAIT-2；被动端接 FIN 后 CLOSE-WAIT。",
      "被动端发 FIN 后 LAST-ACK；主动端回 ACK 后 TIME-WAIT，被动端收 ACK 后关闭。",
      "主动端等 2MSL，可补认重传的 FIN，并等旧报文消失。"
    ],
    "source": {
      "topic": "cn-4-2",
      "section": "close",
      "path": "/408-review/assets/content/cn-4-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-FC-01",
    "topic": "cn-4-3",
    "kind": "term",
    "taskType": "概念",
    "title": "发送窗口",
    "question": "rwnd、cwnd 由谁决定？发送窗口上限是什么？",
    "answer": "流量控制用接收端通告的 rwnd 保护接收缓存；拥塞控制由发送端调整 cwnd，控制注入网络的负载，避免链路和路由器过载。发送窗口上限为 min(rwnd, cwnd)。",
    "goal": "能准确判读发送窗口。",
    "checkpoints": [
      "区分接收缓存与网络资源",
      "min(rwnd, cwnd)"
    ],
    "source": {
      "topic": "cn-4-3",
      "section": "flow",
      "path": "/408-review/assets/content/cn-4-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN4-FC-02",
    "topic": "cn-4-3",
    "kind": "flow",
    "taskType": "流程",
    "title": "零窗口探测",
    "question": "窗口重新打开的通知丢失时怎样恢复？",
    "answer": [
      "收到零窗口后启动持续计时器。",
      "到期发探测并读取对方 ACK 通告的当前窗口；仍为零则继续探测。"
    ],
    "goal": "能准确判读零窗口探测。",
    "checkpoints": [
      "收到零窗口后启动持续计时器。",
      "到期发探测并读取对方 ACK 通告的当前窗口；仍为零则继续探测。"
    ],
    "source": {
      "topic": "cn-4-3",
      "section": "flow",
      "path": "/408-review/assets/content/cn-4-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-FC-03",
    "topic": "cn-4-3",
    "kind": "term",
    "taskType": "概念",
    "title": "慢开始与门限",
    "question": "每轮增长怎样估计？cwnd=8、ssthresh=12 时本轮收完 ACK 后是多少？",
    "answer": "慢开始确认每个新段约加 1 MSS，整轮约翻倍，但到门限停在 12。下一轮拥塞避免，每轮约加 1 MSS。",
    "goal": "能准确判读慢开始与门限。",
    "checkpoints": [
      "慢开始确认每个新段约加 1 MSS，整轮约翻倍，但到门限停在 12。下一轮拥塞避免，每轮约加 1 MSS。"
    ],
    "source": {
      "topic": "cn-4-3",
      "section": "slow-start",
      "path": "/408-review/assets/content/cn-4-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN4-FC-04",
    "topic": "cn-4-3",
    "kind": "flow",
    "taskType": "流程",
    "title": "丢失信号与窗口",
    "question": "超时和三个冗余 ACK 后，教材模型分别从哪里开始？",
    "answer": [
      "门限都取事发 cwnd 的一半。",
      "峰值轮实际发送数据，发现 RTO 超时当场降到 1 MSS，重新慢开始。图上超时与窗口到 1 对齐。",
      "三个冗余 ACK 触发快重传，快恢复后从新门限直接线性增长。"
    ],
    "goal": "能准确判读丢失信号与窗口。",
    "checkpoints": [
      "门限都取事发 cwnd 的一半。",
      "峰值轮实际发送数据，发现 RTO 超时当场降到 1 MSS，重新慢开始。图上超时与窗口到 1 对齐。",
      "三个冗余 ACK 触发快重传，快恢复后从新门限直接线性增长。"
    ],
    "source": {
      "topic": "cn-4-3",
      "section": "congestion",
      "path": "/408-review/assets/content/cn-4-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-FC-05",
    "topic": "cn-4-3",
    "kind": "term",
    "taskType": "概念",
    "title": "TCP 与 GBN、SR",
    "question": "三种机制用什么确认，丢失后从哪里重发？",
    "answer": "GBN 累积确认并回退重传；SR 按帧确认并单独补发；TCP 按字节累积确认，超时或冗余 ACK 触发补发缺口，可结合 SACK。",
    "goal": "能准确判读TCP 与 GBN、SR。",
    "checkpoints": [
      "GBN 累积确认并回退重传；SR 按帧确认并单独补发；TCP 按字节累积确认，超时或冗余 ACK 触发补发缺口，可结合 SACK。"
    ],
    "source": {
      "topic": "cn-4-3",
      "section": "arq",
      "path": "/408-review/assets/content/cn-4-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN4-FC-06",
    "topic": "cn-4-3",
    "kind": "flow",
    "taskType": "流程",
    "title": "ACK 到达后还能发多少",
    "question": "A 发两个 MSS，ACK 仅确认第一个并通告 rwnd=3 MSS，若有效 cwnd 是 4 或 3 MSS，各还能发多少？",
    "answer": [
      "先数未确认数据，第 2 段仍占 1 MSS。",
      "两种 cwnd 都得到发送窗口上限 3 MSS。",
      "扣除在途的 1 MSS，两种情况都还能发 2 MSS。"
    ],
    "goal": "区分整个发送窗口和可用于新数据的空间。",
    "checkpoints": [
      "只有第 1 段获确认",
      "取 rwnd 与有效 cwnd 的较小值",
      "扣掉仍未确认的数据"
    ],
    "source": {
      "topic": "cn-4-3",
      "section": "window-budget",
      "path": "/408-review/assets/content/cn-4-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-UDP-01",
    "topic": "cn-4-4",
    "kind": "term",
    "taskType": "概念",
    "title": "概述与分用",
    "question": "UDP 提供什么服务？复用和分用各发生在哪一端？",
    "answer": "无连接，尽最大努力交付，面向报文，无内建拥塞控制。可以一对一、一对多、多对一及多对多。发送端允许不同进程复用 UDP，接收端按目的端口分用。",
    "goal": "区分 UDP 的服务与两端的交付职责。",
    "checkpoints": [
      "无连接，尽最大努力交付，面向报文，无内建拥塞控制。可以一对一、一对多、多对一及多对多。发送端允许不同进程复用 UDP，接收端按目的端口分用。"
    ],
    "source": {
      "topic": "cn-4-4",
      "section": "overview",
      "path": "/408-review/assets/content/cn-4-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-UDP-02",
    "topic": "cn-4-4",
    "kind": "term",
    "taskType": "概念",
    "title": "首部与长度",
    "question": "UDP 首部四个字段是什么？长度最少是多少？",
    "answer": "源端口、目的端口、长度、校验和各 16 位。长度按字节计，等于 8 B 首部加原数据，最少为 8 B。",
    "goal": "根据数据长度计算 UDP 长度。",
    "checkpoints": [
      "源端口、目的端口、长度、校验和各 16 位。长度按字节计，等于 8 B 首部加原数据，最少为 8 B。"
    ],
    "source": {
      "topic": "cn-4-4",
      "section": "header",
      "path": "/408-review/assets/content/cn-4-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN4-UDP-03",
    "topic": "cn-4-4",
    "kind": "term",
    "taskType": "概念",
    "title": "IPv4 伪首部",
    "question": "IPv4 UDP 伪首部怎么排？哪些字节只参与校验？",
    "answer": "源地址 32 位、目的地址 32 位、全 0 的 8 位、协议号 17 占 8 位、UDP 长度 16 位，共 12 B。伪首部和奇数数据长度所需的末尾 1 B 补零只参与计算。",
    "goal": "按位宽写全参与计算的 IPv4 伪首部。",
    "checkpoints": [
      "源地址 32 位、目的地址 32 位、全 0 的 8 位、协议号 17 占 8 位、UDP 长度 16 位，共 12 B。伪首部和奇数数据长度所需的末尾 1 B 补零只参与计算。"
    ],
    "source": {
      "topic": "cn-4-4",
      "section": "pseudo-header",
      "path": "/408-review/assets/content/cn-4-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN4-UDP-04",
    "topic": "cn-4-4",
    "kind": "flow",
    "taskType": "流程",
    "title": "发送与接收校验",
    "question": "发送方怎么算校验和？接收方保留哪个值，什么结果算通过？",
    "answer": [
      "发送方置零校验和字段，拼入伪首部，奇数长度末尾临时补一个零字节。",
      "按网络字节序组成 16 位字，最高位进位加回最低位，取反写入校验和。",
      "接收方保留收到的校验和并按同法求和，0xFFFF 通过，其余丢弃。"
    ],
    "goal": "能分别写出发送方和接收方的计算步骤。",
    "checkpoints": [
      "发送方置零校验和字段，拼入伪首部，奇数长度末尾临时补一个零字节。",
      "按网络字节序组成 16 位字，最高位进位加回最低位，取反写入校验和。",
      "接收方保留收到的校验和并按同法求和，0xFFFF 通过，其余丢弃。"
    ],
    "source": {
      "topic": "cn-4-4",
      "section": "checksum",
      "path": "/408-review/assets/content/cn-4-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [
      "T-CN4-UDP-03",
      "T-CN4-UDP-05"
    ],
    "prereq": [
      "T-CN4-UDP-03"
    ]
  },
  {
    "id": "T-CN4-UDP-05",
    "topic": "cn-4-4",
    "kind": "term",
    "taskType": "概念",
    "title": "校验和的两个特殊值",
    "question": "IPv4 UDP 的校验和字段为全 0 表示什么？算出全 0 时填什么？",
    "answer": "字段为 0x0000 表示省略校验和。实际计算结果为 0x0000 时发送 0xFFFF。",
    "goal": "区分省略校验和与计算结果为零。",
    "checkpoints": [
      "字段为 0x0000 表示省略校验和。实际计算结果为 0x0000 时发送 0xFFFF。"
    ],
    "source": {
      "topic": "cn-4-4",
      "section": "checksum-receive",
      "path": "/408-review/assets/content/cn-4-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  }
];
