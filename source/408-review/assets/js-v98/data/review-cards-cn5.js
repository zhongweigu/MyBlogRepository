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
  },
  {
    "id": "T-CN5-FTP-01",
    "topic": "cn-5-3",
    "kind": "term",
    "taskType": "概念",
    "title": "FTP 主进程与从进程",
    "question": "什么时刻创建会话工作进程和数据传送任务？",
    "answer": "主进程监听 TCP 21，接受新控制连接时交给会话从进程，自己继续监听。传输请求到达后启用两端数据传送进程，传完通常关闭数据连接。",
    "goal": "能够解释FTP 主进程与从进程及其适用条件。",
    "checkpoints": [
      "主进程监听 TCP 21，接受新控制连接时交给会话从进程，自己继续监听。传输请求到达后启用两端数据传送进程，传完通常关闭数据连接。"
    ],
    "source": {
      "topic": "cn-5-3",
      "section": "processes",
      "path": "/408-review/assets/content/cn-5-3.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-FTP-02",
    "topic": "cn-5-3",
    "kind": "term",
    "taskType": "概念",
    "title": "控制与数据连接",
    "question": "文件命令走哪条连接，为什么是带外？",
    "answer": "控制连接使用服务器 TCP 21，会话期间传送命令与响应。文件和目录数据使用独立 TCP 数据连接，控制信息因分开传输而是带外。",
    "goal": "能够解释控制与数据连接及其适用条件。",
    "checkpoints": [
      "控制连接使用服务器 TCP 21，会话期间传送命令与响应。文件和目录数据使用独立 TCP 数据连接，控制信息因分开传输而是带外。"
    ],
    "source": {
      "topic": "cn-5-3",
      "section": "processes",
      "path": "/408-review/assets/content/cn-5-3.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN5-FTP-03",
    "topic": "cn-5-3",
    "kind": "flow",
    "taskType": "流程",
    "title": "主动与被动模式",
    "question": "相对谁称主动或被动？三条连接的端口如何对应？",
    "answer": [
      "控制连接由客户端的临时端口向服务器 21 建立。",
      "PORT 时客户端在 Cdata 监听，服务器通常从 20 发起连接。",
      "PASV 时服务器公布监听端口，客户端从临时数据端口发起连接。"
    ],
    "goal": "能够解释主动与被动模式及其适用条件。",
    "checkpoints": [
      "控制连接由客户端的临时端口向服务器 21 建立。",
      "PORT 时客户端在 Cdata 监听，服务器通常从 20 发起连接。",
      "PASV 时服务器公布监听端口，客户端从临时数据端口发起连接。"
    ],
    "source": {
      "topic": "cn-5-3",
      "section": "modes",
      "path": "/408-review/assets/content/cn-5-3.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-FTP-04",
    "topic": "cn-5-3",
    "kind": "term",
    "taskType": "概念",
    "title": "NAT 与 NFS",
    "question": "PORT 为什么难以穿过客户端 NAT？NFS 怎样操作远程文件？",
    "answer": "PORT 可能公布私网地址，数据连接还要从外部连入。普通 NAT 不处理命令正文，FTP ALG 或适当的映射和可达地址可协助。NFS 支持打开远程文件并按偏移读写。",
    "goal": "能够解释NAT 与 NFS及其适用条件。",
    "checkpoints": [
      "PORT 可能公布私网地址，数据连接还要从外部连入。普通 NAT 不处理命令正文，FTP ALG 或适当的映射和可达地址可协助。NFS 支持打开远程文件并按偏移读写。"
    ],
    "source": {
      "topic": "cn-5-3",
      "section": "nat-nfs",
      "path": "/408-review/assets/content/cn-5-3.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-MAIL-01",
    "topic": "cn-5-4",
    "kind": "term",
    "taskType": "概念",
    "title": "邮件系统角色",
    "question": "用户代理、发送端服务器、接收端服务器分别负责什么？",
    "answer": "用户代理写信与取信，发送端服务器缓存待发邮件，再以 SMTP 客户端身份发送，接收端服务器接收并保存到用户邮箱。邮件服务器可分别承担 C/S 的两种角色。",
    "goal": "能够解释邮件系统角色及其适用条件。",
    "checkpoints": [
      "用户代理写信与取信，发送端服务器缓存待发邮件，再以 SMTP 客户端身份发送，接收端服务器接收并保存到用户邮箱。邮件服务器可分别承担 C/S 的两种角色。"
    ],
    "source": {
      "topic": "cn-5-4",
      "section": "workflow",
      "path": "/408-review/assets/content/cn-5-4.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-MAIL-02",
    "topic": "cn-5-4",
    "kind": "term",
    "taskType": "概念",
    "title": "推送与拉取",
    "question": "SMTP、POP3 用什么传输协议和端口，分别由谁发起？",
    "answer": "SMTP 通常用 TCP 25 做服务器间传递，由发送方主动推送。POP3 通常用 TCP 110，由收件人的用户代理主动拉取。浏览器可通过 HTTP/HTTPS 访问 Web 邮箱。",
    "goal": "能够解释推送与拉取及其适用条件。",
    "checkpoints": [
      "SMTP 通常用 TCP 25 做服务器间传递，由发送方主动推送。POP3 通常用 TCP 110，由收件人的用户代理主动拉取。浏览器可通过 HTTP/HTTPS 访问 Web 邮箱。"
    ],
    "source": {
      "topic": "cn-5-4",
      "section": "workflow",
      "path": "/408-review/assets/content/cn-5-4.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-MAIL-03",
    "topic": "cn-5-4",
    "kind": "term",
    "taskType": "概念",
    "title": "邮件首部与信封",
    "question": "To、Subject、Cc、From、Date、Reply-To 的作用是什么？SMTP 何时发送它们？",
    "answer": "依次为收件人、主题、抄送、作者、时间、回复地址。消息首部在 DATA 后发送，MAIL FROM 和 RCPT TO 在 DATA 前组成信封。",
    "goal": "能够解释邮件首部与信封及其适用条件。",
    "checkpoints": [
      "依次为收件人、主题、抄送、作者、时间、回复地址。消息首部在 DATA 后发送，MAIL FROM 和 RCPT TO 在 DATA 前组成信封。"
    ],
    "source": {
      "topic": "cn-5-4",
      "section": "format",
      "path": "/408-review/assets/content/cn-5-4.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "F-CN5-MAIL-04",
    "topic": "cn-5-4",
    "kind": "flow",
    "taskType": "流程",
    "title": "SMTP 会话",
    "question": "从 TCP 建立到 QUIT，命令和响应怎样对应？",
    "answer": [
      "建立 TCP；服务器发 220，EHLO 或 HELO 成功回 250。",
      "MAIL FROM 回 250。逐个 RCPT TO 可回 250 或 550。",
      "DATA 回 354，再发送邮件和结束行，成功回 250。",
      "QUIT 后回 221 并关闭。"
    ],
    "goal": "能够解释SMTP 会话及其适用条件。",
    "checkpoints": [
      "建立 TCP；服务器发 220，EHLO 或 HELO 成功回 250。",
      "MAIL FROM 回 250。逐个 RCPT TO 可回 250 或 550。",
      "DATA 回 354，再发送邮件和结束行，成功回 250。",
      "QUIT 后回 221 并关闭。"
    ],
    "source": {
      "topic": "cn-5-4",
      "section": "smtp",
      "path": "/408-review/assets/content/cn-5-4.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-MAIL-05",
    "topic": "cn-5-4",
    "kind": "term",
    "taskType": "概念",
    "title": "POP3 与 IMAP",
    "question": "POP3 怎样下载保留或删除？IMAP 提供哪些服务器侧能力？",
    "answer": "POP3 用 RETR 下载，下载并保留时不标记删除，DELE 标记后用 QUIT 提交。IMAP 支持文件夹、服务器侧搜索和选择性下载，并维护会话状态。",
    "goal": "能够解释POP3 与 IMAP及其适用条件。",
    "checkpoints": [
      "POP3 用 RETR 下载，下载并保留时不标记删除，DELE 标记后用 QUIT 提交。IMAP 支持文件夹、服务器侧搜索和选择性下载，并维护会话状态。"
    ],
    "source": {
      "topic": "cn-5-4",
      "section": "pop3",
      "path": "/408-review/assets/content/cn-5-4.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
  {
    "id": "T-CN5-MAIL-06",
    "topic": "cn-5-4",
    "kind": "term",
    "taskType": "概念",
    "title": "MIME",
    "question": "为什么需要 MIME？五个 MIME 字段分别是什么？",
    "answer": "MIME 规定媒体类型、分部与传送编码，使非 ASCII 内容和二进制附件可经传统邮件传输。字段为 MIME-Version、Content-Description、Content-ID、Content-Transfer-Encoding、Content-Type。",
    "goal": "能够解释MIME及其适用条件。",
    "checkpoints": [
      "MIME 规定媒体类型、分部与传送编码，使非 ASCII 内容和二进制附件可经传统邮件传输。字段为 MIME-Version、Content-Description、Content-ID、Content-Transfer-Encoding、Content-Type。"
    ],
    "source": {
      "topic": "cn-5-4",
      "section": "mime",
      "path": "/408-review/assets/content/cn-5-4.html",
      "version": "2026-12-02"
    },
    "aliases": [],
    "related": [],
    "prereq": []
  },
{
  "id": "T-CN-5-5-SUMMARY",
  "topic": "cn-5-5",
  "kind": "term",
  "taskType": "概念",
  "title": "万维网与 HTTP",
  "question": "为什么一次发出三个 GET，仍可能需要两轮响应？",
  "answer": "请求可流水发送；在题设慢开始模型中，HTML 确认后窗口仅 2 MSS，三幅各 1 MSS 的图片需分成 2＋1。",
  "goal": "为什么一次发出三个 GET，仍可能需要两轮响应？",
  "checkpoints": [
    "请求可流水发送；在题设慢开始模型中，HTML 确认后窗口仅 2 MSS，三幅各 1 MSS 的图片需分成 2＋1。"
  ],
  "source": {
    "topic": "cn-5-5",
    "section": "timing",
    "path": "/408-review/assets/content/cn-5-5.html",
    "version": "2026-12-02"
  },
  "aliases": [],
  "related": [],
  "prereq": []
},
{
  "id": "T-CN-6-1-SUMMARY",
  "topic": "cn-6-1",
  "kind": "term",
  "taskType": "概念",
  "title": "协议、服务端口与角色速查",
  "question": "TCP 21、IP 协议号 6、以太网类型 0x0800 分别在哪一层使用？",
  "answer": "TCP 21 对应 FTP 服务端控制端点。IPv4 协议号 6 分用到 TCP。以太网类型 0x0800 分用到 IPv4。",
  "goal": "TCP 21、IP 协议号 6、以太网类型 0x0800 分别在哪一层使用？",
  "checkpoints": [
    "TCP 21 对应 FTP 服务端控制端点。IPv4 协议号 6 分用到 TCP。以太网类型 0x0800 分用到 IPv4。"
  ],
  "source": {
    "topic": "cn-6-1",
    "section": "numbers",
    "path": "/408-review/assets/content/cn-6-1.html",
    "version": "2026-12-02"
  },
  "aliases": [],
  "related": [],
  "prereq": []
},
{
  "id": "T-CN-6-2-SUMMARY",
  "topic": "cn-6-2",
  "kind": "term",
  "taskType": "概念",
  "title": "从应用报文到物理信号",
  "question": "路由器转发一个 IPv4 包时要修改哪些字段？",
  "answer": "普通路由转发时 TTL 减一并更新 IPv4 首部校验和，按出接口重建链路封装与 FCS。",
  "goal": "路由器转发一个 IPv4 包时要修改哪些字段？",
  "checkpoints": [
    "普通路由转发时 TTL 减一并更新 IPv4 首部校验和，按出接口重建链路封装与 FCS。"
  ],
  "source": {
    "topic": "cn-6-2",
    "section": "hop",
    "path": "/408-review/assets/content/cn-6-2.html",
    "version": "2026-12-02"
  },
  "aliases": [],
  "related": [],
  "prereq": []
},
{
  "id": "T-CN-6-3-SUMMARY",
  "topic": "cn-6-3",
  "kind": "term",
  "taskType": "概念",
  "title": "计算机网络逐节复查清单",
  "question": "复习时怎样区别协议、接口与服务？",
  "answer": "协议约束对等实体，接口位于相邻层之间，服务由下层提供给上层。",
  "goal": "复习时怎样区别协议、接口与服务？",
  "checkpoints": [
    "协议约束对等实体，接口位于相邻层之间，服务由下层提供给上层。"
  ],
  "source": {
    "topic": "cn-6-3",
    "section": "gaps",
    "path": "/408-review/assets/content/cn-6-3.html",
    "version": "2026-12-02"
  },
  "aliases": [],
  "related": [],
  "prereq": []
}
];
