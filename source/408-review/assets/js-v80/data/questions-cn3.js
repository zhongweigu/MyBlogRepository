export const CN3_QUESTIONS = [
  {
    "id": "q-2010-cn-store-forward",
    "year": 2010,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-1",
      "cn-1-5"
    ],
    "type": "选择",
    "tags": [
      "存储转发",
      "流水传输"
    ],
    "stem": "<p>在下图所示的采用“存储-转发”方式的分组交换网络中，所有链路的数据传输速率为 100 Mb/s，分组大小为 1000 B，其中分组头大小为 20 B。若主机 H1 向主机 H2 发送一个大小为 980000 B 的文件，则在不考虑分组拆装时间和传播延迟的情况下，从 H1 发送开始到 H2 接收完为止，需要的时间至少是（　）。</p><img class=\"article-img\" src=\"/408-review/assets/img/cn-2010-packet-path.svg\" alt=\"H1 接 R1，H2 接 R2，R1 与 R2 可直接相连或经 R3 相连。\">",
    "options": [
      "80 ms",
      "80.08 ms",
      "80.16 ms",
      "80.24 ms"
    ],
    "answer": "C",
    "analysis": "<p>每包载荷为 1000 − 20 = 980 B，文件恰好装入 1000 包。链路上实际发送 1000 B，每包耗时 8000 bit ÷ 100 Mb/s = 0.08 ms。取上方最短路径，共 3 段链路。首包耗时 3 × 0.08 ms，后续 999 包每隔 0.08 ms 到达，总计 1002 × 0.08 = 80.16 ms。</p>"
  },
  {
    "id": "q-2013-cn-store-forward",
    "year": 2013,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-1",
      "cn-1-5"
    ],
    "type": "选择",
    "tags": [
      "存储转发",
      "流水传输"
    ],
    "stem": "<p>主机甲通过一个路由器（存储转发方式）与主机乙互连，两段链路的数据传输速率均为 10 Mb/s。主机甲分别采用报文交换和分组大小为 10 kb 的分组交换向主机乙发送一个大小为 8 Mb（1 M = 10⁶）的报文。若忽略链路传播延迟、分组头开销和分组拆装时间，则两种交换方式完成该报文传输所需的总时间分别为（　）。</p>",
    "options": [
      "800 ms、1600 ms",
      "801 ms、1600 ms",
      "1600 ms、800 ms",
      "1600 ms、801 ms"
    ],
    "answer": "D",
    "analysis": "<p>报文交换时，路由器在 800 ms 时收齐整份报文，再用 800 ms 转发，总计 1600 ms。分组交换时，每组发送时间是 10 kb ÷ 10 Mb/s = 1 ms，共 800 组。首组在 2 ms 时到达，余下 799 组又用 799 ms，总计 801 ms。</p>"
  },
  {
    "id": "q-2023-cn-store-forward",
    "year": 2023,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-1",
      "cn-1-5"
    ],
    "type": "选择",
    "tags": [
      "存储转发",
      "流水传输"
    ],
    "stem": "<p>在分组交换网络中，主机 H1 和 H2 通过一个路由器互连（H1 → 路由器 → H2）。两段链路的带宽均为 100 Mb/s，时延带宽积（单向传播时延 × 带宽）均为 1000 b。若 H1 向 H2 发送一个大小为 1 MB 的文件，分组长度为 1000 B，则从 H1 开始发送到 H2 收到文件全部数据为止，所需的时间至少是（　）。（注：1 M = 10⁶。）</p>",
    "options": [
      "80.02 ms",
      "80.08 ms",
      "80.09 ms",
      "80.10 ms"
    ],
    "answer": "D",
    "analysis": "<p>按题给长度，文件共分 1000 组。发送一组耗时 1000 × 8 ÷ 10⁸ s = 0.08 ms；每段单向传播耗时 1000 ÷ 10⁸ s = 0.01 ms。两段链路的首组耗时 2 × (0.08 + 0.01) ms，后续 999 组各隔 0.08 ms 到达，共 80.10 ms。选项 B 漏掉两段传播时间，C 只计了一段。</p>"
  },
  {
    "id": "q-cn-ipv4-fragment-800",
    "year": 2018,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-2",
      "cn-3-3",
      "cn-3-5"
    ],
    "type": "综合",
    "tags": [
      "定长子网",
      "IPv4 分片",
      "MTU"
    ],
    "stem": "<p>如图，192.168.1.0/24 均分给销售部和技术部。销售部 MTU 为 1500 B，技术部 MTU 为 800 B，已分配地址和路由器接口见图。</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q2018-ipv4-comprehensive.png\" alt=\"销售部已用 .1～.20，F0 为 .126；技术部已用 .129～.208，F1 为 .254\" /></p><ol><li>求销售部广播地址、技术部子网地址及技术部还可接入的主机数（每台一个 IP）。</li><li>192.168.1.1 发往 192.168.1.208 的 IP 分组总长为 1500 B，首部长 20 B。F1 尽可能分成大片时，最大单片承载多少字节数据？至少几片？每片的片偏移字段值是多少？</li></ol>",
    "answer": "（1）192.168.1.127；192.168.1.128；45 台。（2）776 B；2 片；0 和 97。",
    "analysis": "<ol><li>均分后为 .0/25 和 .128/25。销售部广播是 .127，技术部网络地址为 .128。技术部可用 .129～.254，共 126 个，扣掉 .129～.208 的 80 台及 F1 的 .254，剩 .209～.253 共 45 个。</li><li>F1 的 MTU 才是分片上限。原数据长 1480 B，单片最多容纳 780 B 数据，非末片按 8 B 对齐至 776 B。第二片承载 704 B，两片总长分别为 796、724 B。片偏移从原数据区起点计算，分别为 0 和 776÷8=97。</li></ol>"
  },
  {
    "id": "q-2010-cn-flsm-29",
    "year": 2010,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3"
    ],
    "type": "选择",
    "tags": [
      "定长子网"
    ],
    "stem": "<p>将 192.168.5.0/24 按掩码 255.255.255.248 定长划分，最多有多少子网，每个子网最多可分配多少地址？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-95.png\" alt=\"2010 年统考真题 · 定长子网\" /></p>",
    "options": [
      "32，8",
      "32，6",
      "8，32",
      "8，30"
    ],
    "answer": "B",
    "analysis": "<p>/29 比 /24 多 5 位，得到 32 个子网。主机位剩 3 位，扣去网络地址和广播地址后有 6 个。</p>"
  },
  {
    "id": "q-2011-cn-broadcast-30",
    "year": 2011,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3"
    ],
    "type": "选择",
    "tags": [
      "定向广播"
    ],
    "stem": "<p>子网 192.168.4.0/30 中，最多几台主机能接收发往 192.168.4.3 的 IP 分组？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-103.png\" alt=\"2011 年统考真题 · 定向广播\" /></p>",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answer": "C",
    "analysis": "<p>/30 块范围是 .0～.3，.3 是子网广播地址，最多由两个可用地址 .1、.2 对应的主机接收。</p>"
  },
  {
    "id": "q-2011-cn-aggregate-25",
    "year": 2011,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3",
      "cn-3-5"
    ],
    "type": "选择",
    "tags": [
      "路由聚合"
    ],
    "stem": "<p>根据题图，为 R1 增加一条路由以到达其余两个子网。选出目的网络、子网掩码、下一跳。</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-99.png\" alt=\"2011 年统考真题 · 路由聚合\" /></p>",
    "options": [
      "192.168.2.0，255.255.255.128，192.168.1.1",
      "192.168.2.0，255.255.255.0，192.168.1.1",
      "192.168.2.0，255.255.255.128，192.168.1.2",
      "192.168.2.0，255.255.255.0，192.168.1.2"
    ],
    "answer": "D",
    "analysis": "<p>两个 /25 为 .0～.127 和 .128～.255，恰好汇总为 192.168.2.0/24。两者均经 R2，下一跳应填 R2 在共享网段中的接口 192.168.1.2。</p>"
  },
  {
    "id": "q-2012-cn-broadcast-22",
    "year": 2012,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3"
    ],
    "type": "选择",
    "tags": [
      "子网广播"
    ],
    "stem": "<p>180.80.77.55 的掩码是 255.255.252.0，向所在子网广播时目的地址可以是什么？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-101.png\" alt=\"2012 年统考真题 · 子网广播\" /></p>",
    "options": [
      "180.80.76.0",
      "180.80.76.255",
      "180.80.77.255",
      "180.80.79.255"
    ],
    "answer": "D",
    "analysis": "<p>/22 在第三个八位组按 4 对齐，77 落在 76～79。主机位全置 1，得到 180.80.79.255。</p>"
  },
  {
    "id": "q-2016-cn-split-lan-gateway",
    "year": 2016,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3",
      "cn-3-5"
    ],
    "type": "选择",
    "tags": [
      "默认网关"
    ],
    "stem": "<p>按题图给四台主机配置 /25。H1、H2 的默认网关为 192.168.3.1，H3、H4 的为 192.168.3.254。哪种现象可能发生？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-105.png\" alt=\"2016 年统考真题 · 默认网关\" /></p>",
    "options": [
      "H1 不能与 H2 进行正常 IP 通信",
      "H2 与 H4 均不能访问 Internet",
      "H1 不能与 H3 进行正常 IP 通信",
      "H3 不能与 H4 进行正常 IP 通信"
    ],
    "answer": "C",
    "analysis": "<p>H1、H2 同属低半块，可直接通信。H3、H4 同属高半块，且 R2 的 .254 是高半块网关。H1 到 H3 需要经网关，但低半块的 .1 在图中未配置，故两者可能无法正常通信。</p>"
  },
  {
    "id": "q-2016-cn-nat-public-ip",
    "year": 2016,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3",
      "cn-3-4"
    ],
    "type": "选择",
    "tags": [
      "NAT",
      "点到点 /30"
    ],
    "stem": "<p>沿用共用拓扑，路由器之间点到点链路采用 201.1.3.x/30。H3 访问 Web 服务器 S，经 R2 转发后 IP 分组的源、目的地址是什么？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-107.png\" alt=\"2016 年统考真题 · NAT\" /></p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q2016-nat-topology-original.png\" alt=\"2016 年两题共用的 R1、R2、R3 及 H1～H4 拓扑\" /></p>",
    "options": [
      "192.168.3.251，130.18.10.1",
      "192.168.3.251，201.1.3.9",
      "201.1.3.8，130.18.10.1",
      "201.1.3.10，130.18.10.1"
    ],
    "answer": "D",
    "analysis": "<p>R1 的 .9/30 位于 .8～.11，另外一个可分配地址 .10 属于 R2。R2 出站 NAT 将源地址换为 .10，Web 服务器的目的地址 130.18.10.1 保持。</p>"
  },
  {
    "id": "q-2017-cn-flsm-23",
    "year": 2017,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3"
    ],
    "type": "选择",
    "tags": [
      "定长子网"
    ],
    "stem": "<p>把 21.3.0.0/16 等分为 128 个子网，每个子网最多可分配多少个 IP 地址？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-109.png\" alt=\"2017 年统考真题 · 定长子网\" /></p>",
    "options": [
      "254",
      "256",
      "510",
      "512"
    ],
    "answer": "C",
    "analysis": "<p>128=2⁷，借 7 位后为 /23，余 9 位作主机号。可分配数为 2⁹−2=510。</p>"
  },
  {
    "id": "q-2019-cn-five-subnets",
    "year": 2019,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3"
    ],
    "type": "选择",
    "tags": [
      "完整划分"
    ],
    "stem": "<p>将 101.200.16.0/20 完整划分成 5 个子网，可能的最小子网的可分配地址数是多少？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-111.png\" alt=\"2019 年统考真题 · 完整划分\" /></p>",
    "options": [
      "126",
      "254",
      "510",
      "1022"
    ],
    "answer": "B",
    "analysis": "<p>初始 1 块，每次二分多出 1 个叶子。要有 5 个子网共需 4 次二分。要让最小块尽可能小，沿同一分支连切 4 层，其余各层的另一半保留作叶子，最深为 /24，主机容量 254。</p>"
  },
  {
    "id": "q-2021-cn-three-subnets",
    "year": 2021,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3"
    ],
    "type": "选择",
    "tags": [
      "完整划分"
    ],
    "stem": "<p>将一个 IP 网络完整划分为 3 个子网。已知其中一个是 192.168.9.128/26，哪个选项不可能是另外两个子网之一？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-113.png\" alt=\"2021 年统考真题 · 完整划分\" /></p>",
    "options": [
      "192.168.9.0/25",
      "192.168.9.0/26",
      "192.168.9.192/26",
      "192.168.9.192/27"
    ],
    "answer": "B",
    "analysis": "<p>若同时选 .0/26 与 .128/26，最小共同父块是 .0/24，剩下 .64/26 与 .192/26 两段，无法只用一个子网补齐。A、C 可同处 .0/24 的三块划分；D 可用 .128/25 作父块，第三块为 .224/27。</p>"
  },
  {
    "id": "q-2021-cn-fragment-mf",
    "year": 2021,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-2"
    ],
    "type": "选择",
    "tags": [
      "IPv4 分片"
    ],
    "stem": "<p>1580 B 的 IPv4 报文首部为 20 B，出链路 MTU 为 800 B。尽可能分成大片，第 2 片的总长度和 MF 分别是多少？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-115.png\" alt=\"2021 年统考真题 · IPv4 分片\" /></p>",
    "options": [
      "796，0",
      "796，1",
      "800，0",
      "800，1"
    ],
    "answer": "B",
    "analysis": "<p>数据共 1560 B，每个非末片最多装 776 B。数据分为 776、776、8 B。第 2 片长 776+20=796 B，后面还有第 3 片，因此 MF=1。</p>"
  },
  {
    "id": "q-2022-cn-host-mask-gateway",
    "year": 2022,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3",
      "cn-3-5"
    ],
    "type": "选择",
    "tags": [
      "默认网关"
    ],
    "stem": "<p>根据题图判断主机 H 的子网掩码与默认网关。</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-117.png\" alt=\"2022 年统考真题 · 默认网关\" /></p>",
    "options": [
      "255.255.255.192，192.168.1.1",
      "255.255.255.192，192.168.1.62",
      "255.255.255.224，192.168.1.1",
      "255.255.255.224，192.168.1.62"
    ],
    "answer": "D",
    "analysis": "<p>与 H 处在同一 LAN 的是路由器 .62/27 接口，H 的 .60 落在同一个 .32/27 网段。/27 对应 255.255.255.224，默认网关为 .62。</p>"
  },
  {
    "id": "q-2023-cn-nat-30-source",
    "year": 2023,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-3",
      "cn-3-4"
    ],
    "type": "选择",
    "tags": [
      "NAT",
      "点到点 /30"
    ],
    "stem": "<p>如题图，H 向 Internet 发出 IP 分组，经执行 NAT 的 R2 转发后，源 IP 地址是什么？</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q-network-119.png\" alt=\"2023 年统考真题 · NAT\" /></p>",
    "options": [
      "195.123.0.33",
      "195.123.0.35",
      "192.168.0.1",
      "192.168.0.3"
    ],
    "answer": "A",
    "analysis": "<p>R1 的 .34/30 位于 .32～.35，排除网络和广播地址后，R2 外侧用唯一剩余的 .33。出站 NAT 将源地址改为 .33。</p>"
  },
  {
    "id": "q-2015-cn-dhcp-gateway",
    "year": 2015,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-4",
      "cn-3-3",
      "cn-3-5"
    ],
    "type": "综合",
    "tags": [
      "DHCP",
      "ARP",
      "默认网关"
    ],
    "stem": "<p>如图，路由器内网接口、DHCP 服务器、WWW 服务器和主机 1 静态配置 IP 地址。主机 2 至主机 N 经 DHCP 动态获取配置。</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q2015-ipv4-comprehensive.png\" alt=\"WWW .3、DHCP .2、主机 1 .4、路由器 .1，均位于 111.123.15.0/24\" /></p><ol><li>DHCP 可分配的最大 IP 地址范围是什么？主机 2 的 DHCP Discover 所在 IP 分组的源、目的地址分别是什么？</li><li>主机 2 的 ARP 表为空时访问 Internet，第一个以太网帧及随后封装外网 IP 分组的帧，目的 MAC 分别是什么？</li><li>主机 1 配置掩码 255.255.255.0、默认网关 111.123.15.2 时，能否访问 WWW 服务器和 Internet？说明理由。</li></ol>",
    "answer": "（1）111.123.15.5～111.123.15.254；0.0.0.0，255.255.255.255。（2）FF-FF-FF-FF-FF-FF；00-A1-A1-A1-A1-A1。（3）可访问 WWW 服务器，不能访问 Internet。",
    "analysis": "<ol><li>/24 保留末尾 .0 和 .255，静态设备已经占用 .1～.4，因此地址池最多为 .5～.254。客户尚未配置 IP，Discover 使用源 0.0.0.0 与目的 255.255.255.255。</li><li>外网目的走默认网关 111.123.15.1。缓存为空先广播 ARP 请求，帧目的为全 F；解析后，封装外网 IP 分组的帧发给路由器内网接口 00-A1-A1-A1-A1-A1。</li><li>111.123.15.4 与 WWW 的 111.123.15.3 同属 /24，可直接 ARP 并交付。异网流量要走默认网关，误填的 .2 是 DHCP 服务器，并非题图中提供 Internet 转发的路由器。</li></ol>"
  },
  {
    "id": "q-2022-cn-dhcp-wlan-collision",
    "year": 2022,
    "label": "真题",
    "subject": "cn",
    "chapter": "cn-3",
    "topics": [
      "cn-3-4",
      "cn-2-4",
      "cn-2-5"
    ],
    "type": "综合",
    "tags": [
      "冲突域",
      "最短帧长",
      "DHCP",
      "802.11"
    ],
    "stem": "<p>如图，R 为路由器，S 为以太网交换机，AP 为 802.11 接入点。H1、H2 同一广播域但不同冲突域；H2、H3 同一冲突域。H4、H5 已通过 DHCP 获取配置。可选设备为路由器、100BaseT 交换机或 100BaseT 集线器。</p><p><img class=\"article-img\" src=\"/408-review/assets/img/cn-q2022-ipv4-comprehensive.png\" alt=\"R、S、AP、DHCP 服务器及 H1 至 H5；H4、H5 在 AP 无线侧\" /></p><ol><li>设备 1 和设备 2 分别选哪种设备？</li><li>传播速率为 2×10⁸ m/s，最小帧长 64 B，信号经过设备 2 额外延迟 1.51 μs。H2、H3 最远相距多少？</li><li>H4 获取地址时先发 DHCP 报文 M。M 是哪种报文？R 的 E0 能否收到封装 M 的以太网帧？S 向 DHCP 服务器转发时目的 MAC 是什么？</li><li>H4 发 IP 分组 P 给 H5，H5 收到的 802.11 帧中地址 1、2、3 分别是什么？</li></ol>",
    "answer": "（1）交换机、集线器。（2）361 m。（3）Discover；能；FF-FF-FF-FF-FF-FF。（4）00-11-11-11-11-E1、00-11-11-11-11-C1、00-11-11-11-11-D1。",
    "analysis": "<ol><li>交换机分隔冲突域且在同一 VLAN 内转发广播，使 H1、H2 保持同一广播域。设备 2 用集线器，使 H2、H3 处于同一冲突域。</li><li>100 Mb/s 发送 64 B 需 5.12 μs。最坏情况下往返时延不得超过此值，每个方向均经过一次 Hub。设距离为 d，则 2(d÷(2×10⁸)+1.51 μs)≤5.12 μs，解得 d≤361 m。</li><li>M 是 DHCP Discover。AP 将它转发到有线侧时仍用广播目的 MAC，S 向同一广播域内的其他端口泛洪，因此 E0 和 DHCP 服务器都可收到。E0 能收到并不表示路由器会把广播转发到其他网段。</li><li>H5 收到的是 AP 发往无线终端的下行帧，From DS=1、To DS=0。地址 1 为接收者 H5（E1），地址 2 为无线发送者 AP（C1），地址 3 为原始发送者 H4（D1）。</li></ol>"
  }
];
