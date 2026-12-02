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
  },
{
  "id": "q-2012-cn-mail-09",
  "year": 2012,
  "label": "真题",
  "subject": "cn",
  "chapter": "cn-5",
  "topics": [
    "cn-5-4"
  ],
  "type": "选择",
  "stem": "<p>09. 【2012 统考真题】若用户 1 与用户 2 之间发送和接收电子邮件的过程如下图所示，则图中①、②、③阶段分别使用的应用层协议可以是（ ）。</p><img src=\"/408-review/assets/img/cn5-exam-mail-path.svg\" alt=\"用户1 经①到用户1的邮件服务器，经②到用户2的邮件服务器，经③到用户2\">",
  "options": [
    "SMTP、SMTP、SMTP",
    "POP3、SMTP、POP3",
    "POP3、SMTP、SMTP",
    "SMTP、SMTP、POP3"
  ],
  "answer": "D",
  "analysis": "<p>①用户代理提交，②邮件服务器投递，都可用 SMTP。③用户代理用 POP3 拉取邮件，图中箭头表示邮件流向。</p>",
  "tags": [
    "电子邮件"
  ]
},
{
  "id": "q-2013-cn-mail-10",
  "year": 2013,
  "label": "真题",
  "subject": "cn",
  "chapter": "cn-5",
  "topics": [
    "cn-5-4"
  ],
  "type": "选择",
  "stem": "<p>10. 【2013 统考真题】下列关于 SMTP 的叙述中，正确的是（ ）。</p><p>Ⅰ. 只支持传输 7 比特 ASCII 码内容<br>Ⅱ. 支持在邮件服务器之间发送邮件<br>Ⅲ. 支持从用户代理向邮件服务器发送邮件<br>Ⅳ. 支持从邮件服务器向用户代理发送邮件</p>",
  "options": [
    "仅Ⅰ、Ⅱ和Ⅲ",
    "仅Ⅰ、Ⅱ和Ⅳ",
    "仅Ⅰ、Ⅲ和Ⅳ",
    "仅Ⅱ、Ⅲ和Ⅳ"
  ],
  "answer": "A",
  "analysis": "<p>按基本 SMTP 作答。Ⅰ描述编码限制，Ⅱ、Ⅲ都是推送。用户代理收信使用 POP3 或 IMAP，Ⅳ错误。</p>",
  "tags": [
    "电子邮件"
  ]
},
{
  "id": "q-2015-cn-mail-11",
  "year": 2015,
  "label": "真题",
  "subject": "cn",
  "chapter": "cn-5",
  "topics": [
    "cn-5-4"
  ],
  "type": "选择",
  "stem": "<p>11. 【2015 统考真题】通过 POP3 协议接收邮件时，使用的传输层服务类型是（ ）。</p>",
  "options": [
    "无连接不可靠的数据传输服务",
    "无连接可靠的数据传输服务",
    "有连接不可靠的数据传输服务",
    "有连接可靠的数据传输服务"
  ],
  "answer": "D",
  "analysis": "<p>POP3 建立 TCP 连接读取邮箱，使用面向连接的可靠字节流。</p>",
  "tags": [
    "电子邮件"
  ]
},
{
  "id": "q-2018-cn-mail-12",
  "year": 2018,
  "label": "真题",
  "subject": "cn",
  "chapter": "cn-5",
  "topics": [
    "cn-5-4"
  ],
  "type": "选择",
  "stem": "<p>12. 【2018 统考真题】无须转换即可由 SMTP 直接传输的内容是（ ）。</p>",
  "options": [
    "JPEG 图像",
    "MPEG 视频",
    "EXE 文件",
    "ASCII 文本"
  ],
  "answer": "D",
  "analysis": "<p>传统 SMTP 直接传送 7 位 ASCII 文本。前三项为二进制内容，可经 MIME 编码传送。</p>",
  "tags": [
    "电子邮件"
  ]
},
{
  "id": "q-2014-cn-www-16",
  "year": 2014,
  "label": "真题",
  "subject": "cn",
  "chapter": "cn-5",
  "topics": [
    "cn-5-5"
  ],
  "type": "选择",
  "stem": "<p>16. 【2014 统考真题】使用浏览器访问某大学的 Web 网站主页时，不可能使用到的协议是（ ）。</p>",
  "options": [
    "PPP",
    "ARP",
    "UDP",
    "SMTP"
  ],
  "answer": "D",
  "analysis": "<p>接入链路可用 PPP，以太网中可用 ARP 获取下一跳地址，DNS 查询可用 UDP。SMTP 用于发送邮件。</p>",
  "tags": [
    "万维网"
  ]
},
{
  "id": "q-2015-cn-www-17",
  "year": 2015,
  "label": "真题",
  "subject": "cn",
  "chapter": "cn-5",
  "topics": [
    "cn-5-5"
  ],
  "type": "选择",
  "stem": "<p>17. 【2015 统考真题】某浏览器发出的 HTTP 请求报文如下：</p><pre>GET /index.html HTTP/1.1\nHost: www.test.edu.cn\nConnection: Close\nCookie: 123456</pre><p>下列叙述中，错误的是（ ）。</p>",
  "options": [
    "该浏览器请求浏览 index.html",
    "index.html 存放在 www.test.edu.cn 上",
    "该浏览器请求使用持续连接",
    "该浏览器曾经浏览过 www.test.edu.cn"
  ],
  "answer": "C",
  "analysis": "<p>GET 和 Host 给出对象及主机。按题意 Cookie 表明已有该站记录。Connection: Close 明确要求本次响应后关闭连接。</p>",
  "tags": [
    "万维网"
  ]
},
{
  "id": "q-2022-cn-www-18",
  "year": 2022,
  "label": "真题",
  "subject": "cn",
  "chapter": "cn-5",
  "topics": [
    "cn-5-5"
  ],
  "type": "选择",
  "stem": "<p>18. 【2022 统考真题】假设主机 H 通过 HTTP/1.1 请求浏览某 Web 服务器 S 上的 Web 页 news408.html，news408.html 引用了同目录下的 1 幅图像，news408.html 文件大小为 1MSS（最大段长），图像文件大小为 3MSS，H 访问 S 的往返时间 RTT = 10 ms，忽略 HTTP 响应报文的首部开销和 TCP 段传输时延。若 H 已完成域名解析，则从 H 请求与 S 建立 TCP 连接时刻起，到接收到全部内容为止，所需的时间至少是（ ）。</p>",
  "options": [
    "30ms",
    "40ms",
    "50ms",
    "60ms"
  ],
  "answer": "B",
  "analysis": "<p>按本题初始窗口 1 MSS 的模型，10 ms 完成建连的第一往返，20 ms 收到 HTML，30 ms 收到图像前 2 MSS，40 ms 收到最后 1 MSS。</p>",
  "tags": [
    "万维网"
  ]
},
{
  "id": "q-2024-cn-www-19",
  "year": 2024,
  "label": "真题",
  "subject": "cn",
  "chapter": "cn-5",
  "topics": [
    "cn-5-5"
  ],
  "type": "选择",
  "stem": "<p>19. 【2024 统考真题】若浏览器不支持并行 TCP 连接，使用非持久的 HTTP/1.0 协议请求浏览 1 个 Web 页，该页中引用同一网站上的 7 个小图像文件，则从浏览器为传输 Web 页请求建立 TCP 连接开始，到接收完所有内容为止，所需要的往返时间 RTT 数至少是（ ）。</p>",
  "options": [
    "4",
    "9",
    "14",
    "16"
  ],
  "answer": "D",
  "analysis": "<p>基本 HTML 也占一个对象。8 个对象串行，每个对象需 1 RTT 建连加 1 RTT 请求并收到小对象，合计 16 RTT。</p>",
  "tags": [
    "万维网"
  ]
}
];
