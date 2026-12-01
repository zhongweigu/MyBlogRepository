// 基于现有正文的独立复习任务，题目数据为教学示例。
export const PRACTICE_CARDS = [
  {
    "id": "A-DS-1-2",
    "kind": "term",
    "taskType": "计算",
    "title": "递归树逐层计数",
    "topic": "ds-1-2",
    "question": "若每次把规模 n 的问题平分成两个子问题，本次另做 n 单位工作，规模为 1 时停止，怎样求总时间？设 n 是 2 的幂。",
    "answer": "第 i 层有 2ⁱ 个规模 n/2ⁱ 的子问题，非叶层工作量合计 n。共有 log₂n 个非叶层，叶层再做 Θ(n) 工作，总时间为 Θ(n log n)。",
    "goal": "能区分调用次数与各次调用的工作量。",
    "checkpoints": [
      "先求每个非叶层的总代价",
      "层数为 log₂n",
      "单独计入叶层"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "ds-1-2",
      "path": "/408-review/assets/content/ds-1-2.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-DS-1-1",
    "kind": "term",
    "taskType": "计算",
    "title": "嵌套循环计数",
    "topic": "ds-1-1",
    "question": "对 i=1,…,n，内层 j 从 1 到 i，每次执行一次基本操作。写出精确次数和紧确阶。",
    "answer": "第 i 轮执行 i 次；总次数为 1+2+…+n=n(n+1)/2；最高次为 n²，因此为 Θ(n²)。",
    "goal": "独立完成「嵌套循环计数」并说明依据。",
    "checkpoints": [
      "内层次数随 i 变化",
      "累加得到 n(n+1)/2",
      "紧确阶为 Θ(n²)"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "ds-1-1",
      "path": "/408-review/assets/content/ds-1-1.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-DS-2-2",
    "kind": "term",
    "taskType": "计算",
    "title": "循环队列回绕",
    "topic": "ds-2-2",
    "question": "长度为 8 的循环队列，front 指向队头，rear 指向下一个入队位置，牺牲一个空位。若 front=6、rear=2，问当前元素数和出队一次后 front 的值。",
    "answer": "元素数是 (2−6+8) mod 8=4；队头元素出队后 front=(6+1) mod 8=7，rear 仍为 2。",
    "goal": "独立完成「循环队列回绕」并说明依据。",
    "checkpoints": [
      "判定指针口径",
      "取模得到 4",
      "只更新 front"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "ds-2-2",
      "path": "/408-review/assets/content/ds-2-2.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-DS-3-1",
    "kind": "term",
    "taskType": "推演",
    "title": "由先序和中序恢复二叉树",
    "topic": "ds-3-1",
    "question": "结点互异。先序 A B D C，中序 D B A C。确定根、左右孩子和后序序列。",
    "answer": "A 是根；中序按 A 分成 D B 与 C；B 为 A 的左孩子，D 为 B 的左孩子，C 为 A 的右孩子。后序 D B C A。",
    "goal": "独立完成「由先序和中序恢复二叉树」并说明依据。",
    "checkpoints": [
      "先序首项确定根",
      "用中序切分子树",
      "后序 D B C A"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "ds-3-1",
      "path": "/408-review/assets/content/ds-3-1.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-DS-4-2",
    "kind": "term",
    "taskType": "推演",
    "title": "用队列手推 BFS",
    "topic": "ds-4-2",
    "question": "无向图邻接关系为 A-B、A-C、B-D、C-D，从 A 开始并按字母顺序访问邻接点。写访问顺序与每轮处理后的队列。",
    "answer": "A 入队并标记；处理 A 后队列 [B,C]；处理 B 后 [C,D]；处理 C 时 D 已发现，队列 [D]；处理 D 后队列为空。访问顺序 A B C D。",
    "goal": "独立完成「用队列手推 BFS」并说明依据。",
    "checkpoints": [
      "发现时标记并入队",
      "D 只入队一次",
      "队列变化和访问次序可核对"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "ds-4-2",
      "path": "/408-review/assets/content/ds-4-2.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-DS-5-2",
    "kind": "term",
    "taskType": "推演",
    "title": "AVL 插入后的双旋",
    "topic": "ds-5-2",
    "question": "依次向空 AVL 树插入 30、10、20。指出失衡结点、旋转类型及调整后结构。",
    "answer": "30 的左子树过高，新结点落在其左孩子 10 的右侧，是 LR。先以 10 为根左旋，再以 30 为根右旋。20 成为根，10 和 30 分别是左右孩子。",
    "goal": "独立完成「AVL 插入后的双旋」并说明依据。",
    "checkpoints": [
      "失衡结点为 30",
      "先左旋 10 再右旋 30",
      "根为 20"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "ds-5-2",
      "path": "/408-review/assets/content/ds-5-2.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-DS-6-3",
    "kind": "term",
    "taskType": "计算",
    "title": "外部归并趟数",
    "topic": "ds-6-3",
    "question": "已有 10 个初始归并段，每趟至多 3 路，每个段在同一趟至多参与一次归并。至少要几趟才能得到一个段？",
    "answer": "把各趟剩余段数尽量降到最小，依次为 ⌈10/3⌉=4、⌈4/3⌉=2、⌈2/3⌉=1，至少 3 趟。",
    "goal": "独立完成「外部归并趟数」并说明依据。",
    "checkpoints": [
      "每趟对段数向上取整",
      "段数 10→4→2→1",
      "共 3 趟"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "ds-6-3",
      "path": "/408-review/assets/content/ds-6-3.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-COA-1-2",
    "kind": "term",
    "taskType": "计算",
    "title": "CPU 时间的三个因子",
    "topic": "coa-1-2",
    "question": "一段程序执行 1.2×10⁹ 条指令，平均 CPI=1.5，主频 3 GHz。求 CPU 时间，列出单位换算。",
    "answer": "周期数=1.2×10⁹×1.5=1.8×10⁹；主频 3 GHz=3×10⁹ 周期/秒，时间为 0.6 秒。",
    "goal": "独立完成「CPU 时间的三个因子」并说明依据。",
    "checkpoints": [
      "先算周期数",
      "主频换成周期/秒",
      "得 0.6 秒"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "coa-1-2",
      "path": "/408-review/assets/content/coa-1-2.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-COA-2-1",
    "kind": "term",
    "taskType": "推演",
    "title": "用补码判断加法溢出",
    "topic": "coa-2-1",
    "question": "两个 8 位有符号补码 01111111 和 00000001 相加。写出保留的 8 位结果，判断溢出。",
    "answer": "位串结果为 10000000。两个操作数都为正，保留结果的符号位却为 1；真值 128 超过 8 位补码的上界 127，因此溢出。",
    "goal": "独立完成「用补码判断加法溢出」并说明依据。",
    "checkpoints": [
      "保留 8 位结果",
      "按有符号补码判断",
      "检查真值范围"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "coa-2-1",
      "path": "/408-review/assets/content/coa-2-1.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-COA-3-3",
    "kind": "term",
    "taskType": "计算",
    "title": "组相联 Cache 地址划分",
    "topic": "coa-3-3",
    "question": "32 位字节地址，数据容量 4 KiB、块大小 64 B、4 路组相联。求偏移、组索引和标记位数。",
    "answer": "4 KiB ÷ 64 B=64 个 Cache 行，每组 4 行，因此 16 组。低 6 位为块内偏移，接着 4 位为组索引，剩余高 22 位为标记。",
    "goal": "独立完成「组相联 Cache 地址划分」并说明依据。",
    "checkpoints": [
      "先求行数和组数",
      "低 6 位偏移、4 位索引、高 22 位标记",
      "三段位数合计 32"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "coa-3-3",
      "path": "/408-review/assets/content/coa-3-3.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-COA-4-3",
    "kind": "term",
    "taskType": "计算",
    "title": "理想流水线的总周期数",
    "topic": "coa-4-3",
    "question": "五段等长流水线，无停顿，连续执行 8 条指令。第一条完成和最后一条完成分别需要多少周期？",
    "answer": "第一条经过五段在第 5 周期结束时完成。此后每周期完成一条，最后一条在第 5+7=12 周期结束时完成。",
    "goal": "独立完成「理想流水线的总周期数」并说明依据。",
    "checkpoints": [
      "首条需 5 周期",
      "后续增加 7 个周期",
      "总计 12"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "coa-4-3",
      "path": "/408-review/assets/content/coa-4-3.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-COA-5-1",
    "kind": "term",
    "taskType": "计算",
    "title": "区分总线周期与数据拍",
    "topic": "coa-5-1",
    "question": "数据总线 64 位，每个 100 MHz 时钟周期传一次有效数据，连续传输且无额外开销。峰值带宽是多少？",
    "answer": "64 位=8 字节，每秒有 10⁸ 次数据传输，峰值为 8×10⁸ B/s，即 800 MB/s（十进制）。",
    "goal": "独立完成「区分总线周期与数据拍」并说明依据。",
    "checkpoints": [
      "换算 8 B/次",
      "明确每时钟一次",
      "结果用十进制 MB/s"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "coa-5-1",
      "path": "/408-review/assets/content/coa-5-1.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-COA-6-2",
    "kind": "term",
    "taskType": "推演",
    "title": "按阶段追踪 DMA",
    "topic": "coa-6-2",
    "question": "设 CPU 用 DMA 从外设读一块数据到主存。分别指出块传送前、传送中、传送后谁做什么。",
    "answer": "CPU 预先设置主存地址、长度和方向；DMA 控制器在传送阶段获得总线使用权并搬运数据；传完后由 DMA 通知 CPU，CPU 完成后续处理。",
    "goal": "独立完成「按阶段追踪 DMA」并说明依据。",
    "checkpoints": [
      "设置由 CPU 完成",
      "块数据由 DMA 搬运",
      "结束通知与数据搬运分开"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "coa-6-2",
      "path": "/408-review/assets/content/coa-6-2.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-OS-1-3",
    "kind": "term",
    "taskType": "推演",
    "title": "追踪一次系统调用",
    "topic": "os-1-3",
    "question": "以用户程序调用 read 为例，说出进入内核的触发点、内核所做的工作，以及返回用户态的时机。",
    "answer": "用户态包装函数准备参数并执行系统调用指令；硬件按约定保存返回现场、进入内核，内核分派 read 服务；系统调用完成后经返回路径恢复用户现场与模式。",
    "goal": "独立完成「追踪一次系统调用」并说明依据。",
    "checkpoints": [
      "普通函数调用仍在用户态",
      "系统调用指令触发进入内核",
      "完成后恢复现场和模式"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "os-1-3",
      "path": "/408-review/assets/content/os-1-3.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-OS-2-4",
    "kind": "term",
    "taskType": "推演",
    "title": "手推非抢占短作业优先",
    "topic": "os-2-4",
    "question": "三个进程 A、B、C 在时刻 0、1、2 到达，CPU 运行时间为 4、3、1。非抢占 SJF 下写出时间线及 C 的等待时间。",
    "answer": "0 时只有 A，运行区间 0–4；4 时 B、C 都就绪，先 C（4–5），再 B（5–8）。C 等待 4−2=2。",
    "goal": "独立完成「手推非抢占短作业优先」并说明依据。",
    "checkpoints": [
      "A 开始后不被抢占",
      "时刻 4 从就绪队列选 C",
      "C 等待 2"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "os-2-4",
      "path": "/408-review/assets/content/os-2-4.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-OS-3-2",
    "kind": "term",
    "taskType": "推演",
    "title": "用满缓冲检验 P 操作顺序",
    "topic": "os-3-2",
    "question": "只有一个缓冲槽且已满。生产者若先 P(mutex) 再 P(empty)，随后消费者要取数据，会发生什么？",
    "answer": "生产者占有 mutex 后因 empty=0 阻塞。消费者要进临界区取数据，需要该 mutex，无法释放槽；两个进程无法推进。生产者应该先取得空槽，再获取互斥权。",
    "goal": "独立完成「用满缓冲检验 P 操作顺序」并说明依据。",
    "checkpoints": [
      "说明生产者持锁等待",
      "说明消费者受阻无法释放槽",
      "给出先 P(empty) 的次序"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "os-3-2",
      "path": "/408-review/assets/content/os-3-2.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-OS-4-2",
    "kind": "term",
    "taskType": "推演",
    "title": "从虚拟地址区分三种未命中",
    "topic": "os-4-2",
    "question": "按正文的物理地址查 Cache 模型，访问一页：TLB 未命中、页表显示该页已在内存，转换后 Cache 也未命中。哪些步骤发生？",
    "answer": "查页表得到页框号，页内偏移原样拼接成物理地址；因为页已在内存，不需要按缺页路径调页；随后按物理地址查 Cache，未命中时从下一级存储取块。",
    "goal": "独立完成「从虚拟地址区分三种未命中」并说明依据。",
    "checkpoints": [
      "TLB 未命中需要查页表",
      "页已在内存所以不缺页",
      "Cache 缺失按块处理"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "os-4-2",
      "path": "/408-review/assets/content/os-4-2.html",
      "version": "2026-11-30",
      "section": "pg-trans"
    }
  },
  {
    "id": "A-OS-5-3",
    "kind": "term",
    "taskType": "计算",
    "title": "计算直接与一级间接索引容量",
    "topic": "os-5-3",
    "question": "某 inode 有 4 个直接地址和 1 个一级间接地址；块 1 KiB、盘块号 4 B。不计其他限制，最大可寻址文件数据量是多少？",
    "answer": "一级索引块能存 1024÷4=256 个数据块地址；直接地址再覆盖 4 块，共 260 个数据块，最大文件数据量为 260 KiB。",
    "goal": "独立完成「计算直接与一级间接索引容量」并说明依据。",
    "checkpoints": [
      "索引块有 256 项",
      "再加 4 个直接数据块",
      "索引块本身不计入文件大小"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "os-5-3",
      "path": "/408-review/assets/content/os-5-3.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-OS-6-8",
    "kind": "term",
    "taskType": "推演",
    "title": "读盘请求中的数据与控制",
    "topic": "os-6-8",
    "question": "按正文中读盘需要 DMA 的路径，进程睡眠后，谁把数据搬到主存、谁通知完成、谁真正取得用户缓冲区里的数据？",
    "answer": "DMA 将设备数据搬入主存的内核缓冲区；设备完成后由中断通知，内核结束该次 I/O 并唤醒等待进程；进程获得调度后，read 的内核路径将数据复制到用户缓冲区。",
    "goal": "独立完成「读盘请求中的数据与控制」并说明依据。",
    "checkpoints": [
      "指出 DMA 搬运路径",
      "完成通知走中断",
      "唤醒后要调度才能继续"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "os-6-8",
      "path": "/408-review/assets/content/os-6-8.html",
      "version": "2026-11-30",
      "section": "flow-read"
    }
  },
  {
    "id": "A-CN-1-6",
    "kind": "term",
    "taskType": "计算",
    "title": "发送时延与传播时延",
    "topic": "cn-1-6",
    "question": "一帧为 1000 B，链路速率 2 Mbit/s，距离 200 km，传播速度 2×10⁸ m/s。忽略处理和排队，最后一位何时到达？",
    "answer": "发送时延=8000/(2×10⁶)=4 ms；传播时延=200000/(2×10⁸)=1 ms；最后一位在发送开始 5 ms 后到达。",
    "goal": "独立完成「发送时延与传播时延」并说明依据。",
    "checkpoints": [
      "字节换成比特、公里换成米",
      "发送 4 ms",
      "传播 1 ms"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "cn-1-6",
      "path": "/408-review/assets/content/cn-1-6.html",
      "version": "2026-11-30"
    }
  },
  {
    "id": "A-CN-2-3",
    "kind": "term",
    "taskType": "推演",
    "title": "给定丢帧位置比较 GBN 与 SR",
    "topic": "cn-2-3",
    "question": "发送端依次发出帧 0、1、2、3，窗口足够。0、1 已确认，2 丢失，3 正常到达，确认可靠且无超时竞态。写出 GBN 和 SR 的接收处理、重传范围以及交付时机。",
    "answer": "GBN 丢弃先到的 3，帧 2 超时后重传 2 和尚未确认的 3；SR 缓存并确认 3，只重传缺失的 2，接收端收到 2 后再按序交付 2、3。",
    "goal": "独立完成「给定丢帧位置比较 GBN 与 SR」并说明依据。",
    "checkpoints": [
      "GBN 丢弃乱序 3，重传 2 和 3",
      "SR 缓存并确认 3，只补 2",
      "补齐后按序交付"
    ],
    "aliases": [],
    "related": [],
    "prereq": [],
    "source": {
      "topic": "cn-2-3",
      "path": "/408-review/assets/content/cn-2-3.html",
      "version": "2026-11-30",
      "section": "arq-slide"
    }
  }
];
