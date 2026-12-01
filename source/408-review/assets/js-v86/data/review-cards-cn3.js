export const CN3_CARDS = [
  {
    "id": "T-CN3-001",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "比较",
    "title": "四种交换方式",
    "question": "四种交换方式各以什么为转发单位？哪两种需要建立连接？哪些可以流水传送分组？",
    "answer": "电路预建并预留资源，连续传送比特流；报文逐站收齐整份再转发。虚电路预建逻辑路径、按虚电路号转发；数据报按目的地址独立转发。两种分组方式均可流水传输。",
    "goal": "按连接、转发单位和寻址依据辨析四种方式。",
    "checkpoints": [
      "电路与虚电路均有建立阶段",
      "整份报文与单个分组的等待粒度不同",
      "虚电路号与数据报目的地址"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "switch",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-002",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "概念",
    "title": "异构网络互连",
    "question": "IP 分组从以太网经路由器进入另一种链路时，旧帧和分组分别怎样处理？",
    "answer": "路由器解除入链路的帧封装，检查网络层首部并选择出口，再用出链路的帧格式封装。两段链路可采用不同地址和 MTU。",
    "goal": "逐跳更换链路层封装，以共同的网络层协议贯通路径。",
    "checkpoints": [
      "逐跳更换链路层封装",
      "以共同的网络层协议贯通路径"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "interconnect",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-003",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "比较",
    "title": "路由与转发",
    "question": "路由协议收敛与路由器收到一个 IP 分组，各属于哪个平面？",
    "answer": "路由协议在控制平面维护可达性并影响转发表；数据平面按目的地址匹配转发表，选择下一跳或输出接口。",
    "goal": "路由选择生成到达信息，转发按现有表项处理当前分组。",
    "checkpoints": [
      "路由选择生成到达信息",
      "转发按现有表项处理当前分组"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "router",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-004",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "概念",
    "title": "虚电路",
    "question": "虚电路为什么能在数据阶段用短标识转发？相邻两跳的标识必须相同吗？",
    "answer": "建立时沿途安装映射。交换结点用入接口和入虚电路号查出接口与出虚电路号，标识可逐跳改变；释放时删除状态。",
    "goal": "建立、传输、释放；中间结点保存连接状态。",
    "checkpoints": [
      "建立、传输、释放",
      "中间结点保存连接状态"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "service",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-005",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "概念",
    "title": "数据报",
    "question": "同一源和目的连续发送两个 IP 数据报，路径和到达次序有什么保证？",
    "answer": "每个分组独立查表。表项稳定时可能同路，路由变化时可能异路；IP 尽力而为，允许丢失、乱序。",
    "goal": "每个分组携带目的地址并独立转发。",
    "checkpoints": [
      "每个分组携带目的地址并独立转发"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "service",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-006",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "比较",
    "title": "服务边界",
    "question": "已知网络提供虚电路，能否直接推出保证可靠交付和独占带宽？",
    "answer": "能推出预建连接和沿途状态。差错恢复、流量控制、资源预留及故障恢复取决于具体服务约定。",
    "goal": "连接状态、可靠交付和带宽预留是不同属性。",
    "checkpoints": [
      "连接状态、可靠交付和带宽预留是不同属性"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "compare",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-007",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "概念",
    "title": "SDN 接口",
    "question": "按通信双方判断接口：应用提交隔离策略、设备上报端口状态、两个控制器交换可达信息。",
    "answer": "依次为北向、南向、东西向。接口方向描述层次关系；设备上报虽然向上发送，仍走南向接口。",
    "goal": "北向连接应用与控制器，南向连接控制器与设备，东西向用于控制器协作。",
    "checkpoints": [
      "北向连接应用与控制器",
      "南向连接控制器与设备",
      "东西向用于控制器协作"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "sdn",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-008",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "概念",
    "title": "SDN 取舍",
    "question": "SDN 的逻辑集中为什么可以用多个控制器实现？这样引入了什么代价？",
    "answer": "对应用提供统一控制视图，物理上可分布部署以提高容量和可用性。多个实例需同步状态，并处理控制链路故障、时延和安全风险。",
    "goal": "集中编程便于统一管理，控制系统要处理时延、可用性与状态一致性。",
    "checkpoints": [
      "集中编程便于统一管理",
      "控制系统要处理时延、可用性与状态一致性"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "sdn",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-009",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "比较",
    "title": "流量与拥塞",
    "question": "接收缓存很空，中间路由器的输出队列却持续增长，应解决哪种问题？反过来呢？",
    "answer": "前者是网络拥塞；接收方处理慢而路径畅通时要做流量控制。两类限制可以同时存在。",
    "goal": "前者保护接收方，后者保护网络中的共享资源。",
    "checkpoints": [
      "前者保护接收方",
      "后者保护网络中的共享资源"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "congestion",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-010",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "比较",
    "title": "开环与闭环",
    "question": "发送前按约定速率整形，以及收到拥塞标记后降低速率，各是哪类控制？",
    "answer": "预先按约定整形属于开环预防；检测拥塞、反馈并调整速率构成闭环。判据是决策是否依赖当前拥塞反馈。",
    "goal": "开环提前预防；闭环根据运行反馈调整。",
    "checkpoints": [
      "开环提前预防",
      "闭环根据运行反馈调整"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "congestion",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP4-1",
    "topic": "cn-3-2",
    "kind": "term",
    "taskType": "概念",
    "title": "三个长度单位",
    "question": "IHL、总长度、片偏移分别计量什么？",
    "answer": "IHL 以 4 B 计整个首部，总长度以 1 B 计本片首部和数据，片偏移以 8 B 计本片数据在原数据区中的起点。",
    "goal": "三个长度单位",
    "checkpoints": [
      "4、1、8 B",
      "指出三个计量对象"
    ],
    "source": {
      "topic": "cn-3-2",
      "section": "header",
      "path": "/408-review/assets/content/cn-3-2.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP4-2",
    "topic": "cn-3-2",
    "kind": "term",
    "taskType": "概念",
    "title": "逐跳首部变化",
    "question": "普通路由转发时，为何需要更新首部校验和？",
    "answer": "路由器先减 TTL 再决定是否转发。TTL=1 的分组减至 0 后直接丢弃。转发时更新 IPv4 首部校验和，其范围仅为 IP 首部。以太网 FCS 则覆盖 MAC 帧头和数据。",
    "goal": "逐跳首部变化",
    "checkpoints": [
      "TTL 减至零丢弃",
      "区分 IP 校验与帧 FCS"
    ],
    "source": {
      "topic": "cn-3-2",
      "section": "header",
      "path": "/408-review/assets/content/cn-3-2.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP4-3",
    "topic": "cn-3-2",
    "kind": "term",
    "taskType": "概念",
    "title": "MTU 的计量边界",
    "question": "以太网 MTU 为 1500 B 时，哪些首部计入这 1500 B？",
    "answer": "IPv4 首部与 IP 数据均计入，传输层首部也在 IP 数据内；以太网帧头、FCS 在边界外。",
    "goal": "MTU 的计量边界",
    "checkpoints": [
      "IP 首部在内",
      "帧头帧尾在外"
    ],
    "source": {
      "topic": "cn-3-2",
      "section": "mtu",
      "path": "/408-review/assets/content/cn-3-2.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-IP4-4",
    "topic": "cn-3-2",
    "kind": "flow",
    "taskType": "流程",
    "title": "按 MTU 分片",
    "question": "怎样由 MTU 写出各片的长度、偏移和 MF？",
    "answer": [
      "用原总长扣原首部得到待分数据量。",
      "非末片用本片 MTU 余量向下取 8 B 的倍数；每片总长加回本片首部。",
      "偏移用此前已切走的原始数据字节数除以 8，各片继承同一个标识号，原报最后一片 MF=0。"
    ],
    "goal": "按 MTU 分片",
    "checkpoints": [
      "非末片对齐",
      "偏移不计首部"
    ],
    "source": {
      "topic": "cn-3-2",
      "section": "fragment",
      "path": "/408-review/assets/content/cn-3-2.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP4-5",
    "topic": "cn-3-2",
    "kind": "term",
    "taskType": "概念",
    "title": "再分片与重组",
    "question": "已有分片再拆时怎样延续偏移和 MF？哪里重组？",
    "answer": "子片偏移从父片偏移继续累计；最后子片继承父片 MF，其余为 1。目的主机按源、目的、协议和 ID 归组，所有数据字节到齐才重组。",
    "goal": "再分片与重组",
    "checkpoints": [
      "偏移基于原报",
      "末子片继承 MF",
      "目的主机重组"
    ],
    "source": {
      "topic": "cn-3-2",
      "section": "fragment",
      "path": "/408-review/assets/content/cn-3-2.html",
      "version": "2026-11-30"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ADDR-01",
    "topic": "cn-3-3",
    "kind": "term",
    "taskType": "概念",
    "title": "传统分类",
    "question": "A/B/C 的类别位和主机位各是多少？",
    "answer": "类别位为 0、10、110，含类别位的网络部分为 8、16、24 位，主机位为 24、16、8 位。D 为 1110 多播，E 为 1111 保留。",
    "goal": "能判读传统分类相关情形。",
    "checkpoints": [
      "类别位为 0、10、110，含类别位的网络部分为 8、16、24 位，主机位为 24、16、8 位。D 为 1110 多播，E 为 1111 保留。"
    ],
    "source": {
      "topic": "cn-3-3",
      "section": "classful",
      "path": "/408-review/assets/content/cn-3-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ADDR-02",
    "topic": "cn-3-3",
    "kind": "term",
    "taskType": "概念",
    "title": "特殊地址",
    "question": "主机位全 0、全 1 和 127/8 各表示什么？",
    "answer": "普通子网全 0 标识网络，全 1 为广播；127/8 在本机环回。0.0.0.0 可作初始化源，255.255.255.255 为本链路有限广播。",
    "goal": "能判读特殊地址相关情形。",
    "checkpoints": [
      "普通子网全 0 标识网络，全 1 为广播；127/8 在本机环回。0.0.0.0 可作初始化源，255.255.255.255 为本链路有限广播。"
    ],
    "source": {
      "topic": "cn-3-3",
      "section": "classful",
      "path": "/408-review/assets/content/cn-3-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ADDR-03",
    "topic": "cn-3-3",
    "kind": "term",
    "taskType": "概念",
    "title": "默认网关与 ARP",
    "question": "同网段与走默认网关时分别 ARP 查询谁？",
    "answer": "同网段查询目的主机，走默认路由时查询网关接口。IP 目的地址仍是最终目的。",
    "goal": "能判读默认网关与 ARP相关情形。",
    "checkpoints": [
      "同网段查询目的主机，走默认路由时查询网关接口。IP 目的地址仍是最终目的。"
    ],
    "source": {
      "topic": "cn-3-3",
      "section": "gateway",
      "path": "/408-review/assets/content/cn-3-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ADDR-04",
    "topic": "cn-3-3",
    "kind": "term",
    "taskType": "概念",
    "title": "点到点 /31",
    "question": "/31 点到点链路的两个地址怎样分配？",
    "answer": "两个地址都可分给端点，不保留网络地址或定向广播地址。点到点链路也可按条件采用无编号接口。",
    "goal": "能判读点到点 /31相关情形。",
    "checkpoints": [
      "两个地址都可分给端点，不保留网络地址或定向广播地址。点到点链路也可按条件采用无编号接口。"
    ],
    "source": {
      "topic": "cn-3-3",
      "section": "gateway",
      "path": "/408-review/assets/content/cn-3-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ADDR-05",
    "topic": "cn-3-3",
    "kind": "term",
    "taskType": "概念",
    "title": "CIDR 地址块",
    "question": "怎样从 IP/p 求块起止及地址总数？",
    "answer": "与高 p 位全 1 的掩码按位与得起点，低 32−p 位全置 1 得终点，地址总数为 2^(32−p)。",
    "goal": "能判读CIDR 地址块相关情形。",
    "checkpoints": [
      "与高 p 位全 1 的掩码按位与得起点，低 32−p 位全置 1 得终点，地址总数为 2^(32−p)。"
    ],
    "source": {
      "topic": "cn-3-3",
      "section": "cidr",
      "path": "/408-review/assets/content/cn-3-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-ADDR-06",
    "topic": "cn-3-3",
    "kind": "flow",
    "taskType": "流程",
    "title": "路由聚合",
    "question": "什么条件下可汇总？不同下一跳怎样保留？",
    "answer": [
      "先核对下一跳、出接口与须保留的属性，再提取共同前缀。",
      "核对汇总新覆盖的空间；严格等价时不得把空洞交给汇总下一跳。",
      "允许扩大覆盖时，保留不同下一跳的更具体路由，用最长前缀匹配保证优先。"
    ],
    "goal": "能判读路由聚合相关情形。",
    "checkpoints": [
      "先核对下一跳、出接口与须保留的属性，再提取共同前缀。",
      "核对汇总新覆盖的空间；严格等价时不得把空洞交给汇总下一跳。",
      "允许扩大覆盖时，保留不同下一跳的更具体路由，用最长前缀匹配保证优先。"
    ],
    "source": {
      "topic": "cn-3-3",
      "section": "summary",
      "path": "/408-review/assets/content/cn-3-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ADDR-07",
    "topic": "cn-3-3",
    "kind": "term",
    "taskType": "概念",
    "title": "定长子网划分",
    "question": "定长子网划分怎样同时满足设备数和子网数？",
    "answer": "按最大主机需求取满足 2^h−2 的最小 h，再检查借位能否提供足够的等大子块。",
    "goal": "能判读定长子网划分相关情形。",
    "checkpoints": [
      "按最大主机需求取满足 2^h−2 的最小 h，再检查借位能否提供足够的等大子块。"
    ],
    "source": {
      "topic": "cn-3-3",
      "section": "subnet",
      "path": "/408-review/assets/content/cn-3-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-ADDR-08",
    "topic": "cn-3-3",
    "kind": "flow",
    "taskType": "流程",
    "title": "变长子网划分",
    "question": "如何用前缀树分配主机，并分别检查连续分配与完整划分？",
    "answer": [
      "先按需求求块大小，按块从大到小分配。左接 0、右接 1，容量合适即封为叶子。",
      "连续分配检查相邻已用块的末地址加 1 等于下一块首地址。",
      "完整划分要求任意根到原始叶子的路径恰好经过一个选定节点，即无重叠也无遗漏。"
    ],
    "goal": "能判读变长子网划分相关情形。",
    "checkpoints": [
      "从大到小分配",
      "已用块首尾相接",
      "完整划分的所有路径恰好命中一次"
    ],
    "source": {
      "topic": "cn-3-3",
      "section": "vlsm",
      "path": "/408-review/assets/content/cn-3-3.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-PROTO-01",
    "topic": "cn-3-4",
    "kind": "flow",
    "taskType": "流程",
    "title": "DHCP 初次分配",
    "question": "Discover、Offer、Request、ACK 分别做什么？",
    "answer": [
      "Discover 找服务器；Offer 报出候选配置。",
      "初次 Request 广播选中哪台服务器，其他服务器可收回预留。",
      "ACK 确认绑定。客户 UDP 68，服务器 UDP 67。"
    ],
    "goal": "能复述DHCP 初次分配的判据。",
    "checkpoints": [
      "Discover 找服务器；Offer 报出候选配置。",
      "初次 Request 广播选中哪台服务器，其他服务器可收回预留。",
      "ACK 确认绑定。客户 UDP 68，服务器 UDP 67。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "dhcp",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-PROTO-02",
    "topic": "cn-3-4",
    "kind": "term",
    "taskType": "概念",
    "title": "DHCP 报文地址",
    "question": "初次 Request 的源 IP 是什么？按讲义 Offer 的 IP 与 MAC 怎样发送？",
    "answer": "Request 从 0.0.0.0 发往 255.255.255.255，帧也广播。讲义示例 Offer 由服务器 IP 发往广播 IP，帧单播给客户 MAC。实际回包还取决于 BROADCAST 等条件。",
    "goal": "能复述DHCP 报文地址的判据。",
    "checkpoints": [
      "Request 从 0.0.0.0 发往 255.255.255.255，帧也广播。讲义示例 Offer 由服务器 IP 发往广播 IP，帧单播给客户 MAC。实际回包还取决于 BROADCAST 等条件。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "dhcp",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-PROTO-03",
    "topic": "cn-3-4",
    "kind": "flow",
    "taskType": "流程",
    "title": "DHCP 租约",
    "question": "默认 T1、T2 到达时怎样请求？如何提前释放？",
    "answer": [
      "T1=50%，用当前 IP 单播向原服务器续租。",
      "T2=87.5%，仍未成功则用当前 IP 广播重绑定。",
      "提前释放单播 RELEASE；到期未获续租则停用。"
    ],
    "goal": "能复述DHCP 租约的判据。",
    "checkpoints": [
      "T1=50%，用当前 IP 单播向原服务器续租。",
      "T2=87.5%，仍未成功则用当前 IP 广播重绑定。",
      "提前释放单播 RELEASE；到期未获续租则停用。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "dhcp",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-PROTO-04",
    "topic": "cn-3-4",
    "kind": "flow",
    "taskType": "流程",
    "title": "ARP 请求与响应",
    "question": "缓存未命中时，怎样得到下一跳 MAC？",
    "answer": [
      "广播请求，ARP 目标 IP 写本链路下一跳地址。",
      "目标主机向请求方单播响应。",
      "请求方缓存目标 IP 与 MAC 的映射，再封装数据帧。"
    ],
    "goal": "能复述ARP 请求与响应的判据。",
    "checkpoints": [
      "广播请求，ARP 目标 IP 写本链路下一跳地址。",
      "目标主机向请求方单播响应。",
      "请求方缓存目标 IP 与 MAC 的映射，再封装数据帧。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "arp",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-PROTO-05",
    "topic": "cn-3-4",
    "kind": "term",
    "taskType": "概念",
    "title": "逐跳解析",
    "question": "远端主机不在本局域网时，ARP 查询谁？",
    "answer": "查本链路中下一跳路由器的接口 MAC。每个转发路由器按出链路及下一跳独立解析。",
    "goal": "能复述逐跳解析的判据。",
    "checkpoints": [
      "查本链路中下一跳路由器的接口 MAC。每个转发路由器按出链路及下一跳独立解析。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "arp",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-PROTO-06",
    "topic": "cn-3-4",
    "kind": "term",
    "taskType": "概念",
    "title": "ICMP 差错类型",
    "question": "ICMP 3、5、11、12 分别表示什么？",
    "answer": "依次为终点不可达、改变路由、时间超过和参数问题。ping 用 8/0；时间戳请求/回答是 13/14。",
    "goal": "能复述ICMP 差错类型的判据。",
    "checkpoints": [
      "依次为终点不可达、改变路由、时间超过和参数问题。ping 用 8/0；时间戳请求/回答是 13/14。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "icmp",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-PROTO-07",
    "topic": "cn-3-4",
    "kind": "term",
    "taskType": "概念",
    "title": "ICMP 抑制差错",
    "question": "哪些典型情况不发 ICMP 差错报告？",
    "answer": "ICMP 差错报文、非首片、广播或多播、源地址不是有效单播主机。",
    "goal": "能复述ICMP 抑制差错的判据。",
    "checkpoints": [
      "ICMP 差错报文、非首片、广播或多播、源地址不是有效单播主机。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "icmp",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-PROTO-08",
    "topic": "cn-3-4",
    "kind": "flow",
    "taskType": "流程",
    "title": "NAPT 去程与回程",
    "question": "NAPT 如何让两台内网主机共享同一个公网 IP？",
    "answer": [
      "按内网源地址和源端口建立到公网地址和分配端口的映射。",
      "去程改源端点，回程凭公网目的端点查表还原内网目的端点。"
    ],
    "goal": "能复述NAPT 去程与回程的判据。",
    "checkpoints": [
      "按内网源地址和源端口建立到公网地址和分配端口的映射。",
      "去程改源端点，回程凭公网目的端点查表还原内网目的端点。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "nat",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-PROTO-09",
    "topic": "cn-3-4",
    "kind": "term",
    "taskType": "概念",
    "title": "静态端口映射",
    "question": "公网用户如何访问配置了静态端口映射的内网服务？",
    "answer": "公网请求发给 NAT 的公网 IP 和映射端口，入站时转换成内网服务 IP 和服务端口，再转发。",
    "goal": "能复述静态端口映射的判据。",
    "checkpoints": [
      "公网请求发给 NAT 的公网 IP 和映射端口，入站时转换成内网服务 IP 和服务端口，再转发。"
    ],
    "source": {
      "topic": "cn-3-4",
      "section": "nat",
      "path": "/408-review/assets/content/cn-3-4.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-FWD-01",
    "topic": "cn-3-5",
    "kind": "flow",
    "taskType": "流程",
    "title": "直接交付与默认网关",
    "question": "主机如何决定首帧发给谁？",
    "answer": [
      "用本接口掩码比较本机和目的的网络地址。",
      "同网查目的主机 MAC；异网且命中默认路由时查网关 MAC。",
      "封装时目的 IP 仍是最终主机。"
    ],
    "goal": "能复述直接交付与默认网关的判据。",
    "checkpoints": [
      "用本接口掩码比较本机和目的的网络地址。",
      "同网查目的主机 MAC；异网且命中默认路由时查网关 MAC。",
      "封装时目的 IP 仍是最终主机。"
    ],
    "source": {
      "topic": "cn-3-5",
      "section": "host",
      "path": "/408-review/assets/content/cn-3-5.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-FWD-02",
    "topic": "cn-3-5",
    "kind": "flow",
    "taskType": "流程",
    "title": "前缀匹配顺序",
    "question": "如何比较 /32、网络前缀与 /0？",
    "answer": [
      "逐项用表项掩码与目的 IP 相与，等于表项前缀才匹配。",
      "取最长匹配，/32 最具体，/0 最宽。",
      "没有匹配时丢弃，按 ICMP 规则报告不可达。"
    ],
    "goal": "能复述前缀匹配顺序的判据。",
    "checkpoints": [
      "逐项用表项掩码与目的 IP 相与，等于表项前缀才匹配。",
      "取最长匹配，/32 最具体，/0 最宽。",
      "没有匹配时丢弃，按 ICMP 规则报告不可达。"
    ],
    "source": {
      "topic": "cn-3-5",
      "section": "lookup",
      "path": "/408-review/assets/content/cn-3-5.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-FWD-03",
    "topic": "cn-3-5",
    "kind": "term",
    "taskType": "概念",
    "title": "直连与间接转发",
    "question": "直连项与间接项分别在出接口解析谁？",
    "answer": "直连解析最终目的 IP，间接解析下一跳路由器在共同链路上的接口 IP。",
    "goal": "能复述直连与间接转发的判据。",
    "checkpoints": [
      "直连解析最终目的 IP，间接解析下一跳路由器在共同链路上的接口 IP。"
    ],
    "source": {
      "topic": "cn-3-5",
      "section": "lookup",
      "path": "/408-review/assets/content/cn-3-5.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-FWD-04",
    "topic": "cn-3-5",
    "kind": "term",
    "taskType": "概念",
    "title": "逐跳填写 IP 与 MAC",
    "question": "H1 经 R1、R2 发往 H3，每跳帧目的 MAC 和目的 IP 如何填？",
    "answer": "帧目的 MAC 依次为 R1 的 N1 侧、R2 的 N2 侧、H3。每一跳 IPv4 目的均为 H3，两个路由器分别减 TTL 并更新首部校验和。",
    "goal": "能复述逐跳填写 IP 与 MAC的判据。",
    "checkpoints": [
      "帧目的 MAC 依次为 R1 的 N1 侧、R2 的 N2 侧、H3。每一跳 IPv4 目的均为 H3，两个路由器分别减 TTL 并更新首部校验和。"
    ],
    "source": {
      "topic": "cn-3-5",
      "section": "walk",
      "path": "/408-review/assets/content/cn-3-5.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-FWD-05",
    "topic": "cn-3-5",
    "kind": "term",
    "taskType": "概念",
    "title": "匹配后不能转发",
    "question": "为什么命中路由也可能发不出去？",
    "answer": "TTL 减至 0 丢弃；超过出链路 MTU 时分片或按 DF 丢弃；出链路下一跳解析失败时无法封帧。",
    "goal": "能复述匹配后不能转发的判据。",
    "checkpoints": [
      "TTL 减至 0 丢弃；超过出链路 MTU 时分片或按 DF 丢弃；出链路下一跳解析失败时无法封帧。"
    ],
    "source": {
      "topic": "cn-3-5",
      "section": "exceptions",
      "path": "/408-review/assets/content/cn-3-5.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP6-01",
    "topic": "cn-3-6",
    "kind": "term",
    "taskType": "概念",
    "title": "IPv6 基本首部",
    "question": "IPv6 地址和基本首部多长？有效载荷算哪些字节？",
    "answer": "地址 128 位，基本首部固定 40 B。载荷长度覆盖扩展首部与上层数据。",
    "goal": "能准确判读IPv6 基本首部。",
    "checkpoints": [
      "地址 128 位，基本首部固定 40 B。载荷长度覆盖扩展首部与上层数据。"
    ],
    "source": {
      "topic": "cn-3-6",
      "section": "header",
      "path": "/408-review/assets/content/cn-3-6.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP6-02",
    "topic": "cn-3-6",
    "kind": "term",
    "taskType": "概念",
    "title": "IPv6 与 IPv4 字段对照",
    "question": "IPv6 如何指示后续首部，路由器能否分片？",
    "answer": "下一个首部字段构成首部链。分片信息位于分片扩展首部，只有源节点分片，基本首部没有校验和。",
    "goal": "能准确判读IPv6 与 IPv4 字段对照。",
    "checkpoints": [
      "下一个首部字段构成首部链。分片信息位于分片扩展首部，只有源节点分片，基本首部没有校验和。"
    ],
    "source": {
      "topic": "cn-3-6",
      "section": "header",
      "path": "/408-review/assets/content/cn-3-6.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-IP6-03",
    "topic": "cn-3-6",
    "kind": "flow",
    "taskType": "流程",
    "title": "零压缩与还原",
    "question": "ff05::b3 如何展开？怎样写规范缩写？",
    "answer": [
      "显式两组，双冒号补六组零，再将每组补满四个字符。",
      "正向删组内前导零，单次压缩最长全零组串，同长取左边，单组零不做双冒号压缩。"
    ],
    "goal": "能准确判读零压缩与还原。",
    "checkpoints": [
      "显式两组，双冒号补六组零，再将每组补满四个字符。",
      "正向删组内前导零，单次压缩最长全零组串，同长取左边，单组零不做双冒号压缩。"
    ],
    "source": {
      "topic": "cn-3-6",
      "section": "notation",
      "path": "/408-review/assets/content/cn-3-6.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP6-04",
    "topic": "cn-3-6",
    "kind": "term",
    "taskType": "概念",
    "title": "任播与多播",
    "question": "任播和多播分别交付给几个成员？",
    "answer": "任播交给地址的其中一个成员，通常按路由度量选最近；多播交给相应组成员。",
    "goal": "能准确判读任播与多播。",
    "checkpoints": [
      "任播交给地址的其中一个成员，通常按路由度量选最近；多播交给相应组成员。"
    ],
    "source": {
      "topic": "cn-3-6",
      "section": "types",
      "path": "/408-review/assets/content/cn-3-6.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP6-05",
    "topic": "cn-3-6",
    "kind": "term",
    "taskType": "概念",
    "title": "常见 IPv6 前缀",
    "question": "::、::1、ff00::/8、fe80::/10 分别表示什么？",
    "answer": "依次是未指定地址、环回、多播和链路本地单播。",
    "goal": "能准确判读常见 IPv6 前缀。",
    "checkpoints": [
      "依次是未指定地址、环回、多播和链路本地单播。"
    ],
    "source": {
      "topic": "cn-3-6",
      "section": "types",
      "path": "/408-review/assets/content/cn-3-6.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-IP6-06",
    "topic": "cn-3-6",
    "kind": "term",
    "taskType": "概念",
    "title": "双协议栈与隧道",
    "question": "双协议栈和 IPv6 over IPv4 隧道分别怎样工作？",
    "answer": "双协议栈同时运行两种协议，择一通信。隧道入口包入 IPv4，途中按外层转发，出口取出 IPv6。",
    "goal": "能准确判读双协议栈与隧道。",
    "checkpoints": [
      "双协议栈同时运行两种协议，择一通信。隧道入口包入 IPv4，途中按外层转发，出口取出 IPv6。"
    ],
    "source": {
      "topic": "cn-3-6",
      "section": "transition",
      "path": "/408-review/assets/content/cn-3-6.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ROUTE-01",
    "topic": "cn-3-7",
    "kind": "term",
    "taskType": "概念",
    "title": "RIP 与 OSPF",
    "question": "两者向谁发送什么信息，用什么封装？",
    "answer": "RIP 向邻居周期通告整张可通告的路由表，UDP 520。OSPF 洪泛局部链路状态，直接封装进 IP，协议号 89。",
    "goal": "能独立判读RIP 与 OSPF。",
    "checkpoints": [
      "RIP 向邻居周期通告整张可通告的路由表，UDP 520。OSPF 洪泛局部链路状态，直接封装进 IP，协议号 89。"
    ],
    "source": {
      "topic": "cn-3-7",
      "section": "compare",
      "path": "/408-review/assets/content/cn-3-7.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-ROUTE-02",
    "topic": "cn-3-7",
    "kind": "flow",
    "taskType": "流程",
    "title": "RIP 更新",
    "question": "收到邻居 X 对 N 的距离通告，何时换表？",
    "answer": [
      "候选经 X，距离加 1（最高 16）；直连距离 1。",
      "缺表项且可达则新增；原经 X 则接受新距离，包括变差。",
      "原经另一邻居时，候选更短才替换。"
    ],
    "goal": "能独立判读RIP 更新。",
    "checkpoints": [
      "候选经 X，距离加 1（最高 16）；直连距离 1。",
      "缺表项且可达则新增；原经 X 则接受新距离，包括变差。",
      "原经另一邻居时，候选更短才替换。"
    ],
    "source": {
      "topic": "cn-3-7",
      "section": "rip-update",
      "path": "/408-review/assets/content/cn-3-7.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ROUTE-03",
    "topic": "cn-3-7",
    "kind": "term",
    "taskType": "概念",
    "title": "坏消息传得慢",
    "question": "断链后为什么距离会上升到 16？",
    "answer": "邻居通告的旧距离可能依赖自己，两台路由器互指，经每次更新把距离逐步增大。触发更新、水平分割与毒性逆转可抑制。",
    "goal": "能独立判读坏消息传得慢。",
    "checkpoints": [
      "邻居通告的旧距离可能依赖自己，两台路由器互指，经每次更新把距离逐步增大。触发更新、水平分割与毒性逆转可抑制。"
    ],
    "source": {
      "topic": "cn-3-7",
      "section": "rip-loop",
      "path": "/408-review/assets/content/cn-3-7.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ROUTE-04",
    "topic": "cn-3-7",
    "kind": "term",
    "taskType": "概念",
    "title": "OSPF 区域与 LSDB",
    "question": "ABR、ASBR 各做什么？LSDB 怎样变成路由表？",
    "answer": "ABR 连接区域并通告跨区路由，ASBR 引入外部路由。同一区域同步 LSDB，每台路由器以自身为根做 SPF。",
    "goal": "能独立判读OSPF 区域与 LSDB。",
    "checkpoints": [
      "ABR 连接区域并通告跨区路由，ASBR 引入外部路由。同一区域同步 LSDB，每台路由器以自身为根做 SPF。"
    ],
    "source": {
      "topic": "cn-3-7",
      "section": "ospf-areas",
      "path": "/408-review/assets/content/cn-3-7.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-ROUTE-05",
    "topic": "cn-3-7",
    "kind": "flow",
    "taskType": "流程",
    "title": "OSPF 五种报文",
    "question": "邻接双方如何补齐 LSDB？",
    "answer": [
      "Hello 确认邻居可达。",
      "DBD 交换摘要；LSR 请求需要的 LSA。",
      "LSU 交付完整 LSA，LSAck 确认。"
    ],
    "goal": "能独立判读OSPF 五种报文。",
    "checkpoints": [
      "Hello 确认邻居可达。",
      "DBD 交换摘要；LSR 请求需要的 LSA。",
      "LSU 交付完整 LSA，LSAck 确认。"
    ],
    "source": {
      "topic": "cn-3-7",
      "section": "ospf-sync",
      "path": "/408-review/assets/content/cn-3-7.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-ROUTE-06",
    "topic": "cn-3-7",
    "kind": "term",
    "taskType": "概念",
    "title": "LSA 新旧与计时",
    "question": "链路不变时还会发送 LSA 吗？怎样判新旧？",
    "answer": "会，自发 LSA 每 30 分钟刷新，MaxAge 为 60 分钟。同一 LSA 序号越大越新，相同时继续比较校验和、年龄。",
    "goal": "能独立判读LSA 新旧与计时。",
    "checkpoints": [
      "会，自发 LSA 每 30 分钟刷新，MaxAge 为 60 分钟。同一 LSA 序号越大越新，相同时继续比较校验和、年龄。"
    ],
    "source": {
      "topic": "cn-3-7",
      "section": "ospf-sync",
      "path": "/408-review/assets/content/cn-3-7.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-BGP-01",
    "topic": "cn-3-8",
    "kind": "term",
    "taskType": "概念",
    "title": "BGP 基本机制",
    "question": "BGP 是哪类协议，使用什么传输，怎样更新？",
    "answer": "路径向量、应用层、TCP 179。建立后先发送可通告路由，之后增量通告或撤销。",
    "goal": "能判读BGP 基本机制。",
    "checkpoints": [
      "路径向量、应用层、TCP 179。建立后先发送可通告路由，之后增量通告或撤销。"
    ],
    "source": {
      "topic": "cn-3-8",
      "section": "path",
      "path": "/408-review/assets/content/cn-3-8.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-BGP-02",
    "topic": "cn-3-8",
    "kind": "term",
    "taskType": "概念",
    "title": "BGP 路由属性",
    "question": "AS_PATH 与 NEXT_HOP 各表示什么？",
    "answer": "AS_PATH 记录 AS 序列，含本 AS 通常拒绝。NEXT_HOP 是下一跳 IP，直连 eBGP 常用对端互连接口，iBGP 可保留或改写。",
    "goal": "能判读BGP 路由属性。",
    "checkpoints": [
      "AS_PATH 记录 AS 序列，含本 AS 通常拒绝。NEXT_HOP 是下一跳 IP，直连 eBGP 常用对端互连接口，iBGP 可保留或改写。"
    ],
    "source": {
      "topic": "cn-3-8",
      "section": "path",
      "path": "/408-review/assets/content/cn-3-8.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-BGP-03",
    "topic": "cn-3-8",
    "kind": "term",
    "taskType": "概念",
    "title": "eBGP 与 iBGP",
    "question": "如何分别使用 eBGP、iBGP 和 IGP？",
    "answer": "eBGP 跨 AS 学前缀，iBGP 在同 AS 内传播，IGP 提供到 BGP 下一跳的域内可达性。",
    "goal": "能判读eBGP 与 iBGP。",
    "checkpoints": [
      "eBGP 跨 AS 学前缀，iBGP 在同 AS 内传播，IGP 提供到 BGP 下一跳的域内可达性。"
    ],
    "source": {
      "topic": "cn-3-8",
      "section": "path",
      "path": "/408-review/assets/content/cn-3-8.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN3-BGP-04",
    "topic": "cn-3-8",
    "kind": "flow",
    "taskType": "流程",
    "title": "BGP 选路",
    "question": "讲义的 BGP 四级选路顺序是什么？",
    "answer": [
      "本地偏好取最大，再取最短 AS_PATH。",
      "前两项打平，热土豆选到下一跳的最小 IGP 代价。",
      "仍打平按简化口径取较小 BGP 标识符。"
    ],
    "goal": "能判读BGP 选路。",
    "checkpoints": [
      "本地偏好取最大，再取最短 AS_PATH。",
      "前两项打平，热土豆选到下一跳的最小 IGP 代价。",
      "仍打平按简化口径取较小 BGP 标识符。"
    ],
    "source": {
      "topic": "cn-3-8",
      "section": "selection",
      "path": "/408-review/assets/content/cn-3-8.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN3-BGP-05",
    "topic": "cn-3-8",
    "kind": "term",
    "taskType": "概念",
    "title": "BGP 四种基本报文",
    "question": "OPEN、UPDATE、KEEPALIVE、NOTIFICATION 各做什么？",
    "answer": "协商建立、通告或撤销、确认与保活、报告错误并关闭。KEEPALIVE 只有 19 B 通用首部。",
    "goal": "能判读BGP 四种基本报文。",
    "checkpoints": [
      "协商建立、通告或撤销、确认与保活、报告错误并关闭。KEEPALIVE 只有 19 B 通用首部。"
    ],
    "source": {
      "topic": "cn-3-8",
      "section": "messages",
      "path": "/408-review/assets/content/cn-3-8.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN-3-9-MULTICAST-01",
    "topic": "cn-3-9",
    "kind": "term",
    "taskType": "概念",
    "title": "多播交付与边界",
    "question": "多播怎样节省流量？源地址和差错报告有什么限制？",
    "answer": "共用路径只传一份，分叉点复制。尽力交付，源用单播地址，一般不对多播目的发送 ICMP 差错。常见应用用 UDP，TCP 无多播连接。",
    "goal": "能独立判读多播交付与边界。",
    "checkpoints": [
      "共用路径只传一份，分叉点复制。尽力交付，源用单播地址，一般不对多播目的发送 ICMP 差错。常见应用用 UDP，TCP 无多播连接。"
    ],
    "source": {
      "topic": "cn-3-9",
      "section": "multicast",
      "path": "/408-review/assets/content/cn-3-9.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN-3-9-MAPPING-02",
    "topic": "cn-3-9",
    "kind": "term",
    "taskType": "概念",
    "title": "多播地址映射",
    "question": "多播 IP 的哪些位写入 MAC？为什么发生碰撞？",
    "answer": "MAC 前 25 位固定，只复制低 23 位。D 类的 28 个可变位有 5 位舍弃，至多 32 个组共用一个 MAC。",
    "goal": "能独立判读多播地址映射。",
    "checkpoints": [
      "MAC 前 25 位固定，只复制低 23 位。D 类的 28 个可变位有 5 位舍弃，至多 32 个组共用一个 MAC。"
    ],
    "source": {
      "topic": "cn-3-9",
      "section": "mapping",
      "path": "/408-review/assets/content/cn-3-9.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN-3-9-IGMP-03",
    "topic": "cn-3-9",
    "kind": "term",
    "taskType": "概念",
    "title": "IGMP 的作用",
    "question": "IGMP 在哪里管理成员？IP 协议号是多少？",
    "answer": "在本地链路的主机与相邻多播路由器之间管理成员关系，直接封装在 IPv4 中，协议号 2。",
    "goal": "能独立判读IGMP 的作用。",
    "checkpoints": [
      "在本地链路的主机与相邻多播路由器之间管理成员关系，直接封装在 IPv4 中，协议号 2。"
    ],
    "source": {
      "topic": "cn-3-9",
      "section": "igmp",
      "path": "/408-review/assets/content/cn-3-9.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN-3-10-MOBILE-TERMS-01",
    "topic": "cn-3-10",
    "kind": "term",
    "taskType": "概念",
    "title": "移动 IP 注册",
    "question": "注册后归属代理保存什么？",
    "answer": "保存永久地址到转交地址的绑定及有效期。该绑定将长期身份与当前位置对应起来。",
    "goal": "能独立判读移动 IP 注册。",
    "checkpoints": [
      "保存永久地址到转交地址的绑定及有效期。该绑定将长期身份与当前位置对应起来。"
    ],
    "source": {
      "topic": "cn-3-10",
      "section": "mobile-terms",
      "path": "/408-review/assets/content/cn-3-10.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN-3-10-TUNNEL-02",
    "topic": "cn-3-10",
    "kind": "flow",
    "taskType": "流程",
    "title": "移动 IP 的双向地址",
    "question": "通信者到移动站的内外层地址是什么？返程如何走？",
    "answer": [
      "原报文 B→永久地址；归属代理加上 HA→CoA 的外层。",
      "隧道出口去掉外层再交付；基本模型返程用永久地址→B，可从被访网直接发出。"
    ],
    "goal": "能独立判读移动 IP 的双向地址。",
    "checkpoints": [
      "原报文 B→永久地址；归属代理加上 HA→CoA 的外层。",
      "隧道出口去掉外层再交付；基本模型返程用永久地址→B，可从被访网直接发出。"
    ],
    "source": {
      "topic": "cn-3-10",
      "section": "tunnel",
      "path": "/408-review/assets/content/cn-3-10.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN-3-10-TUNNEL-03",
    "topic": "cn-3-10",
    "kind": "term",
    "taskType": "概念",
    "title": "三角形路由",
    "question": "两端同在被访网络时为什么仍可能绕行？",
    "answer": "通信者使用永久地址，去程仍按归属前缀到归属代理，再由隧道送往被访网络；返程可以直达。",
    "goal": "能独立判读三角形路由。",
    "checkpoints": [
      "通信者使用永久地址，去程仍按归属前缀到归属代理，再由隧道送往被访网络；返程可以直达。"
    ],
    "source": {
      "topic": "cn-3-10",
      "section": "tunnel",
      "path": "/408-review/assets/content/cn-3-10.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN-3-11-STRUCTURE-01",
    "topic": "cn-3-11",
    "kind": "flow",
    "taskType": "流程",
    "title": "路由器结构",
    "question": "路由处理器、输入端口、交换结构和输出端口分别做什么？",
    "answer": [
      "路由处理器选路并生成转发信息。",
      "输入端口收帧、提取分组并查转发表，交换结构把分组送到出端口。",
      "输出端口负责排队、调度、封装和发送。"
    ],
    "goal": "能独立判读路由器结构。",
    "checkpoints": [
      "路由处理器选路并生成转发信息。",
      "输入端口收帧、提取分组并查转发表，交换结构把分组送到出端口。",
      "输出端口负责排队、调度、封装和发送。"
    ],
    "source": {
      "topic": "cn-3-11",
      "section": "structure",
      "path": "/408-review/assets/content/cn-3-11.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN-3-1-OPENFLOW-01",
    "topic": "cn-3-1",
    "kind": "term",
    "taskType": "概念",
    "title": "OpenFlow 流表",
    "question": "流表包含什么？OpenFlow 在哪一侧？",
    "answer": "匹配字段、计数器及指令与动作。OpenFlow 是南向接口，控制器下发规则，设备匹配后可转发、复制、丢弃或改写。",
    "goal": "能独立判读OpenFlow 流表。",
    "checkpoints": [
      "匹配字段、计数器及指令与动作。OpenFlow 是南向接口，控制器下发规则，设备匹配后可转发、复制、丢弃或改写。"
    ],
    "source": {
      "topic": "cn-3-1",
      "section": "openflow",
      "path": "/408-review/assets/content/cn-3-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  }
];
