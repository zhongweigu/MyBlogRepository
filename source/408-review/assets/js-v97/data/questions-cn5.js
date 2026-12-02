export const CN5_QUESTIONS = [
  {
    "id": "q-2010-cn-dns-recursive-count",
    "year": 2010,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-5",
    "topics": [
      "cn-5-2"
    ],
    "type": "选择",
    "stem": "<p>若本地域名服务器无缓存，则在采用递归方法解析另一网络某主机域名时，用户主机和本地域名服务器发送的域名请求条数分别为（ ）。</p>",
    "options": [
      "1 条，1 条",
      "1 条，多条",
      "多条，1 条",
      "多条，多条"
    ],
    "answer": "A",
    "analysis": "<p>按题设采用全递归。用户主机把任务交给本地域名服务器，只发 1 条；本地域名服务器再交给下一站，也只发 1 条。下一站代查所发的新请求属于下一站。如果题目改成本地服务器对外迭代，本地才会连续向多个服务器发请求。</p>",
    "tags": [
      "DNS",
      "递归查询"
    ]
  },
  {
    "id": "q-2016-cn-dns-iterative-count",
    "year": 2016,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-5",
    "topics": [
      "cn-5-2"
    ],
    "type": "选择",
    "stem": "<p>假设所有域名服务器均采用迭代查询方式进行域名解析。当主机访问规范域名为 www.abc.xyz.com 的网站时，本地域名服务器在完成该域名解析的过程中，可能发出 DNS 查询的最少和最多次数分别是（ ）。</p>",
    "options": [
      "0，3",
      "1，3",
      "0，4",
      "1，4"
    ],
    "answer": "C",
    "analysis": "<p>最少 0 次。本地域名服务器命中最终地址缓存时可直接回答。最多 4 次。按题给规范域名，假定每个可能的边界都独立委派、无缓存且引荐提供下一级所需地址，本地依次问根、com、xyz.com 及 abc.xyz.com 的权威服务器。www 是要查的名称标签，题目计数模型中它的地址由最后的权威服务器返回。主机向本地发出的请求不计在本地发出的请求内。</p><p>题干按提供的截图录入。<a href=\"https://runningearth.github.io/408%E4%B8%93%E4%B8%9A%E8%AF%BE%E8%AF%95%E5%8D%B7%E5%92%8C%E5%A4%A7%E7%BA%B2/2016%E8%AE%A1%E7%AE%97%E6%9C%BA%E8%80%83%E7%A0%94408%E7%9C%9F%E9%A2%98.pdf#page=7\">2016 年原卷第 40 题</a>沿用整组题的拓扑，用 H4 与 201.1.1.1 指代相应角色。</p>",
    "tags": [
      "DNS",
      "缓存",
      "迭代查询"
    ]
  },
  {
    "id": "q-2018-cn-app-connectionless",
    "year": 2018,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-5",
    "topics": [
      "cn-5-2",
      "cn-5-1",
      "cn-4-4"
    ],
    "type": "选择",
    "stem": "<p>下列 TCP/IP 应用层协议中，可以使用传输层无连接服务的是（ ）。</p>",
    "options": [
      "FTP",
      "DNS",
      "SMTP",
      "HTTP"
    ],
    "answer": "B",
    "analysis": "<p>按本题的传统协议口径，DNS 的普通查询可以通过 UDP 使用无连接服务。FTP、SMTP 和题目所指的传统 HTTP 使用 TCP。DNS 同时也支持 TCP。</p>",
    "tags": [
      "DNS",
      "UDP",
      "应用层协议"
    ]
  },
  {
    "id": "q-2020-cn-dns-http-rtt",
    "year": 2020,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-5",
    "topics": [
      "cn-5-2"
    ],
    "type": "选择",
    "stem": "<p>假设下图所示网络中的本地域名服务器只提供递归查询服务，其他域名服务器均只提供迭代查询服务；局域网内主机访问 Internet 上各服务器的往返时间（RTT）均为 10ms，忽略其他各种时延。若主机 H 通过超链接 <span style=\"overflow-wrap:anywhere\">http://www.abc.com/index.html</span> 请求浏览纯文本 Web 页 index.html，则从单击超链接开始到浏览器接收到 index.html 页面为止，所需的最短时间与最长时间分别是（ ）。</p><figure style=\"margin:12px 0\"><img style=\"display:block;width:100%;max-width:540px;margin:auto\" src=\"/408-review/assets/img/cn-q2020-dns-topology.svg\" alt=\"局域网中有主机 H、本地域名服务器和路由器。Internet 上有根域名服务器、com 顶级域名服务器、abc.com 域名服务器及 www.abc.com Web 服务器。\"></figure>",
    "options": [
      "10ms，40ms",
      "10ms，50ms",
      "20ms，40ms",
      "20ms，50ms"
    ],
    "answer": "D",
    "analysis": "<p>按题意忽略局域网内 H 与本地 DNS 之间的时延，且按常规新建 TCP 连接访问该纯文本页。最短时地址已缓存，无对外 DNS 时延，TCP 握手和 HTTP 请求至响应各 1 RTT，共 20ms。最长时无缓存，本地 DNS 依次向根、com、abc.com 权威服务器迭代查询，共 3 RTT；再加上述 2 RTT，共 50ms。本地「提供递归」描述其对 H 的服务，它仍可对外发起迭代查询。</p>",
    "tags": [
      "DNS",
      "HTTP",
      "RTT"
    ]
  },
  {
    "id": "q-2009-cn-ftp-command-connection",
    "year": 2009,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-5",
    "topics": [
      "cn-5-3"
    ],
    "type": "选择",
    "stem": "<p>FTP 客户和服务器间传递 FTP 命令时，使用的连接是（ ）。</p>",
    "options": [
      "建立在 TCP 之上的控制连接",
      "建立在 TCP 之上的数据连接",
      "建立在 UDP 之上的控制连接",
      "建立在 UDP 之上的数据连接"
    ],
    "answer": "A",
    "analysis": "<p>FTP 命令和应答走控制连接。客户端主动连接服务器 TCP 21。文件内容另外用 TCP 数据连接传输。</p>",
    "tags": [
      "FTP",
      "控制连接",
      "数据连接"
    ]
  },
  {
    "id": "q-2017-cn-ftp-port-modes",
    "year": 2017,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-5",
    "topics": [
      "cn-5-3"
    ],
    "type": "选择",
    "stem": "<p>下列关于 FTP 的叙述中，错误的是（ ）。</p>",
    "options": [
      "数据连接在每次数据传输完毕后就关闭",
      "控制连接在整个会话期间保持打开状态",
      "服务器与客户端的 TCP 20 端口建立数据连接",
      "客户端与服务器的 TCP 21 端口建立控制连接"
    ],
    "answer": "C",
    "analysis": "<p>20 是主动 FTP 中服务器默认使用的数据源端口。客户端的监听端口由 PORT 告知；被动模式则由客户端连接服务器公布的数据监听端口。A 按常用流模式理解，控制连接可供同一会话中的多次传输使用。</p>",
    "tags": [
      "FTP",
      "控制连接",
      "数据连接"
    ]
  }
];
