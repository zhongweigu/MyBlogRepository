export const CN5_CARDS = [
  {
    "id": "T-CN5-APP-01",
    "topic": "cn-5-1",
    "kind": "term",
    "taskType": "概念",
    "title": "协议与模型",
    "question": "应用层协议与应用模型各规定什么？",
    "answer": "协议规定报文类型、语法、语义和交互规则。模型说明应用端点怎样组织、谁向谁提供服务。",
    "goal": "应用层协议与应用模型各规定什么？",
    "checkpoints": [
      "协议规定报文类型、语法、语义和交互规则。模型说明应用端点怎样组织、谁向谁提供服务。"
    ],
    "source": {
      "topic": "cn-5-1",
      "section": "models",
      "path": "/408-review/assets/content/cn-5-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-APP-02",
    "topic": "cn-5-1",
    "kind": "term",
    "taskType": "概念",
    "title": "客户/服务器模型",
    "question": "C/S 的请求由谁发起？优点和扩展瓶颈是什么？",
    "answer": "客户端主动定位服务器并请求，服务器持续监听，并处理多个客户请求。便于集中管理，但并发受服务端资源约束。",
    "goal": "C/S 的请求由谁发起？优点和扩展瓶颈是什么？",
    "checkpoints": [
      "客户端主动定位服务器并请求，服务器持续监听，并处理多个客户请求。便于集中管理，但并发受服务端资源约束。"
    ],
    "source": {
      "topic": "cn-5-1",
      "section": "client-server",
      "path": "/408-review/assets/content/cn-5-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-APP-03",
    "topic": "cn-5-1",
    "kind": "term",
    "taskType": "概念",
    "title": "对等模型",
    "question": "P2P 节点怎样交换数据？有什么开销？",
    "answer": "节点既可上传也可下载，直接交换数据，分摊服务负载。节点进出影响资源可用性，参加节点要承担带宽、缓存和连接开销。",
    "goal": "P2P 节点怎样交换数据？有什么开销？",
    "checkpoints": [
      "节点既可上传也可下载，直接交换数据，分摊服务负载。节点进出影响资源可用性，参加节点要承担带宽、缓存和连接开销。"
    ],
    "source": {
      "topic": "cn-5-1",
      "section": "peer-to-peer",
      "path": "/408-review/assets/content/cn-5-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-APP-04",
    "topic": "cn-5-1",
    "kind": "term",
    "taskType": "概念",
    "title": "典型应用",
    "question": "Web、FTP、远程登录、邮件、DNS 和 BitTorrent 各用哪种典型模型？",
    "answer": "Web、FTP、远程登录、邮件、DNS 采用 C/S。BitTorrent 的文件分块交换是 P2P。",
    "goal": "Web、FTP、远程登录、邮件、DNS 和 BitTorrent 各用哪种典型模型？",
    "checkpoints": [
      "Web、FTP、远程登录、邮件、DNS 采用 C/S。BitTorrent 的文件分块交换是 P2P。"
    ],
    "source": {
      "topic": "cn-5-1",
      "section": "services",
      "path": "/408-review/assets/content/cn-5-1.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-DNS-01",
    "topic": "cn-5-2",
    "kind": "term",
    "taskType": "概念",
    "title": "DNS 功能与端口",
    "question": "普通 DNS 查询的常见传输协议和端口是什么？怎样读 mail.cctv.com.？",
    "answer": "常用 UDP 53，也支持 TCP 53。域名右侧层级最高，从根 . 到 com、cctv、mail。",
    "goal": "普通 DNS 查询的常见传输协议和端口是什么？怎样读 mail.cctv.com.？",
    "checkpoints": [
      "常用 UDP 53，也支持 TCP 53。域名右侧层级最高，从根 . 到 com、cctv、mail。"
    ],
    "source": {
      "topic": "cn-5-2",
      "section": "namespace",
      "path": "/408-review/assets/content/cn-5-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-DNS-02",
    "topic": "cn-5-2",
    "kind": "term",
    "taskType": "概念",
    "title": "域、区与委派",
    "question": "切出一个子区后，父区和域的范围分别怎样变？",
    "answer": "域仍是完整子树。父区的权威数据范围在委派处截断，保留 NS 和必要胶水，子区有自己的权威数据。父子区的服务器可以相同或不同。",
    "goal": "切出一个子区后，父区和域的范围分别怎样变？",
    "checkpoints": [
      "域仍是完整子树。父区的权威数据范围在委派处截断，保留 NS 和必要胶水，子区有自己的权威数据。父子区的服务器可以相同或不同。"
    ],
    "source": {
      "topic": "cn-5-2",
      "section": "zones",
      "path": "/408-review/assets/content/cn-5-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-DNS-03",
    "topic": "cn-5-2",
    "kind": "term",
    "taskType": "概念",
    "title": "四类服务器",
    "question": "查 www.abc.com，根、顶级域、权威、本地服务器各做什么？",
    "answer": "本地服务器代主机查。根提供 .com 引荐，.com 提供 abc.com 引荐，abc.com 区权威返回 www 的记录。",
    "goal": "查 www.abc.com，根、顶级域、权威、本地服务器各做什么？",
    "checkpoints": [
      "本地服务器代主机查。根提供 .com 引荐，.com 提供 abc.com 引荐，abc.com 区权威返回 www 的记录。"
    ],
    "source": {
      "topic": "cn-5-2",
      "section": "servers",
      "path": "/408-review/assets/content/cn-5-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN5-DNS-04",
    "topic": "cn-5-2",
    "kind": "flow",
    "taskType": "流程",
    "title": "递归、迭代与计数",
    "question": "谁负责继续查？本地 DNS 何时对外发 0、1、3 或 4 条请求？",
    "answer": [
      "递归把查找交给受询方，迭代由查询者根据引荐继续查。缓存命中最终记录可为 0；全递归且本地需上问时本地发 1 条；逐级迭代且无缓存时，根、顶级域和一个权威需 3 条，再访问一个独立子区权威需 4 条。",
      "确定要数的发送者和缓存条件。",
      "递归请求交由被询问方代查，迭代时由原查询者依引荐继续问。",
      "按实际发出的请求计数，排除回复与其他主体发送的请求。"
    ],
    "goal": "谁负责继续查？本地 DNS 何时对外发 0、1、3 或 4 条请求？",
    "checkpoints": [
      "确定要数的发送者和缓存条件。",
      "递归请求交由被询问方代查，迭代时由原查询者依引荐继续问。",
      "按实际发出的请求计数，排除回复与其他主体发送的请求。"
    ],
    "source": {
      "topic": "cn-5-2",
      "section": "resolution",
      "path": "/408-review/assets/content/cn-5-2.html",
      "version": "2026-12-01"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  }
];
