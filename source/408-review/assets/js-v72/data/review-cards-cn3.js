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
  }
];
