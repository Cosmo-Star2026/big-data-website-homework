// 自动生成文件 — 基于 modules/Mx_<name>/Mx_data.json 生成。
window.COURSE_DATA = {
  "courseTitle": "《大数据技术原理与应用》交互式课程站",
  "bookTitle": "大数据技术原理与应用—概念、存储、处理、分析与应用（第 3 版）",
  "generatedAt": "2026-12-21T19:15:12+08:00",
  "stats": {
    "partCount": 4,
    "moduleCount": 5,
    "chapterCount": 17,
    "keyPointCount": 98,
    "demoCount": 17,
    "comparisonCount": 21,
    "labCount": 8,
    "quizCount": 85,
    "slideCount": 5
  },
  "parts": [
    {
      "id": "P1",
      "title": "第一篇 大数据基础",
      "chapters": [
        "ch1",
        "ch2"
      ],
      "modules": [
        "M1"
      ]
    },
    {
      "id": "P2",
      "title": "第二篇 大数据存储与管理",
      "chapters": [
        "ch3",
        "ch4",
        "ch5",
        "ch6"
      ],
      "modules": [
        "M2"
      ]
    },
    {
      "id": "P3",
      "title": "第三篇 大数据处理与分析",
      "chapters": [
        "ch7",
        "ch8",
        "ch9",
        "ch10",
        "ch11",
        "ch12",
        "ch13",
        "ch14"
      ],
      "modules": [
        "M3",
        "M4"
      ]
    },
    {
      "id": "P4",
      "title": "第四篇 大数据应用",
      "chapters": [
        "ch15",
        "ch16",
        "ch17"
      ],
      "modules": [
        "M5"
      ]
    }
  ],
  "modules": [
    {
      "id": "M1",
      "isPlaceholder": false,
      "title": "基础与生态全景",
      "summary": "围绕第三次信息化浪潮与大数据 4V 特征展开，系统建立大数据、云计算与物联网三位一体的技术坐标系，并深入剖析 Hadoop 开源生态系统的核心组件协同架构与集群部署实践。",
      "infographic": "modules/M1_basics/images/M1_infographic.svg",
      "gallery": [],
      "slides": [
        {
          "title": "第一篇：大数据概述与 Hadoop 分布式架构（第1–2章）",
          "pdf": "modules/M1_basics/M1_slides.pdf",
          "pptx": "modules/M1_basics/M1_slides.pptx"
        }
      ],
      "aiMedia": [],
      "chapters": [
        {
          "id": "ch1",
          "name": "第1章 大数据概述",
          "overview": "针对海量多源异构数据爆发带来的存储与分析挑战，阐述第三次信息化浪潮与数据产生方式变革，解析大数据 4V 特征、科学研究第四范式、四大计算模式及云数物协同架构。",
          "keyPoints": [
            {
              "title": "第三次信息化浪潮",
              "summary": "1980年PC、1995年互联网与2010年大数据、云计算、物联网构成三次浪潮；数据产生经历运营式、用户原创内容与感知式三个阶段。",
              "detail": "信息化浪潮以约 15 年为周期演进：PC 时代解决了个人办公效率，互联网时代实现了信息互联共享，而大数据时代的核心驱动力转向“存储成本骤降 + 算力弹性化 + 终端无处不在的感知采集”。伴随数据量爆炸，数据生产方式由企业后台主动录入（运营式），过渡到论坛/博客/社交平台的用户主动创作（UGC），再发展到传感器、监控摄像头与可穿戴设备持续自动上报（感知式），数据规模呈指数级跃升。",
              "example": "例如：银行核心交易账本属于运营式数据；微博动态与短视频评论属于用户原创内容；智能电表每秒回传电流电压、自动驾驶汽车每秒采集 1 GB 激光雷达点云则属于感知式数据。",
              "pitfall": "切勿将三个数据产生阶段理解为“后者完全取代前者”——现实业务中往往是三者并存叠加，电商平台既有订单交易（运营式），也有商品评价（UGC），还有仓储温湿度传感流（感知式）。"
            },
            {
              "title": "大数据四大核心特征",
              "summary": "4V特征指数据量大（Volume，年增约50%）、类型繁多（Variety，非结构化约90%）、处理速度快（Velocity，秒级响应）与价值密度低（Value）。",
              "detail": "大数据 4V 特征彼此关联并共同决定技术选型：Volume（海量）迫使单机纵向扩容失效，引出分布式存储；Variety（多样）打破传统关系型二维表限制，包含结构化、半结构化（JSON/XML/日志）与非结构化（音视频/图像）数据；Velocity（高速）要求毫秒到秒级的流式处理而非隔夜批处理；Value（价值密度低）则意味着必须从海量冗余原始数据中通过清洗、挖掘与建模提炼高价值洞见，这也是大数据与传统 BI 的本质区别。",
              "example": "以城市卡口监控视频为例：1 小时 1080P 视频体量高达数 GB（Volume/Variety），实时卡口车流需秒级识别（Velocity），但真正用于案件追踪的可能只有其中 1 秒钟的某个车牌画面（Value 密度极低）。",
              "pitfall": "常见误区是把“Value”误解为“大数据没有价值”，或只用“TB/PB 数据量”作为判断大数据的唯一标准；事实上“低价值密度、高总价值”才是 Value 的准确含义。"
            },
            {
              "title": "科学研究第四范式与思维转变",
              "summary": "吉姆·格雷总结科研历经实验、理论、计算与数据密集型科学四范式；大数据推动思维转向全样而非抽样、效率而非精确、相关而非因果。",
              "detail": "图灵奖得主吉姆·格雷总结了科学研究四次范式演进：实验科学（经验观察）、理论科学（牛顿定律等公式推导）、计算科学（计算机数值仿真）以及数据密集型科学（第四范式——直接从海量观测数据中通过统计与机器学习发现未知规律）。相应地，维克托·舍恩伯格提出三大思维变革：样本从“抽样”转向“全量”（样本=总体），精度从“绝对精确”转向“容忍混杂、拥抱规模”，分析目标从强求“因果关系”转向优先发掘高价值“相关关系”。",
              "example": "推荐系统和流感趋势预测就是典型案例：电商平台不需要先证明用户“为什么”同时买两件商品（因果），只需从全量购物车日志中稳定捕捉两者高频共现的相关关系，就能产生商业价值。",
              "pitfall": "“重相关轻因果”并非否定因果科学。在医疗用药、金融风控归因与政策评估等高风险场景中，单纯相关性可能带来伪相关误导，仍需结合因果推断与专家验证。"
            },
            {
              "title": "关键技术栈与四大计算模式",
              "summary": "大数据涵盖采集预处理、存储管理、处理分析与安全隐私层；计算模式分为批处理（MapReduce）、流计算（Flink）、图计算与查询分析。",
              "detail": "大数据全链路技术栈涵盖采集（Flume/Sqoop/Logstash）、存储管理（HDFS/HBase/NoSQL）、并行计算、分析挖掘（MLlib/Mahout）、可视化及安全隐私六大层。针对不同延时与数据结构，计算层分化出四大模式：批处理（面向静态海量数据集追求高吞吐，如 MapReduce、Spark）、流处理（面向无界实时流追求低延迟，如 Storm、Flink）、图计算（面向强关联顶点与边执行超步迭代，如 Pregel、GraphX）以及查询分析（面向交互式 OLAP 多维探索，如 Hive、Impala）。",
              "example": "电商大促场景会同时用到多种模式：T+1 结算报表走 Spark 批处理，实时 GMV 大屏走 Flink 流处理，刷单团伙识别走 Pregel/GraphX 图计算，运营自助取数走 Hive/Impala。",
              "pitfall": "不要把“查询分析”与“OLTP 在线事务处理”混为一谈：Hive/Impala 面向读多写少的海量分析（OLAP），不适合高频单行更新与强事务扣款场景。"
            },
            {
              "title": "六层产业链与多行业典型应用",
              "summary": "大数据广泛赋能制造、金融、交通、医疗与物流等行业；产业链由IT基础设施、数据源、数据管理、数据分析、数据平台与应用六层构成。",
              "detail": "大数据产业并非只有算法公司，而是由 IT 基础设施层、数据源层、数据管理层、数据分析层、数据平台层和数据应用层六层构成的生态体系。基础设施提供服务器、存储与网络虚拟化资源；数据源层覆盖互联网、政府、企业与物联网；中间三层将原始数据加工成可调用的服务与模型；最顶层直接赋能金融、制造、医疗、交通、政务等千行百业，形成“数据采集 → 加工资产化 → 业务闭环变现”的价值链。",
              "example": "以智能物流为例：云厂商提供底层算力（基础设施层），电商与快递手持终端产生面单轨迹（数据源层），Hadoop/Flink 平台完成清洗调度（管理与分析层），最终落地为智能分单与预发货服务（应用层）。",
              "pitfall": "并非所有企业都需要自建完整六层栈；中小团队往往直接复用公有云基础设施与托管数据平台（如 RDS、EMR、MaxCompute），聚焦最顶层的业务应用层。"
            },
            {
              "title": "云·数·物三位一体协同机制",
              "summary": "云计算（IaaS/PaaS/SaaS）提供弹性算力与存储底座，物联网依托四层架构汇聚感知数据，大数据负责挖掘价值，三者融合共生。",
              "detail": "云计算、大数据与物联网三者是高度互补的“三位一体”架构：物联网是“感官与神经末梢”，通过 RFID、传感器与移动终端持续采集物理世界状态；云计算是“骨骼与肌肉”，依托虚拟化提供按需弹性伸缩的存储、网络与计算资源；大数据则是“大脑与智慧中枢”，将物联网汇入的海量数据在云计算底座上完成清洗、建模与决策输出，再反向指导物理设备执行。",
              "example": "智慧农业大棚中，土壤湿度与光照传感器（物联网）持续将数据上传至云端弹性集群（云计算），平台基于历史产量与气象模型分析后（大数据），自动下发灌溉与遮阳指令。",
              "pitfall": "考试常考三者的核心定位区别：云计算关注“IT 资源如何按需交付与调度”，物联网关注“物与物如何连接与采集”，大数据关注“海量数据如何提取价值”。"
            }
          ]
        },
        {
          "id": "ch2",
          "name": "第2章 大数据处理架构Hadoop",
          "overview": "针对单机系统难以应对 PB 级数据存储与处理的瓶颈，追溯 Hadoop 源自 Google 三大论文的开源演进史，剖析核心生态组件分工并掌握 Linux 下伪分布式集群部署。",
          "keyPoints": [
            {
              "title": "谷歌三大论文渊源",
              "summary": "源于 Apache Nutch，借鉴 Google 的 GFS、MapReduce 与 BigTable 论文开源实现 HDFS、MapReduce 与 HBase。",
              "detail": "Google 在 2003–2006 年连续发表的三篇经典论文奠定了现代分布式大数据系统的理论基石：《The Google File System》(GFS, 2003) 解决了海量文件在廉价硬件上的高容错分块存储；《MapReduce》(2004) 提出了面向大规模批处理的分而治之编程模型；《BigTable》(2006) 实现了基于稀疏多维列族表的结构化/半结构化扩展存储。Doug Cutting 等人据此用 Java 开源实现了 Hadoop，其中 HDFS 对应 GFS、MapReduce 同名对应、HBase 对应 BigTable。",
              "example": "三篇论文与开源实现的一一映射：GFS → HDFS；MapReduce → Hadoop MapReduce；BigTable → HBase（外加 Chubby 分布式锁服务 → ZooKeeper）。",
              "pitfall": "注意不要把 Spark 或 Flink 归入 Google 三驾马车直系对应——它们是后续为了突破 MapReduce 磁盘 I/O 瓶颈和批处理延迟限制而诞生的第二、三代计算引擎。"
            },
            {
              "title": "核心特性与三代演进",
              "summary": "具备高可靠、高效、高扩展、高容错与低成本特性；架构从 1.0 演进至引入 YARN 的 2.0，再到要求 JDK 1.8 与支持可擦除编码的 3.0。",
              "detail": "Hadoop 具有高可靠性（多副本与自动故障转移）、高扩展性（横向增加廉价节点）、高效性（并发处理与本地计算）与高容错性（任务失败自动重试）等特性。其三代架构演进解决了不同阶段的核心痛点：Hadoop 1.0 由 HDFS + MapReduce 紧耦合组成，存在单 NameNode 瓶颈且只能跑 MR；Hadoop 2.0 引入 YARN 解耦资源调度与计算框架，并加入 HDFS HA 与 Federation；Hadoop 3.0 进一步引入纠删码（EC，存储开销从 3 副本 200% 降至约 50%）、多 Standby NameNode 及 GPU/Docker 支持。",
              "example": "在 100 TB 冷数据归档场景下，Hadoop 2.x 默认三副本需要 300 TB 物理盘空间；Hadoop 3.x 采用 RS(6,3) 纠删码仅需 150 TB，大幅降低存储硬件成本。",
              "pitfall": "Hadoop 3.x 默认 HDFS 块大小是 128MB（早期 Hadoop 1.x 及部分教材老版本描述为 64MB），写配置和答题时要留意版本差异。"
            },
            {
              "title": "Hadoop 开源生态系统全景",
              "summary": "以 HDFS 与 MapReduce 为核心，协同列式库 HBase、数仓 Hive、数据流 Pig、机器学习 Mahout、ZooKeeper、Flume 与 Sqoop。",
              "detail": "Hadoop 生态已从最初的存储+计算双组件演进为完整的数据操作系统：底层由 HDFS 与 YARN 提供存储和资源调度；计算引擎层并行运行 MapReduce（离线批）、Spark（内存计算）、Flink（流批一体）与 Tez；存储与数仓层包含 HBase（列族库）与 Hive（SQL 数仓）；数据集成层依靠 Sqoop（关系库 ↔ HDFS）、Flume（日志流采集）与 Kafka（消息缓冲）；协调与运维则依赖 ZooKeeper（选举/配置同步）与 Ambari/Oozie。",
              "example": "经典企业数据链路：MySQL 业务表通过 Sqoop 定时导入 HDFS，Nginx 实时日志经 Flume 写入 Kafka，批数据进 Hive/Spark 离线建模，实时流进 Flink 计算，全链路元数据与选主交由 ZooKeeper 护航。",
              "pitfall": "容易混淆数据采集工具 Sqoop 与 Flume：Sqoop 擅长“关系型数据库与 HDFS 之间的批量结构化同步”，Flume 则擅长“海量分布式日志与事件流的实时收集聚合”。"
            },
            {
              "title": "三种集群部署运行模式",
              "summary": "单机模式使用本地文件系统适合调试；伪分布式在单机模拟多守护进程并启用 HDFS；完全分布式跨多节点部署，满足生产级海量计算。",
              "detail": "Hadoop 支持三种运行模式以满足从学习到生产的不同需求：单机模式（Standalone）不启动任何 HDFS/YARN 守护进程，所有任务在单个 JVM 内直接读写本地文件系统，最适合快速调试 MapReduce 逻辑；伪分布式模式（Pseudo-Distributed）在一台机器上用独立 Java 进程模拟 NameNode、DataNode、ResourceManager 等全部角色，验证完整 RPC 与配置文件；完全分布式模式（Fully Distributed）则将主从角色分布到多台物理机或云主机，具备真正容灾与高吞吐能力。",
              "example": "课堂实验一般采用伪分布式模式：只需 1 台 Linux 虚拟机即可通过 jps 看到 NameNode、DataNode、SecondaryNameNode 等独立进程，并访问 http://localhost:9870 浏览 HDFS 目录。",
              "pitfall": "单机模式下无需执行 hdfs namenode -format 和 start-dfs.sh，若在伪分布式里反复误执行 namenode -format 会导致 NameNode 与 DataNode 的 clusterID 不一致，引发 DataNode 启动失败。"
            },
            {
              "title": "Linux 用户与 SSH 免密准备",
              "summary": "创建 hadoop 用户并授权 sudo，使用 ssh-keygen 配置 SSH 无密码登录，安装 JDK 1.8 以上版本并在 ~/.bashrc 配置 JAVA_HOME。",
              "detail": "在部署 Hadoop 伪分布式或集群前，规范的 Linux 环境准备直接决定后续启停是否顺利：首先创建专用用户（如 hadoop）并赋予 sudo 权限，避免以 root 运行导致权限混乱；其次安装匹配版本的 JDK 并正确配置 JAVA_HOME；最关键的一步是配置 SSH 免密登录——因为 start-dfs.sh 需通过 SSH 自动远程拉起从节点（即便伪分布式也需免密登录 localhost），通过 ssh-keygen 生成密钥对并写入 authorized_keys（权限必须设为 600）。",
              "example": "SSH 免密与权限检查核心命令如右方代码所示；若提示仍需密码，优先检查 ~/.ssh 目录权限（应为 700）和 authorized_keys（应为 600）。",
              "pitfall": "环境变量只写进 ~/.bashrc 却忘了执行 source ~/.bashrc 使其生效，或者在 etc/hadoop/hadoop-env.sh 里未显式指定 JAVA_HOME，是新手启动报错率最高的原因。",
              "code": "ssh-keygen -t rsa -P \"\" -f ~/.ssh/id_rsa\ncat ~/.ssh/id_rsa.pub >> ~/.ssh/authorized_keys\nchmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys\nssh localhost"
            },
            {
              "title": "伪分布式 XML 配置与启停",
              "summary": "配置 core-site.xml 与 hdfs-site.xml，经 hdfs namenode -format 格式化后用 start-dfs.sh 启动并访问 9870 端口。",
              "detail": "Hadoop 伪分布式部署依赖核心 XML 配置文件协同工作：core-site.xml 声明全局默认文件系统地址（fs.defaultFS）及临时目录（hadoop.tmp.dir）；hdfs-site.xml 指定副本数（单机必须改为 1，否则块无法达到 3 副本健康状态）以及 NameNode/DataNode 数据存储目录；启动前仅在首次执行 hdfs namenode -format 初始化命名空间元数据，随后运行 start-dfs.sh 并用 jps 检查进程是否齐全。",
              "example": "关键配置示例（注意临时目录建议指向自定义持久化路径，避免 /tmp 重启被系统清空导致元数据丢失）。",
              "pitfall": "Hadoop 3.x Web 管理界面端口已由 2.x 的 50070 更改为 9870；另外每次重启实验前确认已停止旧进程，不要随意二次格式化 NameNode。",
              "code": "<!-- core-site.xml -->\n<property>\n  <name>fs.defaultFS</name>\n  <value>hdfs://localhost:9000</value>\n</property>\n<!-- hdfs-site.xml -->\n<property>\n  <name>dfs.replication</name>\n  <value>1</value>\n</property>"
            }
          ]
        }
      ],
      "stepDemos": [
        {
          "chapterId": "ch1",
          "demoTitle": "大数据处理全流程与云·数·物协同演进",
          "nodes": [
            {
              "id": "iot",
              "label": "物联网与Web数据源",
              "x": 16,
              "y": 26
            },
            {
              "id": "etl",
              "label": "采集与预处理层",
              "x": 42,
              "y": 26
            },
            {
              "id": "cloud",
              "label": "云计算基础设施",
              "x": 42,
              "y": 74
            },
            {
              "id": "storage",
              "label": "分布式存储管理",
              "x": 68,
              "y": 26
            },
            {
              "id": "compute",
              "label": "四大计算模式引擎",
              "x": 68,
              "y": 74
            },
            {
              "id": "app",
              "label": "可视化与智能决策",
              "x": 86,
              "y": 50
            }
          ],
          "edges": [
            {
              "id": "e1",
              "from": "iot",
              "to": "etl",
              "label": "感知流与日志汇入"
            },
            {
              "id": "e2",
              "from": "etl",
              "to": "storage",
              "label": "清洗集成后落盘"
            },
            {
              "id": "e3",
              "from": "cloud",
              "to": "storage",
              "label": "提供弹性存储底座"
            },
            {
              "id": "e4",
              "from": "cloud",
              "to": "compute",
              "label": "提供虚拟化算力池"
            },
            {
              "id": "e5",
              "from": "storage",
              "to": "compute",
              "label": "供给多模异构数据集"
            },
            {
              "id": "e6",
              "from": "compute",
              "to": "app",
              "label": "输出挖掘结果与洞见"
            }
          ],
          "steps": [
            {
              "stepTitle": "多源数据产生与自动感知接入",
              "activeNodes": [
                "iot",
                "etl"
              ],
              "activeEdges": [
                "e1"
              ],
              "caption": "运营式系统、Web 2.0 用户原创内容与物联网传感器网络持续产生海量异构数据，经 Flume、Kafka 及 ETL 工具采集并完成去噪清洗与格式转换。"
            },
            {
              "stepTitle": "云计算底座赋能分布式存储",
              "activeNodes": [
                "etl",
                "cloud",
                "storage"
              ],
              "activeEdges": [
                "e2",
                "e3"
              ],
              "caption": "云计算通过虚拟化池化服务器与磁盘资源，支撑分布式文件系统、NoSQL 与云数据库高可靠地接管清洗后的结构化与非结构化海量数据。"
            },
            {
              "stepTitle": "按场景匹配四大计算引擎",
              "activeNodes": [
                "cloud",
                "storage",
                "compute"
              ],
              "activeEdges": [
                "e4",
                "e5"
              ],
              "caption": "依托云计算提供的分布式算力，系统按时效与数据结构分别调用批处理（MapReduce/Spark）、流计算（Flink）、图计算（Pregel）或交互式查询（Impala）引擎。"
            },
            {
              "stepTitle": "相关规律挖掘与行业智能决策",
              "activeNodes": [
                "compute",
                "app"
              ],
              "activeEdges": [
                "e6"
              ],
              "caption": "基于“全样而非抽样、效率而非精确、相关而非因果”的大数据思维输出秒级洞见与可视化视图，赋能医疗、金融、交通与智能制造等行业决策。"
            }
          ]
        },
        {
          "chapterId": "ch2",
          "demoTitle": "Hadoop 生态系统多组件协同流转演示",
          "nodes": [
            {
              "id": "source",
              "label": "业务库与系统日志",
              "x": 16,
              "y": 26
            },
            {
              "id": "ingest",
              "label": "Flume/Sqoop",
              "x": 42,
              "y": 26
            },
            {
              "id": "hdfs",
              "label": "HDFS 分布式存储",
              "x": 68,
              "y": 26
            },
            {
              "id": "zk",
              "label": "ZooKeeper 协调",
              "x": 38,
              "y": 74
            },
            {
              "id": "yarn",
              "label": "YARN 资源调度",
              "x": 68,
              "y": 74
            },
            {
              "id": "engine",
              "label": "MR / Hive 引擎",
              "x": 86,
              "y": 50
            }
          ],
          "edges": [
            {
              "id": "e1",
              "from": "source",
              "to": "ingest",
              "label": "日志采集与库表抽取"
            },
            {
              "id": "e2",
              "from": "ingest",
              "to": "hdfs",
              "label": "分布式写入存储"
            },
            {
              "id": "e3",
              "from": "hdfs",
              "to": "zk",
              "label": "状态同步与选主"
            },
            {
              "id": "e4",
              "from": "zk",
              "to": "hdfs",
              "label": "配置与协调通知"
            },
            {
              "id": "e5",
              "from": "engine",
              "to": "yarn",
              "label": "申请计算容器资源"
            },
            {
              "id": "e6",
              "from": "yarn",
              "to": "engine",
              "label": "分配容器与任务调度"
            },
            {
              "id": "e7",
              "from": "hdfs",
              "to": "engine",
              "label": "数据本地化分片读取"
            }
          ],
          "steps": [
            {
              "stepTitle": "异构数据源采集与关系库导入",
              "activeNodes": [
                "source",
                "ingest"
              ],
              "activeEdges": [
                "e1"
              ],
              "caption": "Flume 持续采集并聚合分布式服务器日志，Sqoop 基于 JDBC 从 MySQL、Oracle 等关系数据库批量或增量抽取结构化业务数据。"
            },
            {
              "stepTitle": "HDFS 可靠落盘与 ZooKeeper 协同",
              "activeNodes": [
                "ingest",
                "hdfs",
                "zk"
              ],
              "activeEdges": [
                "e2",
                "e3",
                "e4"
              ],
              "caption": "采集数据以大块冗余副本方式存入 HDFS；ZooKeeper 提供分布式锁、统一命名与状态同步服务，协同保障集群主备高可用与配置一致。"
            },
            {
              "stepTitle": "YARN 统一集群资源协商分配",
              "activeNodes": [
                "yarn",
                "engine"
              ],
              "activeEdges": [
                "e5",
                "e6"
              ],
              "caption": "MapReduce、Hive（将 HiveQL 转为任务）或 Pig 等计算任务向 YARN 申请计算资源，由 YARN 统筹调度集群 CPU 与内存容器。"
            },
            {
              "stepTitle": "数据本地化并行计算与列式读写",
              "activeNodes": [
                "hdfs",
                "yarn",
                "engine"
              ],
              "activeEdges": [
                "e6",
                "e7"
              ],
              "caption": "遵循“移动计算比移动数据更经济”的原则，计算任务就近读取 HDFS 数据块完成并行分析，HBase 则依托 HDFS 支撑实时随机读写。"
            }
          ]
        }
      ],
      "comparisons": [
        {
          "chapterId": "ch1",
          "title": "大数据 vs 云计算 vs 物联网 核心定位对比",
          "dimensions": [
            "核心技术定位",
            "解决的关键问题",
            "典型代表技术",
            "在信息化体系中的角色",
            "三者协同关系"
          ],
          "items": [
            {
              "name": "大数据 (Big Data)",
              "values": [
                "海量多源异构数据的存储、处理与价值挖掘",
                "如何在合理时间内从低价值密度数据中提炼规律与辅助决策",
                "Hadoop、Spark、Flink、HBase、数据仓库与机器学习",
                "业务洞察中枢与智能决策大脑",
                "依托云计算弹性算力处理物联网与互联网汇聚的海量数据"
              ]
            },
            {
              "name": "云计算 (Cloud Computing)",
              "values": [
                "硬件计算、存储与网络资源的虚拟化池化与按需供给",
                "消除软硬件孤岛，实现高弹性、低成本的 IT 基础设施服务化",
                "虚拟化、Docker 容器、IaaS/PaaS/SaaS、GFS/MapReduce",
                "分布式弹性算力与存储底座",
                "为大数据集群与物联网云平台提供底层弹性计算和存储支撑"
              ]
            },
            {
              "name": "物联网 (IoT)",
              "values": [
                "物理世界万物互联、状态实时感知与信息传输",
                "打通物理实体与数字空间的数据采集与远程控制闭环",
                "二维码、RFID、传感器网络、4G/5G 通信与边缘网关",
                "全域实时数据感知触角",
                "持续自动产生高密度感知流数据，构成大数据的重要数据源头"
              ]
            }
          ]
        },
        {
          "chapterId": "ch1",
          "title": "四大类大数据计算模式与代表产品对比",
          "dimensions": [
            "核心解决的问题",
            "数据时效与形态",
            "代表技术产品",
            "典型应用场景"
          ],
          "items": [
            {
              "name": "批处理计算",
              "values": [
                "针对大规模静态数据集的离线批量并行运算",
                "TB/PB 级离线全量数据，吞吐优先、延迟较高",
                "MapReduce、Spark 等",
                "全量日志统计、数据仓库 ETL、离线模型训练"
              ]
            },
            {
              "name": "流计算",
              "values": [
                "针对连续到达动态数据流的低延迟实时计算",
                "时间与数量上无限的动态流数据，要求秒级响应",
                "Flink、Storm、Yahoo! S4、Spark Streaming 等",
                "实时风控告警、交通路况监控、在线推荐更新"
              ]
            },
            {
              "name": "图计算",
              "values": [
                "针对大规模稀疏图结构数据的多轮迭代计算",
                "顶点与边构成的大规模图模型，细粒度强关联",
                "Pregel、GraphX、Flink Gelly、Giraph、PowerGraph",
                "PageRank 网页排序、社交网络挖掘、最短路径遍历"
              ]
            },
            {
              "name": "查询分析计算",
              "values": [
                "超大规模数据集的存储管理与交互式即席查询",
                "PB 级嵌套或列式结构表，要求数秒内聚合返回",
                "Google Dremel、Cloudera Impala、Hive、Cassandra",
                "商业智能报表、海量历史明细即席 SQL 检索"
              ]
            }
          ]
        },
        {
          "chapterId": "ch2",
          "title": "Hadoop 三种集群部署运行模式对比",
          "dimensions": [
            "部署节点规模",
            "底层存储系统",
            "守护进程形态",
            "典型适用场景"
          ],
          "items": [
            {
              "name": "单机模式 (Standalone)",
              "values": [
                "单台物理机或虚拟机",
                "直接使用本地文件系统，不启用 HDFS",
                "仅作为单个 Java 进程运行，无 HDFS/YARN 守护进程",
                "本地开发编写与快速调试 MapReduce 程序逻辑"
              ]
            },
            {
              "name": "伪分布式模式 (Pseudo-Distributed)",
              "values": [
                "单台主机模拟分布式集群（仅 1 个节点）",
                "启用分布式文件系统 HDFS（副本数通常设为 1）",
                "同一主机运行 NameNode、DataNode、SecondaryNameNode 等独立进程",
                "单机教学实验、验证 Hadoop 配置与 Shell 命令操作"
              ]
            },
            {
              "name": "完全分布式模式 (Fully Distributed)",
              "values": [
                "多台服务器（或同一主机上的多个独立 Linux 虚拟机）",
                "跨多台节点分布存储的 HDFS 多副本集群",
                "NameNode 与各节点 DataNode 等守护进程分散部署于不同主机",
                "企业级生产环境与大规模海量数据并行存储计算"
              ]
            }
          ]
        },
        {
          "chapterId": "ch2",
          "title": "Hadoop 生态系统核心组件职责分工对比",
          "dimensions": [
            "所属架构层次",
            "技术渊源 / 核心模型",
            "核心职责定位"
          ],
          "items": [
            {
              "name": "HDFS",
              "values": [
                "分布式存储层",
                "Google GFS 开源实现，一次写入、多次读取流式模型",
                "在廉价服务器集群上提供高容错、高吞吐的超大文件存储"
              ]
            },
            {
              "name": "HBase",
              "values": [
                "分布式数据库层",
                "Google BigTable 开源实现，基于列的稀疏多维映射",
                "构建于 HDFS 之上，支撑非结构化海量数据的实时随机读写"
              ]
            },
            {
              "name": "MapReduce",
              "values": [
                "分布式批处理层",
                "Google MapReduce 开源实现，分而治之 Map/Reduce 抽象",
                "面向 TB 级以上大规模数据集的离线并行计算编程框架"
              ]
            },
            {
              "name": "Hive / Pig",
              "values": [
                "高层查询与数据流层",
                "类 SQL 语言 HiveQL / 过程式数据流脚本语言",
                "将高层声明或脚本自动转换为 MapReduce 任务，降低编程门槛"
              ]
            },
            {
              "name": "ZooKeeper",
              "values": [
                "分布式协调层",
                "Google Chubby 开源实现，类文件树形 znode 数据模型",
                "提供分布式锁、统一命名、状态同步与集群配置管理服务"
              ]
            },
            {
              "name": "Flume / Sqoop",
              "values": [
                "数据采集与迁移层",
                "分布式日志聚合传输 / 基于 JDBC 的 SQL-to-Hadoop 工具",
                "分别负责海量实时日志汇聚及关系数据库与 Hadoop 双向导数"
              ]
            }
          ]
        }
      ],
      "labs": [
        {
          "chapterId": "ch2",
          "labId": "实验1",
          "title": "熟悉常用的Linux操作和Hadoop操作",
          "goal": "掌握 Ubuntu 下 hadoop 用户权限、SSH 无密码登录与 JDK 1.8 环境变量配置，完成 Hadoop 3.1.3 伪分布式 XML 核心参数设置、NameNode 格式化、HDFS 启停及常用文件操作。",
          "commands": [
            "# 1. 配置本机 SSH 无密码登录（须先安装 openssh-server）",
            "ssh-keygen -t rsa",
            "cat ~/.ssh/id_rsa.pub >> ~/.ssh/authorized_keys",
            "# 2. 修改 ~/.bashrc 配置 JDK 1.8 并使其生效",
            "export JAVA_HOME=/usr/lib/jvm/jdk1.8.0_162 && source ~/.bashrc",
            "# 3. 核对 core-site.xml (fs.defaultFS=hdfs://localhost:9000) 与 hdfs-site.xml (dfs.replication=1) 后格式化",
            "cd /usr/local/hadoop && ./bin/hdfs namenode -format",
            "# 4. 启动 HDFS、核验守护进程（Web UI 为 http://localhost:9870）",
            "./sbin/start-dfs.sh",
            "jps",
            "# 5. 在 HDFS 创建目录、上传文件、运行 Grep 示例并验证实验文件操作",
            "./bin/hdfs dfs -mkdir -p /user/hadoop",
            "./bin/hdfs dfs -mkdir input",
            "./bin/hdfs dfs -put ./etc/hadoop/*.xml input",
            "./bin/hadoop jar /usr/local/hadoop/share/hadoop/mapreduce/hadoop-mapreduce-examples-3.1.3.jar grep input output 'dfs[a-z.]+'",
            "./bin/hdfs dfs -cat output/*",
            "./bin/hdfs dfs -rm -r output",
            "# 6. 关闭 HDFS 守护进程",
            "./sbin/stop-dfs.sh"
          ]
        }
      ],
      "quizzes": [
        {
          "chapterId": "ch1",
          "question": "在大数据经典的“4V”特征中，哪一项特征直接揭示了“监控视频连续录制数十小时，但真正具有破案价值的关键画面可能仅有几秒钟”这一现象？",
          "options": [
            "Volume（数据体量巨大）",
            "Variety（数据类型繁多）",
            "Velocity（处理速度要求高）",
            "Value（价值密度低）"
          ],
          "answerIndex": 3,
          "explanation": "大数据总体商业与科研价值高，但单位数据的价值密度较低（Value），必须通过高效的分布式筛选与挖掘才能从海量冗余中提炼关键信息。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch1",
          "question": "图灵奖得主吉姆·格雷（Jim Gray）提出的科学研究“第四范式”指的是以下哪一种范式？",
          "options": [
            "以经验观察为主的实验科学范式",
            "以数学方程推演为主的理论科学范式",
            "以超算仿真模拟为主的计算科学范式",
            "以海量数据挖掘与关联探索为核心的数据密集型科学发现"
          ],
          "answerIndex": 3,
          "explanation": "第四范式即“数据密集型科学发现”，计算机不再仅用于仿真验证已知公式，而是先有海量数据，再通过计算从中发现未知规律与理论。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch1",
          "question": "维克托·迈尔·舍恩伯格在《大数据时代》中指出，大数据时代带来了思维方式的三种深刻转变，下列哪一项表述准确？",
          "options": [
            "抽样而非全样、精确而非效率、因果而非相关",
            "全样而非抽样、效率而非精确、相关而非因果",
            "全样而非抽样、精确而非效率、因果而非相关",
            "抽样而非全样、效率而非精确、相关而非因果"
          ],
          "answerIndex": 1,
          "explanation": "借助分布式存储与并行计算，大数据分析可直接处理全集数据（避免抽样误差放大），更看重秒级响应效率以及数据间的相关性而非追问因果机理。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch1",
          "question": "针对社交网络、传染病传播路径等由顶点与边构成的稀疏结构数据，最适合选用的大数据计算模式及其代表框架是？",
          "options": [
            "图计算模式，如 Google Pregel、Spark GraphX",
            "流计算模式，如 Apache Storm、Yahoo! S4",
            "批处理计算模式，如单输入粗粒度的 MapReduce",
            "查询分析计算模式，如 Google Dremel、Impala"
          ],
          "answerIndex": 0,
          "explanation": "MapReduce 在表达多迭代、稀疏结构与细粒度图数据时效率较低；大规模图计算需采用 Pregel、GraphX、Flink Gelly 等专用图计算框架。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch2",
          "question": "Hadoop 生态核心组件 HDFS、MapReduce 与 HBase 的设计思想分别源自 Google 发布的哪三篇奠基性论文？",
          "options": [
            "GFS、BigTable、Chubby",
            "GFS、MapReduce、BigTable",
            "Dremel、Pregel、BigTable",
            "GFS、MapReduce、Dremel"
          ],
          "answerIndex": 1,
          "explanation": "Google 发布的 GFS、MapReduce 与 BigTable 三篇论文直接催生了开源生态中的 HDFS、Hadoop MapReduce 与 HBase；Chubby 则对应 ZooKeeper。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch2",
          "question": "与 Hadoop 2.0 相比，Apache Hadoop 3.0 在基础运行环境与存储特性上引入了哪项关键变化？",
          "options": [
            "最低 JDK 版本依赖降至 JDK 1.6，并移除 YARN",
            "仅支持单机本地运行，取消了 HDFS 冗余机制",
            "最低 JDK 版本要求提升至 JDK 1.8，并引入 HDFS 可擦除编码与多名称节点支持",
            "放弃 Java 语言重构为纯 C++ 实现，不再支持 Linux"
          ],
          "answerIndex": 2,
          "explanation": "因 JDK 1.7 停止更新，Hadoop 3.0 将最低依赖提升至 JDK 1.8，并新增 HDFS 可擦除编码、多 NameNode 支持、任务级本地优化及基于 cgroup 的隔离等特性。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch2",
          "question": "在 Hadoop 生态系统中，专门用于实现关系数据库（如 MySQL、Oracle）与 Hadoop（HDFS/HBase/Hive）之间高效批量双向数据迁移的组件是？",
          "options": [
            "Flume",
            "ZooKeeper",
            "Sqoop",
            "Pig"
          ],
          "answerIndex": 2,
          "explanation": "Sqoop（SQL-to-Hadoop）通过 JDBC 接口在关系数据库与 Hadoop 之间导入导出数据并支持增量更新；Flume 专用于海量日志采集，ZooKeeper 负责分布式协调。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch2",
          "question": "在 Hadoop 3.1.3 伪分布式部署实践中，通过 ./sbin/start-dfs.sh 成功启动 HDFS 后，执行 jps 命令正常情况下应看到的三个 HDFS 核心守护进程与 Web UI 监控端口分别是？",
          "options": [
            "NameNode、DataNode、SecondaryNameNode，Web 端口 9870",
            "ResourceManager、NodeManager、JobTracker，Web 端口 8088",
            "NameNode、TaskTracker、DataNode，Web 端口 50070",
            "Master、RegionServer、QuorumPeerMain，Web 端口 16010"
          ],
          "answerIndex": 0,
          "explanation": "Hadoop 3.x 启动 HDFS 后通过 jps 可看到 NameNode、DataNode 与 SecondaryNameNode 三个守护进程，默认 NameNode Web 管理页面端口由 2.x 的 50070 变更为 9870。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch1",
          "difficulty": "进阶",
          "question": "在“云计算、大数据、物联网”三位一体协同关系中，以下关于三者角色定位的表述最准确的是？",
          "options": [
            "物联网提供底层弹性算力，大数据负责终端感知采集，云计算负责价值挖掘",
            "物联网负责数据感知与采集，云计算提供弹性基础设施与算力，大数据负责挖掘分析并反哺决策",
            "云计算取代大数据完成非结构化分析，物联网仅用于局域网内文件共享",
            "三者互相排斥，在智慧城市系统中通常只能选择其中一种技术建设"
          ],
          "answerIndex": 1,
          "explanation": "物联网是收集物理世界信号的“感官”，云计算是按需提供算力与存储的“底座”，大数据是在云端加工提取价值并输出决策的“大脑”。"
        },
        {
          "chapterId": "ch2",
          "difficulty": "进阶",
          "question": "关于 Hadoop 三种运行模式及 Hadoop 3.x 伪分布式配置，以下说法正确的是？",
          "options": [
            "单机模式需要提前启动 NameNode 和 DataNode 两个后台进程",
            "在 Hadoop 3.x 伪分布式部署中，应将 dfs.replication 设为 1 并在首次启动前执行一次 namenode -format",
            "每次重启 Linux 虚拟机后都必须重新执行 hdfs namenode -format，否则 HDFS 无法读取旧数据",
            "Hadoop 3.x 默认 HDFS Web 管理页面端口仍然是 50070，且不支持纠删码"
          ],
          "answerIndex": 1,
          "explanation": "单机模式不启动守护进程；伪分布式只有 1 个 DataNode，需将副本数设为 1；反复格式化会清空命名空间并导致 clusterID 不一致；Hadoop 3.x 的 NameNode Web 端口已变更为 9870。"
        }
      ]
    },
    {
      "id": "M2",
      "isPlaceholder": false,
      "title": "分布式存储与数据管理",
      "summary": "深入大数据存储与管理核心技术：涵盖 HDFS 大块流式多副本存储、HBase 四维稀疏模型与 LSM 树引擎、四大类 NoSQL 与 CAP/BASE 理论权衡，以及云原生数据库 UMP 分布式架构。",
      "infographic": "modules/M2_storage/images/M2_infographic.svg",
      "gallery": [],
      "slides": [
        {
          "title": "第二篇：分布式存储与管理（HDFS / HBase / NoSQL / 云数据库）",
          "pdf": "modules/M2_storage/M2_slides.pdf",
          "pptx": "modules/M2_storage/M2_slides.pptx"
        }
      ],
      "aiMedia": [],
      "chapters": [
        {
          "id": "ch3",
          "name": "第3章 分布式文件系统HDFS",
          "overview": "面对单机存储容量与吞吐瓶颈，HDFS 开源实现了 GFS，面向廉价集群提供“一次写入、多次流式读取”的海量文件分布式存储能力，重点解析数据块设计、NameNode 元数据管理、三副本放置与容错机制。",
          "keyPoints": [
            {
              "title": "大块设计与流式读取",
              "summary": "采用远大于本地磁盘块的数据块（教材默认 64MB，Hadoop 3.x 为 128MB）分摊寻址与定位开销，支持超大文件切分与高吞吐流式扫描，但不适于低延迟或海量小文件。",
              "detail": "传统本地文件系统块大小通常为 4KB，若用于 TB 级文件会产生海量寻道定位与元数据记录。HDFS 将块大小放大到 64MB/128MB，使磁头传输数据时间远超寻道时间（寻道开销占传输时间不足 1%），同时大幅压缩 NameNode 内存中的块映射条目数。此外，单个大文件被切分到多台 DataNode 上，使 MapReduce/Spark 能够天然按块并行读取。",
              "example": "假设 1 GB 文件按 128MB 切块，只需 8 个块元数据（约 1.2 KB 内存）即可定位；而若一个 1 KB 文件独享一个块元数据（约 150 B），1 亿个小文件就会额外吞噬约 15 GB NameNode 内存。",
              "pitfall": "“块大小设成 128MB”并不意味着存入 10 KB 的小文件就会白白占用 128MB 磁盘空间——物理磁盘仍按实际文件大小分配，真正浪费的是 NameNode 的内存元数据。"
            },
            {
              "title": "主从架构与命名空间",
              "summary": "采用单 NameNode 主从结构维护目录树与块映射，更新先写 EditLog 再结合 FsImage 启动重构；DataNode 在本地保存块并定期发送心跳。",
              "detail": "HDFS 采用典型的单主多从架构：NameNode 驻留内存管理整个文件系统的目录树（Namespace）、文件权限及“文件 → 块列表”的映射（注意：它不在磁盘上永久保存“块 → DataNode 位置”映射，而是在启动时由各 DataNode 主动上报 BlockReport 动态重建）。对命名空间的任何写操作会先追加写入顺序日志 EditLog，定期与镜像文件 FsImage 合并，确保重启时能快速完整还原元数据。",
              "example": "集群启动时，NameNode 会先进入安全模式（Safe Mode），只接受读请求不接受写请求；等满足最小副本率（默认 dfs.namenode.safemode.threshold-pct=0.999）的块报告收齐后自动退出安全模式。",
              "pitfall": "若在安全模式下强行上传或删除文件会报错 Cannot delete ... NameNode is in safe mode，此时需先等待启动检查完成或排查宕机 DataNode。"
            },
            {
              "title": "第二名称节点检查点机制",
              "summary": "第二名称节点定期触发切换 EditLog.new，拉取 FsImage 与 EditLog 合并生成 FsImage.ckpt 回传替换，仅起检查点作用而非热备。",
              "detail": "如果 NameNode 长时间运行不重启，EditLog 会无限膨胀，导致下次启动重放日志耗费数十分钟甚至数小时。SecondaryNameNode 通过定期触发检查点（Checkpoint）分担合并压力：它通知 NameNode 滚动切换至新的 EditLog.new，通过 HTTP 拉取旧的 FsImage 与 EditLog，在自身内存中合并生成新的 FsImage.ckpt，再回传替换 NameNode 上的旧 FsImage，从而控制日志体积与重启时间。",
              "example": "典型触发条件（满足其一）：距离上次 Checkpoint 满 1 小时（3600 秒），或 EditLog 事务操作数达到 100 万条。",
              "pitfall": "面试与考试高频陷阱：SecondaryNameNode 不是 NameNode 的热备节点！它不接收客户端实时读写请求，也不具备自动故障切换（Failover）能力；真正的双活热备需要 Hadoop 2.x 引入的 HDFS HA（Active/Standby NameNode + ZooKeeper）。"
            },
            {
              "title": "机架感知三副本放置策略",
              "summary": "默认冗余因子为 3：第 1 副本就近放在写节点，第 2 副本置于不同机架节点，第 3 副本置于与第 1 副本同机架的另一节点，兼顾跨机架容灾、就近读取与写带宽。",
              "detail": "HDFS 机架感知（Rack Awareness）副本放置策略在“数据可靠性、写带宽开销与读局部性”之间取得了极佳工程平衡。默认 3 副本放置规则如下：当写客户端位于集群内某 DataNode 上时，第 1 副本直接写本节点；第 2 副本随机选在不同机架的某个节点（防止整架交换机或电源故障导致数据丢失）；第 3 副本选在与第 1 副本同机架但不同节点上（降低跨机架交换机带宽消耗）。",
              "example": "机架拓扑：机架 A 有 DN1、DN2，机架 B 有 DN3。若 DN1 发起写入，副本分布即为 DN1（A）→ DN2（A）→ DN3（B），或者先跨机架再同机架（Hadoop 2.x/3.x 实际默认顺序多为 DN1→DN3(B)→DN4(B)，教材经典描述是同机架放两份、异机架放一份，核心特征一致：2 份在某机架，1 份在另一机架）。",
              "pitfall": "如果 HDFS 未配置机架感知脚本，所有节点会被默认归入 /default-rack，系统无法做到真正的跨机架容灾。"
            },
            {
              "title": "流水线复制与客户端读写",
              "summary": "读文件时通过 DFSInputStream 就近直连 DataNode；写文件时 DFSOutputStream 按分包沿三副本流水线转发并逆向回传 ACK。",
              "detail": "读写分离且绕开 NameNode 数据通道是 HDFS 实现高吞吐的关键：读文件时，Client 向 NameNode 获取块的 DataNode 列表（按与客户端网络距离排序），随后用 DFSInputStream 直连最近且健康的 DataNode 流式拉取数据；写文件时，Client 用 DFSOutputStream 将数据切分为 64KB Packet，仅发往流水线第一个 DataNode，由各节点边落盘边向下游节点串联转发，全部写完后 ACK 确认包沿逆向回传至客户端。",
              "example": "写入 3 副本时，客户端自身的上行网络带宽只需发送 1 份数据（而非 3 份），另外 2 份由 DataNode 之间流水线并行接力传输，显著缓解客户端出口拥堵。",
              "pitfall": "写流水线途中如果某个 DataNode 故障，客户端会关闭当前流水线、把已发送未确认的 Packet 放回队列头部，剔除坏节点后重构新流水线继续写入，后续由 NameNode 异步补齐不足的副本数。"
            },
            {
              "title": "硬件容错与编程接口实践",
              "summary": "依靠心跳超时检测宕机并补齐副本，借助 MD5/SHA-1 校验块错误；提供 hadoop fs Shell、9870 端口 Web 界面及 FileSystem Java API。",
              "detail": "HDFS 假定“硬件故障是常态而非异常”，内置多重容错：DataNode 默认每 3 秒发送心跳、每 10 分钟或超时后判定失联（默认约 10 分 30 秒），NameNode 随即将其上数据块标记为副本不足并调度其他节点重新复制；同时每个数据块附带独立校验和文件（CRC32/MD5），读取时若校验失败会自动切换至其他健康副本并标记坏块。对外提供统一的 Shell、Web UI 与 Java API。",
              "example": "常见 HDFS 文件操作与排查命令如下（支持 hdfs dfs 与旧版 hadoop fs）。",
              "pitfall": "HDFS 遵循“一次写入、多次读取”（WORM）模型，不支持多用户并发随机修改文件中间某个字节，也不适合要求毫秒级响应的在线交易业务。",
              "code": "hdfs dfs -mkdir -p /user/hadoop/input\nhdfs dfs -put local.txt /user/hadoop/input/\nhdfs dfs -cat /user/hadoop/input/local.txt\nhdfs fsck /user/hadoop/input/local.txt -files -blocks -locations"
            }
          ]
        },
        {
          "id": "ch4",
          "name": "第4章 分布式数据库HBase",
          "overview": "为解决海量非结构化与半结构化稀疏数据的实时随机读写难题，HBase 作为 BigTable 开源实现，构建于 HDFS 与 ZooKeeper 之上，提供四维列族模型、Region 自动分片与 LSM 树高速写入机制。",
          "keyPoints": [
            {
              "title": "四维稀疏数据模型",
              "summary": "以〈行键, 列族, 列限定符, 时间戳〉四维坐标索引字节数组，行键按字典序排列；概念视图呈稀疏二维表，物理视图按列族分离存储且不保存空单元格，节省空间与 I/O。",
              "detail": "HBase 是面向列族的开源 BigTable 实现，逻辑上是一张可水平扩展到数十亿行、数百万列的稀疏多维排序映射表。每个单元格（Cell）由四维坐标唯一精确定位：(RowKey, ColumnFamily:Qualifier, Timestamp) -> Value。表按 RowKey 字典序排列存储，为空的列不占用任何磁盘空间，且同一个单元格可以保存多个历史版本（按时间戳倒序排列），非常适合稀疏属性与时序版本数据。",
              "example": "以网页快照表为例：RowKey = \"com.example/index\"，cf:html 在 t=100 与 t=200 分别存有两个版本的 HTML 内容；用户 A 若无 cf:video 列则完全不落盘占位。",
              "pitfall": "行键（RowKey）设计是 HBase 性能命门：若直接用自增 ID 或顺序时间戳作为 RowKey，所有新写入会集中打到最后一台 RegionServer，造成严重“写热点”；工程上常通过散列前缀（Salting）、反转或哈希拼装打散。"
            },
            {
              "title": "分区分裂与三层寻址",
              "summary": "表按行键切分为 Region 并自动等分；客户端依次经 ZooKeeper、-ROOT- 与 .META. 完成三级寻址（容量达 2^34 个 Region）并缓存路由。",
              "detail": "当单张表的行数持续增长时，HBase 会按 RowKey 范围横向切分为多个连续的 Region（默认上限达到阈值后自动分裂为两个子 Region），并均衡分配给集群中的 RegionServer。为快速定位任意 RowKey 落在哪台服务器上，早期教材描述了经典三层寻址：ZooKeeper → -ROOT- 表 → .META. 表 → 用户 Region；HBase 0.96 之后简化为两层（ZooKeeper 直接指向 hbase:meta 系统表），同时客户端会缓存位置映射，常规读写无需每次查 ZooKeeper。",
              "example": "寻址链路（教材经典三层）：Client → ZooKeeper 查 -ROOT- 位置 → 读 -ROOT- 查 .META. 位置 → 读 .META. 查目标用户 Region 所在 RegionServer → 直连读写数据。",
              "pitfall": "HBase 新版（0.96+）已移除 -ROOT- 表，由 ZooKeeper 直接记录 hbase:meta 位置。但考教材第 3 版选择题时仍需熟记 -ROOT- → .META. → 用户 Region 的经典三层逻辑。"
            },
            {
              "title": "三大功能组件协同架构",
              "summary": "Client 通过 RPC 直连 RegionServer 读写；ZooKeeper 负责 Master 选主、状态监控与根表定位；HMaster 专注建表、负载均衡与迁移。",
              "detail": "HBase 集群由三大核心角色协同工作：ZooKeeper 负责选举唯一活跃 Master（避免脑裂）、监控 RegionServer 上下线心跳并保存元数据表入口；HMaster 负责表的 DDL 操作（建/删/改表）、Region 分配与负载均衡，但它不参与实际读写数据流；RegionServer 真正承载用户 Region，直接响应客户端的 Get/Put/Scan 请求并管理底层的 HFile 读写与分裂。",
              "example": "即便 HMaster 短期宕机重启，只要 ZooKeeper 与 RegionServer 正常运行，已有表的正常读写请求依然不受中断（仅暂停建表、迁移等管理操作）。",
              "pitfall": "HBase 本身并不直接管理磁盘硬件冗余，所有物理 HFile 和 WAL（HLog）都持久化在底层的 HDFS 之上，由 HDFS 副本机制保证数据可靠性。"
            },
            {
              "title": "Store 刷写与文件合并",
              "summary": "每个 Region 按列族分设 Store，内含内存 MemStore 与磁盘 StoreFile（HDFS 压缩 HFile）；满阈值 Flush 落盘，过多时触发合并分裂。",
              "detail": "HBase 底层采用 LSM-Tree（日志结构合并树）写入思想，把随机写转化为顺序写：每个 Region 按列族划分为独立的 Store，Store 内包含一块内存缓冲 MemStore 和若干不可变磁盘文件 StoreFile（底层格式为 HDFS 上的 HFile）。新写入先按顺序追加到 HLog 并写入 MemStore；当 MemStore 写满（默认 128MB）便刷盘（Flush）生成一个有序不可变的新 StoreFile；当小 StoreFile 数量增多时触发合并（Minor/Major Compaction），提升读性能并物理清理已删除或过期版本数据。",
              "example": "读取数据时，HBase 必须合并查询 MemStore + 多个 StoreFile（配合 BlockCache 缓存和布隆过滤器 BloomFilter 跳过不含目标行的 HFile），并按时间戳取最新版本返回。",
              "pitfall": "HBase 的“删除”操作（Delete）并非立刻抹掉磁盘字节，而是写入一条墓碑标记（Tombstone）；真正释放磁盘空间要等到 Major Compaction 执行时。"
            },
            {
              "title": "HLog 预写日志容错恢复",
              "summary": "同一 RegionServer 上所有 Region 共用单个 HLog 顺序追加写以减少寻址；宕机时由 Master 按 Region 拆分并交新节点重放恢复。",
              "detail": "由于新写入的数据暂存在 RegionServer 内存的 MemStore 中，一旦机器突然断电就会丢失内存数据。HLog（新版称 WAL，Write-Ahead Log）是先写日志机制：所有变更在写入 MemStore 之前必须先顺序持久化追加到 HDFS 上的 HLog 文件中（同一台 RegionServer 共享一个 HLog 以减少磁盘寻道）。当 RegionServer 宕机后，HMaster 通过 ZooKeeper 感知并拆分回放对应的 HLog，将未刷盘记录重放到新接管的 Region 上实现零丢失恢复。",
              "example": "故障恢复顺序：ZK 检测到 RegionServer 临时节点失效 → HMaster 接管并将失效节点的 HLog 按 Region 切分（Log Splitting）→ 将 Region 重新分配至健康节点 → 新节点重放各自 HLog 恢复 MemStore 状态。",
              "pitfall": "为了极端写入吞吐，HBase 允许单条 Put 关闭 WAL（Durability.SKIP_WAL），但这意味着宕机时未刷盘数据将永久丢失，一般只用于可重新计算的日志导入场景。"
            },
            {
              "title": "多元访问接口与局限权衡",
              "summary": "支持 Java API、Shell、Thrift/REST 与 Pig/Hive；具备高伸缩与多版本特性，但仅支持行键索引与单行原子性，不支持多表连接。",
              "detail": "HBase 提供丰富的访问途径：HBase Shell（适合快速验证建表与读写）、原生 Java Client API（最高效，支持批量 Put/Scan 与 Filter）、REST/Thrift 网关（供 Python/Go 等跨语言调用）以及与 MapReduce/Spark/Hive 的集成接口。但在选型上要清楚它的局限：不支持原生 SQL、不支持多表 JOIN、不支持跨行 ACID 事务，且二级索引能力较弱。",
              "example": "常用 HBase Shell 建表与读写示例（创建表 student，含列族 info、score）。",
              "pitfall": "切勿在一个 HBase 表里创建过多列族（官方建议通常不超过 2–3 个），因为每个列族都有独立 MemStore 且刷盘时会联动所有列族，过多列族会产生大量小文件与严重 I/O 放大。",
              "code": "create 'student', 'info', 'score'\nput 'student', '2026001', 'info:name', 'Lin'\nput 'student', '2026001', 'score:bigdata', '95'\nget 'student', '2026001'\nscan 'student'"
            }
          ]
        },
        {
          "id": "ch5",
          "name": "第5章 NoSQL数据库",
          "overview": "面对 Web 2.0 时代海量数据、高并发读写与弹性扩展对传统关系数据库的冲击，NoSQL 以无固定模式和横向扩展能力兴起，本章系统阐释四大类非关系数据模型、CAP/BASE 理论基石及 NewSQL 融合演进。",
          "keyPoints": [
            {
              "title": "四大类非关系模型",
              "summary": "典型 NoSQL 分为键值型（Redis）、列族型（HBase）、文档型（MongoDB）与图数据库（Neo4j），分别适配高速缓存、海量宽表、半结构化文档索引与复杂关联遍历。",
              "detail": "NoSQL（Not Only SQL）并非否定 SQL，而是针对半结构化、非结构化及高并发水平扩展需求提供的互补数据库家族。四大类别各有鲜明模型特征：键值库（Redis/Memcached）像超大哈希表，适合极速缓存与会话；列族库（HBase/Cassandra）按列簇存储海量稀疏宽表；文档库（MongoDB/CouchDB）直接存 JSON/BSON 嵌套文档并支持内部字段索引；图库（Neo4j）用顶点、有向边和属性表达强关系，避免昂贵的多表 JOIN。",
              "example": "同一电商平台往往组合使用多种 NoSQL：Redis 存购物车与秒杀库存，MongoDB 存结构多变的商品详情 JSON，HBase 存海量用户行为日志，Neo4j 做黑产欺诈关系网络挖掘。",
              "pitfall": "注意不要混淆“列族数据库（HBase）”与“分析型列式数仓（ClickHouse/Parquet）”——HBase 主打在线低延迟随机读写，列式数仓主打批量聚合统计压缩扫描。"
            },
            {
              "title": "CAP定理三选二权衡",
              "summary": "分布式系统无法兼得强一致性、可用性与分区容忍性。因分区必然发生，设计常在 CP（HBase、Neo4j）与 AP（Dynamo、Cassandra）间取舍。",
              "detail": "Eric Brewer 提出的 CAP 定理指出，一个分布式数据系统无法同时完全满足强一致性（Consistency）、高可用性（Availability）与分区容错性（Partition Tolerance）。由于真实广域网/机房网络抖动与断连不可避免（P 必须保留），分布式系统在发生网络分区时只能在 CP（宁可暂时拒绝部分写请求也要保数据一致）和 AP（优先响应可用读写，容忍短时读到旧副本）之间权衡。",
              "example": "典型取舍：ZooKeeper、HBase、etcd 偏向 CP（宁愿短暂不可用也不能脑裂出现双主）；Cassandra、DynamoDB（默认配置）与 DNS 偏向 AP（先保证读写响应，事后同步修复一致）。",
              "pitfall": "最大误区是把 CAP 当作“任何时刻三选二、平时也只能有两项”。准确表述是：当且仅当发生网络分区（P）时，才必须在 C 与 A 之间二选一；网络正常时系统完全可以同时做到 C 与 A。"
            },
            {
              "title": "关系数据库在 Web 2.0 局限",
              "summary": "关系库难以应对十亿级记录查询、每秒万级并发及突发流量横向扩展，且 ACID 强事务、严格实时读写与复杂多表连接在多数互联网场景下代价高昂，反而成为性能负担。",
              "detail": "关系型数据库（RDBMS）诞生于单机与企业 ERP 时代，在 Web 2.0 高并发浪潮下暴露三大典型瓶颈：第一，高并发读写（每秒数万次写入）导致磁盘 I/O 与锁竞争骤增；第二，海量数据（PB 级）下表膨胀使索引失效、纵向买昂贵小型机成本失控；第三，高扩展与高可用要求严苛，传统严格 ACID 强一致性与僵硬的固定表模式（Schema）阻碍了敏捷迭代和水平分片。",
              "example": "在传统 MySQL 单表里，给千万级订单表执行一次 ALTER TABLE 新增字段往往会触发锁表或漫长重建，而 MongoDB 允许新订单直接带上新 JSON 字段平滑写入。",
              "pitfall": "NoSQL 兴起并不等于关系型数据库被淘汰。银行账本、订单支付扣款等需要严密 ACID 强事务与复杂 SQL 关联的核心业务，依然高度依赖 RDBMS 或 NewSQL。"
            },
            {
              "title": "BASE 柔性事务模型",
              "summary": "与 ACID 刚性事务相对，BASE 倡导基本可用（允许局部节点故障仍服务）、软状态（副本同步存在短暂滞后）与最终一致性，以短暂一致性窗口换取高可用与横向扩展。",
              "detail": "BASE 是对 AP 倾向系统的工程总结，与传统 ACID（原子、一致、隔离、持久）形成对照：Basically Available（基本可用）允许在极端故障下损失部分非核心性能或功能（例如秒杀高峰降级推荐栏、延长响应时间）；Soft State（软状态）允许不同节点副本之间存在中间同步过渡态而不立刻报错；Eventually Consistent（最终一致性）保证在不再产生新更新后，经过一段时间所有副本最终收敛到同一状态。",
              "example": "朋友圈点赞就是典型的 BASE：你点赞后页面立刻显示红心（软状态/基本可用），远端好友可能晚 1 秒才刷到最新赞数，但稍后所有人看到的总数必然收敛一致（最终一致性）。",
              "pitfall": "不要把“最终一致性”理解为“永久不一致”或“数据会丢”——它的前提是副本同步协议会在有限时间窗口内完成收敛修复。"
            },
            {
              "title": "最终一致性五种变体",
              "summary": "依据不一致性窗口内进程读取规则，最终一致性细分为因果一致性、读己之所写一致性、会话一致性、单调读一致性与单调写一致性，满足不同并发场景的读写语义需求。",
              "detail": "为满足不同业务对“弱一致性”的细腻体验诉求，最终一致性演化出五种常见变体：因果一致性（有因果关系的操作必须按序可见，如“回复”不能早于“主帖”出现）、读己之所写（用户改完自己的昵称或订单后刷新必须立刻看到新版）、会话一致性（同一登录会话内保证读己之所写）、单调读（读到新版本后绝不会倒退回更老的版本）与单调写（同一客户端的连续写操作按顺序串行落库）。",
              "example": "典型例子：你在个人资料页把头像从 A 改成 B 后立刻刷新，如果路由到了尚未同步的从库却还显示 A，就破坏了“读己之所写”（通常可通过写后短时强制读主库来解决）。",
              "pitfall": "单调读和读己之所写侧重点不同：读己之所写强调“我自己刚写入的必须可见”，单调读强调“我连续两次读取绝不出现时间倒流”。"
            },
            {
              "title": "从 NoSQL 到 NewSQL 演进",
              "summary": "大数据时代形成 OldSQL、NoSQL 与 NewSQL 三阵营共存格局；NewSQL（如 Spanner、VoltDB）兼具 SQL/ACID 事务与分布式横向扩展。",
              "detail": "经历早期 NoSQL 牺牲 SQL 与事务带来的开发痛点后，行业演进出 NewSQL（代表产品：Google Spanner、TiDB、CockroachDB、OceanBase），试图融合两派所长：对外继续兼容标准 SQL 接口与分布式 ACID 强事务，对内采用分布式分片存储与共识协议（Paxos/Raft）实现类似 NoSQL 的水平扩展能力，从而打通大规模 OLTP 与 HTAP（混合事务/分析）场景。",
              "example": "例如国内广泛应用的 TiDB 通过计算层（TiDB Server）与存储层（TiKV + Raft 多副本）分离，既能用 MySQL 协议直连，又能通过增加节点线性扩展存储容量与并发写入。",
              "pitfall": "NewSQL 并非全面碾压所有场景——对于纯粹的超低延迟内存缓存（Redis）或非结构化图遍历（Neo4j），专用 NoSQL 依然拥有更低的资源开销与更优的专有性能。"
            }
          ]
        },
        {
          "id": "ch6",
          "name": "第6章 云数据库",
          "overview": "针对企业自建数据库初期投入高、运维复杂与弹性不足的痛点，云数据库将虚拟化数据库以服务形式部署于云端，本章解析其核心特性、主流云厂商产品及阿里 UMP 分布式系统架构与工程实践。",
          "keyPoints": [
            {
              "title": "云数据库概念与特性",
              "summary": "云数据库以 SaaS 模式提供透明云端数据服务，具备动态可扩展、多节点冗余高可用、多租户按需付费低成本、兼容标准协议易用性、高性能、免维护与安全隔离七大特性。",
              "detail": "云数据库并非某种全新的数据存储理论，而是把传统关系型或 NoSQL 数据库依托云计算虚拟化平台，以 SaaS/DBaaS（数据库即服务）形式按需对外交付。其七大核心特性分别直击自建痛点：动态可扩展（按负载弹性增减实例与存储）、高可用性（多副本容灾自动切换）、低成本（多租户共享池与按需付费）、易用性（兼容标准 SQL/协议）、高性能（SSD/缓存/读写分离优化）、免维护（云端自动备份打补丁）与安全隔离（加密、审计与访问控制）。",
              "example": "初创团队使用阿里云 RDS 或 Amazon RDS 时，无需购买物理服务器和聘请专职 DBA，几分钟即可开通带主备容灾和自动快照备份的 MySQL 实例。",
              "pitfall": "使用云数据库并不意味着“用户零安全责任”——云厂商负责底层硬件与平台高可用，但账号权限划分、强口令、白名单与业务 SQL 防注入仍属于用户责任边界。"
            },
            {
              "title": "UMP系统架构与组件",
              "summary": "UMP 采用 Erlang 与 Mnesia，以 Controller 管元数据、Proxy 路由限流、Agent 管实例，借 ZooKeeper 与 RabbitMQ 协同。",
              "detail": "阿里巴巴 UMP（Unified MySQL Platform）是教材重点剖析的经典分布式云数据库系统。它基于高并发 Erlang 语言与分布式内存数据库 Mnesia 构建管控核心，各组件职责清晰：Mnesia 保存全局租户映射与元数据；Controller 负责集群监控、创建/销毁实例、调度扩缩容与故障恢复；Proxy 为用户提供统一透明连接入口，完成路由、鉴权、读写分离与限流；Agent 部署在每台物理宿主机上，负责实际拉起与管理本机 MySQL 实例；ZooKeeper 承担状态监测与选主，RabbitMQ 异步传递控制指令。",
              "example": "当用户在控制台新建数据库实例时，Controller 会先挑选负载较低的宿主机并下发指令给对应 Agent 创建 MySQL 进程，再更新 Mnesia 路由表通知 Proxy 开始转发流量。",
              "pitfall": "选择题常考组件职责混淆：记住 Controller 管控制决策与恢复、Agent 驻留宿主机管 MySQL 进程、Proxy 管透明路由/分库分表/读写分离、ZK 管健康探测与协调。"
            },
            {
              "title": "与传统及 NoSQL 数据库关系",
              "summary": "云数据库并非全新数据模型，而是服务化交付形态，后端可采用关系模型（MySQL、SQL Server）或非关系模型（MongoDB、Redis），以低成本满足中小企业与弹性业务需求。",
              "detail": "从技术谱系看，传统关系数据库（RDBMS）与 NoSQL 定义的是“底层数据模型与事务语义”，而云数据库定义的是“交付模式与运维形态”。因此云数据库既可以托管关系模型（MySQL、PostgreSQL、SQL Server），也可以托管非关系模型（MongoDB、Redis、DynamoDB）。它特别适合业务波动大、初期预算紧张、缺乏专职 DBA 团队的中小企业以及需要快速弹性的互联网应用。",
              "example": "大促活动期间，电商公司可以在云端临时将只读实例从 2 台扩到 10 台扛住查询峰值，大促结束后缩回 2 台并停止计费，避免自建机房的设备闲置浪费。",
              "pitfall": "并非“上云的数据库就一定是分布式数据库”——单主备架构的托管 RDS 同样属于云数据库，而是否支持自动水平分片取决于具体产品形态。"
            },
            {
              "title": "主流云数据库产品矩阵",
              "summary": "含 Amazon（SimpleDB、DynamoDB、RDS）、Google Cloud SQL、基于 VM 簇与 Fabric 的 SQL Azure 及阿里云 RDS、腾讯云。",
              "detail": "主流云数据库产品呈现“关系型托管 + NoSQL 托管”双轨并进格局：Amazon 提供托管关系库 RDS、早期键值/属性库 SimpleDB 及全托管超低延迟 NoSQL 服务 DynamoDB；Google 提供托管 MySQL/PostgreSQL 的 Cloud SQL；Microsoft 提供基于虚拟机簇与 Fabric 控制层的 SQL Azure；国内代表包括阿里云 RDS（底层即演化自 UMP 等技术体系）与腾讯云 CDB，广泛支撑政务、电商与游戏业务。",
              "example": "架构对比：Amazon RDS 面向常规兼容 MySQL/PostgreSQL 的业务迁移；DynamoDB 面向需要毫秒级弹性吞吐、无固定模式的超大规模键值/文档场景。",
              "pitfall": "在教材版本里，Amazon SimpleDB 被作为典型早期云数据库例子介绍，但如今现代 AWS 云原生架构中绝大多数新项目已转向更成熟的 DynamoDB。"
            },
            {
              "title": "UMP 容灾与读写分离机制",
              "summary": "UMP 配双主 MySQL，ZooKeeper 测故障并由 Controller 经 RabbitMQ 通知 Proxy 无感切换；读写分离时写后 300ms 内读走主库。",
              "detail": "为保证单点硬件损坏不中断业务，UMP 给每个用户实例配置了双主 MySQL（Master1 与 Master2）。ZooKeeper 持续探测节点存活状态；一旦发现当前主库宕机，Controller 立即通过 RabbitMQ 广播变更指令，由 Proxy 自动将流量无感切换至备用主库。读写分离方面，为消除异步复制延迟造成的“刚写完马上查却查不到”问题，UMP 在写操作后的 300ms 时间窗内会强制将后续读请求路由至主库，过窗后再交由从库分担。",
              "example": "场景：用户在 12:00:00.000 修改订单地址（走主库），在 12:00:00.120 刷新订单详情页（仍在 300ms 内，Proxy 自动定向读主库），确保读己之所写一致体验。",
              "pitfall": "切勿误以为读写分离后所有读请求都永远走从库——写后极短窗口（UMP 设定 300ms）内必须走主库，否则会触发主从复制延迟带来的数据“丢失假象”。"
            },
            {
              "title": "分库分表与资源隔离安全",
              "summary": "Proxy 支持 SQL 重写与分库分表结果合并；借愚公系统不停机迁库扩缩容，以 cgroup 和 QPS 限流隔离租户，辅以 SSL、白名单与 SQL 拦截。",
              "detail": "面对单库容量上限与多租户争抢资源风险，UMP 在 Proxy 层集成了透明 SQL 解析与重写引擎，支持自动分库分表路由与跨分片结果聚合合并，业务代码无需侵入大量分片逻辑。需要在线扩容迁移时，由“愚公系统”在后台完成全量拷贝与增量 binlog 同步，实现不停机平滑迁移。安全与隔离方面，借助 Linux cgroup 隔离 CPU/内存/磁盘 IO，配合 Proxy 级 QPS 限流防止“噪音邻居”，并辅以 SSL 加密传输、IP 白名单及高危 SQL 拦截规则。",
              "example": "某租户突发慢查询导致连接飙升时，cgroup 与 QPS 限流会将其资源使用约束在配额内，避免拖垮同一物理宿主机上其他正常租户的数据库实例。",
              "pitfall": "跨分片 JOIN、跨分片强事务与 ORDER BY ... LIMIT 大偏移分页在分库分表下开销远高于单机库，设计分片键时应尽量保证核心查询落在单个分片内。"
            }
          ]
        }
      ],
      "stepDemos": [
        {
          "chapterId": "ch3",
          "demoTitle": "HDFS 文件切块与三副本流水线写入机制",
          "nodes": [
            {
              "id": "client",
              "label": "HDFS Client",
              "x": 16,
              "y": 28
            },
            {
              "id": "nn",
              "label": "NameNode",
              "x": 52,
              "y": 18
            },
            {
              "id": "dn1",
              "label": "DN1 (机架A)",
              "x": 20,
              "y": 76
            },
            {
              "id": "dn2",
              "label": "DN2 (机架A)",
              "x": 52,
              "y": 76
            },
            {
              "id": "dn3",
              "label": "DN3 (机架B)",
              "x": 84,
              "y": 76
            }
          ],
          "edges": [
            {
              "id": "e_req",
              "from": "client",
              "to": "nn",
              "label": "1.申请创建文件"
            },
            {
              "id": "e_res",
              "from": "nn",
              "to": "client",
              "label": "2.返回副本节点"
            },
            {
              "id": "e_p1",
              "from": "client",
              "to": "dn1",
              "label": "3.推送数据包"
            },
            {
              "id": "e_p2",
              "from": "dn1",
              "to": "dn2",
              "label": "4.同机架转发"
            },
            {
              "id": "e_p3",
              "from": "dn2",
              "to": "dn3",
              "label": "5.跨机架复制"
            },
            {
              "id": "e_ack3",
              "from": "dn3",
              "to": "dn2",
              "label": "6.副本回传ACK"
            },
            {
              "id": "e_ack2",
              "from": "dn2",
              "to": "dn1",
              "label": "7.汇聚转发ACK"
            },
            {
              "id": "e_ack1",
              "from": "dn1",
              "to": "client",
              "label": "8.确认写入完成"
            },
            {
              "id": "e_done",
              "from": "client",
              "to": "nn",
              "label": "9.complete提交"
            }
          ],
          "steps": [
            {
              "stepTitle": "客户端通过 RPC 向 NameNode 申请创建文件与数据块",
              "activeNodes": [
                "client",
                "nn"
              ],
              "activeEdges": [
                "e_req",
                "e_res"
              ],
              "caption": "Client 调用 FileSystem.create() 创建 DFSOutputStream，并通过 RPC 请求 NameNode；NameNode 校验权限与重名后，按机架感知策略（2 个同机架、1 个异机架）返回 [DN1, DN2, DN3] 管道节点列表。"
            },
            {
              "stepTitle": "建立三副本串联数据流管道（Pipeline）",
              "activeNodes": [
                "client",
                "dn1",
                "dn2",
                "dn3"
              ],
              "activeEdges": [
                "e_p1",
                "e_p2",
                "e_p3"
              ],
              "caption": "DFSOutputStream 将数据切分为分包并打包成数据包（Packet），仅发往首节点 DN1；DN1 写入本地的同时转发给同机架 DN2，DN2 再跨机架转发给 DN3，流水线重叠传输提升带宽利用率。"
            },
            {
              "stepTitle": "逆向 ACK 确认数据包逐级落盘",
              "activeNodes": [
                "dn3",
                "dn2",
                "dn1",
                "client"
              ],
              "activeEdges": [
                "e_ack3",
                "e_ack2",
                "e_ack1"
              ],
              "caption": "确认包（ACK Packet）沿 DN3 -> DN2 -> DN1 -> Client 逆流而上；仅当全部副本确认无误后，客户端才将该分包从内部等待队列中安全移除。"
            },
            {
              "stepTitle": "关闭输出流并通知 NameNode 完成元数据提交",
              "activeNodes": [
                "client",
                "nn"
              ],
              "activeEdges": [
                "e_done"
              ],
              "caption": "所有数据块写入并确认完毕后，客户端调用 close() 关闭输出流，并通过 ClientProtocol.complete() 通知 NameNode 正式关闭文件、持久化命名空间状态。"
            }
          ]
        },
        {
          "chapterId": "ch4",
          "demoTitle": "HBase 三级寻址定位与 LSM 树写入流程",
          "nodes": [
            {
              "id": "client",
              "label": "HBase Client",
              "x": 16,
              "y": 24
            },
            {
              "id": "zk",
              "label": "ZooKeeper",
              "x": 50,
              "y": 18
            },
            {
              "id": "root",
              "label": "-ROOT- 表",
              "x": 84,
              "y": 24
            },
            {
              "id": "meta",
              "label": ".META. 表",
              "x": 84,
              "y": 74
            },
            {
              "id": "rs",
              "label": "RegionServer",
              "x": 50,
              "y": 76
            },
            {
              "id": "hdfs",
              "label": "HDFS (HFile)",
              "x": 16,
              "y": 76
            }
          ],
          "edges": [
            {
              "id": "hb_e1",
              "from": "client",
              "to": "zk",
              "label": "1.查-ROOT-位置"
            },
            {
              "id": "hb_e2",
              "from": "client",
              "to": "root",
              "label": "2.查.META.位置"
            },
            {
              "id": "hb_e3",
              "from": "client",
              "to": "meta",
              "label": "3.查目标Region"
            },
            {
              "id": "hb_e4",
              "from": "client",
              "to": "rs",
              "label": "4.写WAL与内存"
            },
            {
              "id": "hb_e5",
              "from": "rs",
              "to": "hdfs",
              "label": "5.刷写为HFile"
            }
          ],
          "steps": [
            {
              "stepTitle": "访问 ZooKeeper 获取 -ROOT- 表所在位置",
              "activeNodes": [
                "client",
                "zk"
              ],
              "activeEdges": [
                "hb_e1"
              ],
              "caption": "客户端首次访问且本地路由缓存未命中时，先向 ZooKeeper 协同服务查询存储 -ROOT- 表唯一 Region 的 RegionServer 地址（全程不经过 HMaster）。"
            },
            {
              "stepTitle": "查询 -ROOT- 表定位 .META. 元数据表分区",
              "activeNodes": [
                "client",
                "root"
              ],
              "activeEdges": [
                "hb_e2"
              ],
              "caption": "-ROOT- 表不可分裂、仅含单个 Region，记录了 .META. 表各 Region 的分布位置；客户端据此锁定目标行键区间所属的 .META. 分区。"
            },
            {
              "stepTitle": "读取 .META. 表确定目标 Region 并更新缓存",
              "activeNodes": [
                "client",
                "meta"
              ],
              "activeEdges": [
                "hb_e3"
              ],
              "caption": ".META. 表保存所有用户数据表 Region 与 RegionServer 的映射（三层结构可寻址 2^34 个 Region）；客户端获取目标地址并缓存以加速后续访问（现代版本精简为直接查询 hbase:meta）。"
            },
            {
              "stepTitle": "直连 RegionServer 顺序写 HLog 与 MemStore",
              "activeNodes": [
                "client",
                "rs"
              ],
              "activeEdges": [
                "hb_e4"
              ],
              "caption": "客户端向对应 RegionServer 发起 Put 写入，数据先追加写入预写日志 HLog（WAL）确保宕机可恢复，再写入对应 Store 的内存有序缓冲区 MemStore 后即刻返回成功。"
            },
            {
              "stepTitle": "MemStore 阈值刷写为不可变 HFile 并后台合并",
              "activeNodes": [
                "rs",
                "hdfs"
              ],
              "activeEdges": [
                "hb_e5"
              ],
              "caption": "当 MemStore 缓存满时，Region.flushcache() 将有序数据顺序刷写为 HDFS 上新的 StoreFile（底层为压缩 HFile）并清理 HLog 标记；小文件累积后触发 Compact 合并与分裂。"
            }
          ]
        },
        {
          "chapterId": "ch5",
          "demoTitle": "CAP 定理分布式系统三选二权衡推演",
          "nodes": [
            {
              "id": "cap_c",
              "label": "C 强一致性",
              "x": 50,
              "y": 18
            },
            {
              "id": "hub",
              "label": "CAP 架构权衡",
              "x": 50,
              "y": 50
            },
            {
              "id": "cap_a",
              "label": "A 高可用性",
              "x": 18,
              "y": 76
            },
            {
              "id": "cap_p",
              "label": "P 分区容忍性",
              "x": 82,
              "y": 76
            }
          ],
          "edges": [
            {
              "id": "ec1",
              "from": "hub",
              "to": "cap_p",
              "label": "分布式必选P"
            },
            {
              "id": "ec2",
              "from": "cap_p",
              "to": "hub",
              "label": "网络分区常态"
            },
            {
              "id": "ec3",
              "from": "hub",
              "to": "cap_c",
              "label": "牺牲A保强一致"
            },
            {
              "id": "ec4",
              "from": "cap_c",
              "to": "cap_p",
              "label": "CP:HBase等"
            },
            {
              "id": "ec5",
              "from": "hub",
              "to": "cap_a",
              "label": "牺牲C保高可用"
            },
            {
              "id": "ec6",
              "from": "cap_a",
              "to": "cap_p",
              "label": "AP:Dynamo等"
            },
            {
              "id": "ec7",
              "from": "cap_c",
              "to": "cap_a",
              "label": "CA:单机RDBMS"
            }
          ],
          "steps": [
            {
              "stepTitle": "前提约束：分布式环境下分区容忍性 P 不可放弃",
              "activeNodes": [
                "hub",
                "cap_p"
              ],
              "activeEdges": [
                "ec1",
                "ec2"
              ],
              "caption": "多节点跨网络通信必然面临断网或脑裂等网络分区（P）场景，因此分布式数据库只能在 P 成立的前提下在 C 与 A 之间权衡。"
            },
            {
              "stepTitle": "CP 路线：牺牲局部可用性以捍卫强一致性",
              "activeNodes": [
                "hub",
                "cap_c",
                "cap_p"
              ],
              "activeEdges": [
                "ec1",
                "ec3",
                "ec4"
              ],
              "caption": "网络分区发生时等待状态同步或拒绝受影响分区服务，确保读操作总能读到最新已提交值，避免脏读。典型代表：HBase、BigTable、MongoDB、Redis、Neo4j。"
            },
            {
              "stepTitle": "AP 路线：容忍短暂不一致以换取持续高可用",
              "activeNodes": [
                "hub",
                "cap_a",
                "cap_p"
              ],
              "activeEdges": [
                "ec1",
                "ec5",
                "ec6"
              ],
              "caption": "分区期间各节点继续快速响应读写请求，允许存在短暂的“不一致性窗口”与软状态，待网络恢复后达到 BASE 最终一致性。典型代表：Dynamo、Cassandra、CouchDB、Riak。"
            },
            {
              "stepTitle": "CA 边界：无网络分区的单机或紧耦合环境",
              "activeNodes": [
                "cap_c",
                "cap_a"
              ],
              "activeEdges": [
                "ec7"
              ],
              "caption": "传统单机关系数据库（如单节点 MySQL、SQL Server、PostgreSQL）将事务置于同一主机，放弃跨分区扩展（P），从而同时兼顾 ACID 强一致与本地可用性。"
            }
          ]
        },
        {
          "chapterId": "ch6",
          "demoTitle": "阿里 UMP 云数据库双主容灾与读写分离流程",
          "nodes": [
            {
              "id": "client",
              "label": "业务客户端",
              "x": 12,
              "y": 50
            },
            {
              "id": "proxy",
              "label": "UMP Proxy",
              "x": 36,
              "y": 50
            },
            {
              "id": "ctrl",
              "label": "Controller / MQ",
              "x": 60,
              "y": 16
            },
            {
              "id": "zk",
              "label": "ZooKeeper",
              "x": 86,
              "y": 16
            },
            {
              "id": "m1",
              "label": "MySQL 主库1",
              "x": 64,
              "y": 64
            },
            {
              "id": "m2",
              "label": "MySQL 备主2",
              "x": 88,
              "y": 80
            }
          ],
          "edges": [
            {
              "id": "e_c_p",
              "from": "client",
              "to": "proxy",
              "label": "1.统一SQL接入"
            },
            {
              "id": "e_p_m1",
              "from": "proxy",
              "to": "m1",
              "label": "2.写/300ms内读"
            },
            {
              "id": "e_m1_m2",
              "from": "m1",
              "to": "m2",
              "label": "3.双主异步复制"
            },
            {
              "id": "e_zk_m1",
              "from": "zk",
              "to": "m1",
              "label": "4.心跳故障探测"
            },
            {
              "id": "e_zk_c",
              "from": "zk",
              "to": "ctrl",
              "label": "5.上报主库失联"
            },
            {
              "id": "e_ctrl_p",
              "from": "ctrl",
              "to": "proxy",
              "label": "6.MQ通知切换"
            },
            {
              "id": "e_p_m2",
              "from": "proxy",
              "to": "m2",
              "label": "7.无感切换流量"
            }
          ],
          "steps": [
            {
              "stepTitle": "客户端经由统一 Proxy 接入并执行读写路由",
              "activeNodes": [
                "client",
                "proxy",
                "m1"
              ],
              "activeEdges": [
                "e_c_p",
                "e_p_m1"
              ],
              "caption": "应用无需感知底层多台 MySQL 的真实 IP，所有 SQL 经由 Proxy 鉴权、限流与解析；正常情况下写请求发往主库 1，且在写操作后 300ms 内的读请求也强制走主库以防主从延迟。"
            },
            {
              "stepTitle": "双主 MySQL 异步同步数据保障高可用",
              "activeNodes": [
                "m1",
                "m2"
              ],
              "activeEdges": [
                "e_m1_m2"
              ],
              "caption": "每个租户实例由两台主从配置的 MySQL 组成双主架构；日常只激活主库 1 承接写入，变更日志异步复制到备主 2，普通只读查询在超过 300ms 窗口后可分流降低主库压力。"
            },
            {
              "stepTitle": "ZooKeeper 探测故障并上报 Controller",
              "activeNodes": [
                "zk",
                "m1",
                "ctrl"
              ],
              "activeEdges": [
                "e_zk_m1",
                "e_zk_c"
              ],
              "caption": "当主库 1 所在宿主机宕机或进程失联时，ZooKeeper 会快速检测到心跳异常并将故障事件通知管控核心 Controller。"
            },
            {
              "stepTitle": "经 RabbitMQ 下发切换指令，Proxy 无感接管",
              "activeNodes": [
                "ctrl",
                "proxy",
                "m2",
                "client"
              ],
              "activeEdges": [
                "e_ctrl_p",
                "e_p_m2"
              ],
              "caption": "Controller 通过 RabbitMQ 异步通知所有 Proxy 刷新路由表，流量无缝切至备主 2；后台随后调度 Agent 在新宿主机重建缺失副本，恢复双机热备状态。"
            }
          ]
        }
      ],
      "comparisons": [
        {
          "chapterId": "ch5",
          "title": "四大类 NoSQL 数据库核心特性对比",
          "dimensions": [
            "核心数据模型",
            "代表产品",
            "查询与索引能力",
            "核心优势",
            "主要局限与典型场景"
          ],
          "items": [
            {
              "name": "键值数据库 (Key-Value)",
              "values": [
                "哈希表 Key-Value 键值对（Value 对库透明不可见）",
                "Redis、Memcached、Riak、BerkeleyDB、SimpleDB",
                "仅支持按 Key 精确存取，条件查询与范围扫描弱",
                "扩展性与灵活性好，大量高并发读写性能极高",
                "无法存储复杂结构化关联；适合会话缓存、购物车、配置与排行榜"
              ]
            },
            {
              "name": "列族数据库 (Column-Family)",
              "values": [
                "行键 + 列族 + 列限定符 + 时间戳多维稀疏表",
                "HBase、BigTable、Cassandra、Hypertable、PNUTS",
                "支持按 RowKey 单点查询与区间扫描，列族内压缩率高",
                "查找速度快、横向扩展性强、适合分布式海量存储管理",
                "功能相对简单，大都不支持跨行强事务；适合海量宽表与日志详单"
              ]
            },
            {
              "name": "文档数据库 (Document)",
              "values": [
                "无固定模式的嵌套版本化文档（JSON / BSON / XML）",
                "MongoDB、CouchDB、RavenDB、Couchbase",
                "既可按 Key 索引，也可针对文档内部字段建立二级索引",
                "读写性能好、模式灵活、数据结构表达力强且复杂度低",
                "缺乏跨产品统一的查询语法；适合半结构化内容管理与历史订单归档"
              ]
            },
            {
              "name": "图数据库 (Graph)",
              "values": [
                "基于图论的顶点（Vertex）、有向边（Edge）与属性模型",
                "Neo4j、OrientDB、InfiniteGraph、InfoGrid、GraphDB",
                "擅长多跳图遍历与复杂路径算法，部分兼容 ACID（如 Neo4j）",
                "高度关联实体关系处理效率远超多表 JOIN，灵活性高",
                "架构复杂、超大规模分布式切分受限；适合社交网络、风控图谱与推荐"
              ]
            }
          ]
        },
        {
          "chapterId": "ch5",
          "title": "传统关系数据库 vs HBase vs 通用 NoSQL 综合对比",
          "dimensions": [
            "理论基础与数据模式",
            "存储结构与索引机制",
            "事务与一致性模型",
            "扩展性与可用性",
            "代表系统与适用场景"
          ],
          "items": [
            {
              "name": "传统关系数据库 (RDBMS)",
              "values": [
                "完备的关系代数理论，严格预定义二维表 Schema 与主外键约束",
                "面向行存储（NSM），支持丰富 B+ 树多列索引与复杂多表 JOIN",
                "严格遵循 ACID 四性，保障强一致性与实体/参照完整性",
                "纵向扩展受限、横向分库分表难；一致性优先下大规模可用性较弱",
                "MySQL、Oracle、PostgreSQL；银行账务、ERP 与强事务 OLTP"
              ]
            },
            {
              "name": "分布式列族库 (HBase)",
              "values": [
                "无固定模式，数据存为未解释字节数组，动态扩展列限定符",
                "按列族分离存储（借鉴 DSM），仅保留 RowKey 字典序唯一索引",
                "不支持跨行事务，保证行级原子性与多版本时间戳（CP 原则）",
                "依托 Region 自动分裂与 HDFS 存储，轻松线性扩展至数千节点",
                "Apache HBase、Google BigTable；十亿行级实时随机读写与宽表检索"
              ]
            },
            {
              "name": "通用 NoSQL 数据库",
              "values": [
                "无统一数学理论与行业标准（无统一 SQL），模式自由灵活",
                "依类型采用哈希、文档或图存储，简单查询快而复杂分析较弱",
                "多放松 ACID 约束而遵循 BASE 模型，支持可调或最终一致性",
                "原生面向廉价服务器横向扩展设计，多数系统具备极高可用性",
                "Redis、MongoDB、Cassandra、Neo4j；Web 2.0 高并发缓存与非结构化数据"
              ]
            }
          ]
        },
        {
          "chapterId": "ch6",
          "title": "自建数据库 vs 云数据库（以 UMP / 腾讯云为例）对比",
          "dimensions": [
            "初期投入与获取速度",
            "容灾备份与运维成本",
            "扩展性与资源利用率",
            "安全隔离与适用对象"
          ],
          "items": [
            {
              "name": "传统自建数据库",
              "values": [
                "需自建机房、采购服务器与软件授权，安装调试周期长、初期投入高",
                "需自配双机容灾与备份脚本，聘请专职 DBA 团队 7×24h 排障维护",
                "容量受本地硬件上限制约，高峰扩容慢、低谷设备闲置导致利用率低",
                "物理环境自控，适合资金雄厚且核心数据高度涉密的大型企业自用"
              ]
            },
            {
              "name": "云数据库 (DBaaS)",
              "values": [
                "零硬件前期投入，按需租赁购买即刻可用，兼容 MySQL 等协议零改造迁移",
                "平台自动提供双主/多副本容灾、多时间点自动备份及 7×24h 专业运维",
                "多租户共享资源池，支持分钟级在线平滑扩缩容（如愚公系统），利用率高",
                "通过 cgroup、Proxy QPS 限流、SSL 与 IP 白名单隔离，适配弹性业务与中小企业"
              ]
            }
          ]
        },
        {
          "chapterId": "ch3",
          "title": "HDFS 与 GFS 及传统本地文件系统对比",
          "dimensions": [
            "部署规模与硬件假设",
            "数据块大小",
            "容错与冗余机制",
            "典型读写模式",
            "元数据管理与一致性"
          ],
          "items": [
            {
              "name": "传统本地文件系统 (ext4/NTFS)",
              "values": [
                "单机磁盘，假定硬件故障率低",
                "通常 4 KB",
                "依赖单机 RAID/定期备份",
                "低延迟随机读写、原地修改",
                "本地 inode，严格 POSIX 一致"
              ]
            },
            {
              "name": "Google GFS",
              "values": [
                "大规模廉价集群，故障视为常态",
                "默认 64 MB",
                "默认 3 副本 + 校验和自动修复",
                "大文件追加写、高吞吐流式读",
                "单 Master，支持多客户端并发追加"
              ]
            },
            {
              "name": "Hadoop HDFS",
              "values": [
                "开源分布式集群，面向廉价 x86 节点",
                "教材默认 64 MB，Hadoop 3.x 为 128 MB",
                "默认 3 副本（3.x 可选纠删码 EC）",
                "一次写入、多次流式读取（WORM）",
                "NameNode 内存维护命名空间，不支持随机改写"
              ]
            }
          ]
        },
        {
          "chapterId": "ch4",
          "title": "HBase 与传统关系数据库及 HDFS 对比",
          "dimensions": [
            "数据模型",
            "读写延迟与模式",
            "事务与 SQL 支持",
            "水平扩展方式",
            "最典型适用场景"
          ],
          "items": [
            {
              "name": "关系数据库 (MySQL)",
              "values": [
                "固定 Schema 二维关系表",
                "毫秒级低延迟随机读写",
                "完整 ACID 事务 + 标准 SQL / JOIN",
                "垂直扩容为主，分库分表复杂",
                "订单交易、账本结算、核心 ERP"
              ]
            },
            {
              "name": "分布式文件系统 (HDFS)",
              "values": [
                "非结构化/任意字节文件目录树",
                "高吞吐批式流读，不支持随机改写",
                "无事务、无索引、无 SQL",
                "横向增加 DataNode 线性扩展",
                "原始日志归档、数仓底层、离线批处理"
              ]
            },
            {
              "name": "HBase (依托 HDFS)",
              "values": [
                "稀疏多维列族表（RowKey+列+时间戳）",
                "毫秒级点查与批量 Range Scan",
                "仅支持单行原子性，无原生 SQL/JOIN",
                "按 RowKey 分裂 Region 自动均衡扩容",
                "海量宽表、时序监控、消息与画像实时检索"
              ]
            }
          ]
        }
      ],
      "labs": [
        {
          "chapterId": "ch3",
          "labId": "实验2",
          "title": "熟悉常用的HDFS操作",
          "goal": "理解 HDFS 在 Hadoop 体系中的角色，熟练使用 hadoop fs Shell 命令及 FileSystem/FSDataInputStream 等 Java API 完成文件上传、下载、查看、合并与过滤操作。",
          "commands": [
            "# 启动 HDFS 守护进程并创建目录",
            "start-dfs.sh",
            "hadoop fs -mkdir -p /user/hadoop/input",
            "# 上传本地文本文件并查看目录与内容",
            "hadoop fs -put ./student_scores.txt /user/hadoop/input/",
            "hadoop fs -ls /user/hadoop/input",
            "hadoop fs -cat /user/hadoop/input/student_scores.txt",
            "hadoop fs -get /user/hadoop/input/student_scores.txt ./download.txt",
            "hadoop fs -getmerge /user/hadoop/input ./merged_scores.txt",
            "hadoop fs -rm /user/hadoop/input/student_scores.txt"
          ]
        },
        {
          "chapterId": "ch4",
          "labId": "实验3",
          "title": "熟悉常用的HBase操作",
          "goal": "掌握 HBase 集群启停及 HBase Shell 常用 DDL/DML 指令（建表、插入、单点 Get、全表 Scan、统计与删表），并能基于 Java API 完成表结构转换与单元格增删改查。",
          "commands": [
            "# 启动 HBase 集群并进入交互式 Shell",
            "start-hbase.sh",
            "hbase shell",
            "create 'student', 'score'",
            "put 'student', 'zhangsan', 'score:English', '69'",
            "put 'student', 'zhangsan', 'score:Math', '86'",
            "scan 'student'",
            "get 'student', 'zhangsan', {COLUMN => 'score:English'}",
            "describe 'student'",
            "count 'student'"
          ]
        },
        {
          "chapterId": "ch5",
          "labId": "实验4",
          "title": "NoSQL和关系数据库的操作比较",
          "goal": "针对同一份学生成绩数据，分别使用 MySQL、HBase、Redis 与 MongoDB 的 Shell 及 Java 客户端完成建表/写入、查询与更新操作，深入体会四类数据模型的差异。",
          "commands": [
            "# MySQL 与 Redis 键值对操作示例",
            "mysql -u root -p -e \"USE bigdata_lab; SELECT Computer FROM student WHERE Name='zhangsan';\"",
            "redis-cli HSET student.zhangsan English 69 Math 86 Computer 77",
            "redis-cli HGETALL student.zhangsan",
            "redis-cli HGET student.zhangsan Computer",
            "# MongoDB 文档集合插入、投影查询与更新",
            "mongosh --eval \"use bigdata_lab; db.student.insertOne({name:'zhangsan', score:{English:69, Math:86, Computer:77}})\"",
            "mongosh --eval \"use bigdata_lab; db.student.find({name:'zhangsan'}, {score:1, _id:0})\"",
            "mongosh --eval \"use bigdata_lab; db.student.updateOne({name:'lisi'}, {$set:{'score.Math':95}})\""
          ]
        }
      ],
      "quizzes": [
        {
          "chapterId": "ch3",
          "question": "HDFS 采用远大于传统操作系统磁盘块的数据块设计，其最核心的设计目的不包括以下哪一项？",
          "options": [
            "最小化磁盘寻道与数据块定位的寻址时间占比",
            "减少集群总块数以降低 NameNode 内存元数据开销",
            "把大文件切分并分散至多个 DataNode 实现分布式存储与并发读写",
            "让海量几 KB 级别的小文件合并保存在 NameNode 内存中直接计算"
          ],
          "answerIndex": 3,
          "explanation": "大块设计可分摊寻址开销、简化存储管理并减轻 NameNode 元数据压力；但每个文件、目录和块在 NameNode 中均约占 150 字节元数据，海量小文件反而会耗尽 NameNode 内存。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch3",
          "question": "关于 HDFS 中 SecondaryNameNode（第二名称节点）的功能定位，下列哪项表述符合其设计原理？",
          "options": [
            "它是 NameNode 的实时热备份节点，NameNode 宕机后可毫秒级自动接管服务",
            "它定期拉取 NameNode 的 FsImage 与 EditLog 合并生成 FsImage.ckpt，起“检查点”作用",
            "它直接存储 DataNode 上的物理数据块副本，负责跨机架副本恢复",
            "客户端每次写入数据前都必须先由 SecondaryNameNode 分配目标 DataNode 列表"
          ],
          "answerIndex": 1,
          "explanation": "SecondaryNameNode 通过通知 NameNode 切换 EditLog.new 并合并 FsImage 与 EditLog 来压缩日志、缩短重启时间，但它无法同步切换期间的新增操作，不能替代 NameNode 作为热备份。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch3",
          "question": "按照教材所述的 HDFS 默认机架感知三副本放置策略（写操作从集群内部节点发起），三个副本的位置分布应为？",
          "options": [
            "全部 3 个副本均放置在同一机架的同一台 DataNode 上",
            "3 个副本强制分散在 3 个互不相同的机架中",
            "第 1 副本置于本地节点，第 2 副本置于不同机架节点，第 3 副本置于与第 1 副本同机架的另一节点",
            "第 1 副本置于 NameNode 所在主机，其余 2 个副本随机分布"
          ],
          "answerIndex": 2,
          "explanation": "两个副本位于同一机架不同节点、第 3 个副本位于另一机架，既保证了单个机架断电或交换机故障时数据仍可恢复，又减少了跨机架写传输带宽消耗。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch4",
          "question": "在 HBase 的逻辑数据模型与物理存储视图中，一个单元格（Cell）由哪四维坐标唯一定位，且空值如何处理？",
          "options": [
            "〈表名, 主键, 外键, 视图名〉；空值以 NULL 占位符写入磁盘",
            "〈行键, 列族, 列限定符, 时间戳〉；物理视图中空单元格根本不予存储",
            "〈命名空间, 块编号, 偏移量, 校验和〉；空值单独存放在独立索引表",
            "〈数据库, 数据表, 行号, 列号〉；空值与非空值等长补零对齐存储"
          ],
          "answerIndex": 1,
          "explanation": "HBase 是稀疏多维排序映射表，通过〈行键, 列族, 列限定符, 时间戳〉定位 byte[] 值；物理存储按列族分离，未赋值的空列不会占用任何物理存储空间。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch4",
          "question": "在教材阐述的 HBase 经典三层结构 Region 定位流程中，客户端在本地缓存未命中时依次访问的顺序是？",
          "options": [
            "HMaster -> HDFS NameNode -> 用户 RegionServer",
            "ZooKeeper 文件 -> -ROOT- 表 -> .META. 表 -> 用户数据表所在 RegionServer",
            ".META. 表 -> -ROOT- 表 -> ZooKeeper 文件 -> HMaster",
            "HLog 预写日志 -> MemStore -> StoreFile -> HMaster"
          ],
          "answerIndex": 1,
          "explanation": "客户端先读 ZooKeeper 获取不可分裂的 -ROOT- 表地址，再查 -ROOT- 表找到 .META. 表对应分区，最后从 .META. 表获得用户 Region 所在 RegionServer 地址并直连读写。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch4",
          "question": "关于 HBase RegionServer 内部存储与 HLog（WAL）容错机制，下列哪项说法是正确的？",
          "options": [
            "写入数据时直接随机覆盖 HDFS 上已有的 HFile 文件，无需内存缓冲",
            "每个 Region 独立维护一个专属的 HLog 文件以避免宕机拆分",
            "数据先写入同一 RegionServer 共用的 HLog 与 MemStore，MemStore 满后 Flush 为不可变 StoreFile（HFile）",
            "MemStore 中的数据即使在 RegionServer 宕机后也不会丢失，无需任何日志重放"
          ],
          "answerIndex": 2,
          "explanation": "同一 RegionServer 上所有 Region 共用单个 HLog 顺序追加以减少磁盘寻址；节点故障时 Master 按 Region 拆分遗留 HLog 并交由新 RegionServer 重放恢复未刷盘的 MemStore 数据。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch5",
          "question": "在四大类 NoSQL 数据库中，若业务需要针对半结构化 JSON/BSON 数据内部嵌套字段建立二级索引并灵活检索，最契合的类型及代表产品是？",
          "options": [
            "键值数据库（Memcached）",
            "文档数据库（MongoDB / CouchDB）",
            "图数据库（Neo4j）",
            "传统行式关系数据库（SQL Server）"
          ],
          "answerIndex": 1,
          "explanation": "键值数据库的 Value 对数据库透明不可见，无法基于内容建索引；文档数据库不仅能按 Key 定位，还能解析文档结构并基于内部字段构建索引和复杂查询。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch5",
          "question": "根据 CAP 定理与 BASE 理论，以下关于典型数据库产品设计取舍的对应关系，哪一项是正确的？",
          "options": [
            "MySQL 与 PostgreSQL 单机事务型设计属于 AP 架构，放弃强一致性",
            "HBase、BigTable 与 Neo4j 选择 CP 架构，分区时优先保证一致性",
            "Dynamo 与 Cassandra 选择 CA 架构，禁止跨节点网络分区",
            "BASE 理论中的“软状态”要求系统任何时刻均保持强同步无滞后"
          ],
          "answerIndex": 1,
          "explanation": "传统单机关系数据库属 CA（放弃 P）；HBase、BigTable、Neo4j 等属 CP（分区时宁可等待同步或暂停部分服务）；Dynamo、Cassandra 属 AP，依托软状态允许短暂异步滞后最终达到一致。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch5",
          "question": "关于最终一致性（Eventual Consistency）的五种细分变体，若“进程 A 更新某数据项后，进程 A 自己后续的读取绝不会看到更新前的旧值”，这被称为？",
          "options": [
            "单调写一致性（Monotonic Write）",
            "会话一致性之外的强一致性",
            "读己之所写一致性（Read-Your-Writes）",
            "硬状态事务隔离性（Isolation）"
          ],
          "answerIndex": 2,
          "explanation": "“读己之所写”一致性是因果一致性的特例，保证同一进程执行更新后自己总能读到最新写入值；而单调写一致性仅保证来自同一进程的写操作按序执行。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch5",
          "question": "面对传统关系数据库与 NoSQL 各自的局限，NewSQL 数据库（如 Google Spanner、VoltDB）最核心的共性特征是什么？",
          "options": [
            "完全摒弃 SQL 接口与关系数据模型，改用纯图遍历引擎",
            "既具备 NoSQL 对海量数据的分布式横向扩展能力，又支持关系模型、SQL 接口与 ACID 事务",
            "仅运行在单台物理机内存中，彻底放弃多节点容错与持久性",
            "强迫用户手动编写 MapReduce 作业替代一切单表主键查询"
          ],
          "answerIndex": 1,
          "explanation": "NewSQL 旨在融合传统关系数据库（OldSQL）的 ACID 强事务、关系模型及 SQL 生态，与 NoSQL 的高并发、分布式横向扩展能力。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch6",
          "question": "在阿里巴巴云数据库 UMP 系统中，为避免双主架构下“刚写入主库的数据尚未同步到从库就被读走”的延迟问题，采取了哪项工程策略？",
          "options": [
            "完全禁用所有从库的读服务，所有查询永久只走主库",
            "每次写操作后开启计时器，300 ms 内的后续读请求强制路由至主库执行",
            "要求客户端自行向 ZooKeeper 申请分布式读锁后再读取从库",
            "每次写入后暂停业务并由愚公系统全量重建从库实例"
          ],
          "answerIndex": 1,
          "explanation": "UMP 在写操作发生后开启计时器（默认 300 ms），窗口期内的读请求由 Proxy 强制转发至主库，窗口期外再均衡分发至主从库实现透明读写分离。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch6",
          "question": "在 UMP 云数据库系统架构中，负责“运行 Mnesia 存储系统元数据与路由表，并在主库故障时由 ZooKeeper 选主后协调主从切换”的组件，以及实现“多租户共享同一物理机进程级 CPU/内存/IOPS 隔离”的技术分别是？",
          "options": [
            "Agent 服务器；SSL 加密协议",
            "Controller 服务器；Linux cgroup",
            "LVS 调度器；IP 白名单机制",
            "日志分析服务器；RRDtool 统计"
          ],
          "answerIndex": 1,
          "explanation": "Controller 服务器依托 Mnesia 维护元数据与路由表并由 ZooKeeper 选出总管；物理机内多 MySQL 实例共存时采用 cgroup 限制进程组资源，而多用户共享同实例时在 Proxy 端限制 QPS。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch3",
          "difficulty": "进阶",
          "question": "关于 HDFS 写入流水线（Pipeline）与容错机制，以下描述正确的是？",
          "options": [
            "客户端需要同时向 3 台 DataNode 各自上传一份完整文件数据，占用 3 倍客户端出口带宽",
            "NameNode 在磁盘上永久保存“数据块到具体 DataNode IP”的静态映射表，重启后无需 DataNode 上报",
            "客户端仅将 64KB 数据包推给首节点 DataNode，再沿流水线转发，确认 ACK 沿逆向回传",
            "若读取某数据块时 CRC 校验失败，HDFS 会直接删除整个文件并停止服务"
          ],
          "answerIndex": 2,
          "explanation": "HDFS 写入采用流水线接力复制以节省客户端带宽；Block 位置映射由 DataNode 启动后通过 BlockReport 动态重建；读到坏块会自动改读其他健康副本并标记修复。"
        },
        {
          "chapterId": "ch3",
          "difficulty": "综合",
          "question": "如果一个 HDFS 集群长期存放 1 亿个大小为 2 KB 的小文件，最先出现瓶颈的资源通常是？",
          "options": [
            "DataNode 的总磁盘空间被迅速耗尽（每个文件都强制占满 128 MB 物理空间）",
            "NameNode 的内存被海量文件/目录/块元数据对象耗尽",
            "SecondaryNameNode 的 GPU 显存不足",
            "网络交换机不支持传输小于 4 KB 的 TCP 包"
          ],
          "answerIndex": 1,
          "explanation": "物理磁盘仍按实际文件大小占用空间，不会强制浪费 128 MB 磁盘；但每个文件、目录及块元数据约占 NameNode 150 字节内存，海量小文件极易撑爆 NameNode 内存。"
        },
        {
          "chapterId": "ch4",
          "difficulty": "进阶",
          "question": "在 HBase 写入与删除数据过程中，以下关于 MemStore、StoreFile 与墓碑标记的描述正确的是？",
          "options": [
            "执行 Delete 操作后会立刻物理擦除 HDFS 上对应 HFile 中的旧字节",
            "新写入的数据必须先顺序写入 HLog（WAL），再写入内存中的 MemStore，写满后刷盘生成不可变 StoreFile",
            "为了提升查询速度，建议每张 HBase 表尽量划分 20 个以上独立列族",
            "HBase 原生支持跨多张表的多行 ACID 强事务与复杂 SQL JOIN"
          ],
          "answerIndex": 1,
          "explanation": "HBase 基于 LSM-Tree 思路先写 HLog 保障故障恢复，再写 MemStore 并异步 Flush 为不可变 HFile；删除仅写 Tombstone 墓碑标记，待 Major Compaction 时物理清理；列族一般建议不超过 2–3 个。"
        },
        {
          "chapterId": "ch4",
          "difficulty": "基础",
          "question": "当 HBase 中的 HMaster 短暂宕机重启时，对集群正在进行的业务影响是？",
          "options": [
            "所有用户的 Get/Put/Scan 读写请求立即全部失败中断",
            "底层 HDFS 中的全部 HFile 数据会被清空",
            "只要 ZooKeeper 与 RegionServer 正常，已有表的正常读写不受中断，仅暂停建表、删表及迁移等管理操作",
            "所有 Region 自动合并回单台服务器"
          ],
          "answerIndex": 2,
          "explanation": "HMaster 不处于实际数据读写路径上，客户端通过缓存和 ZooKeeper/Meta 直连 RegionServer，因此 HMaster 短时故障不影响已有表的数据读写。"
        },
        {
          "chapterId": "ch5",
          "difficulty": "综合",
          "question": "某用户刚在个人设置页修改了昵称，紧接着刷新页面却又看到旧昵称。这说明系统违背了哪一种最终一致性变体？",
          "options": [
            "单调写一致性（Monotonic Writes）",
            "读己之所写一致性（Read-Your-Writes Consistency）",
            "强线性一致性中的磁盘校验",
            "图数据库 ACID 原子性"
          ],
          "answerIndex": 1,
          "explanation": "用户写入新值后自己立刻读取却看到了旧版本，属于典型的“读己之所写”缺失；工程上常通过写后短时间强制读主库来保障该语义。"
        },
        {
          "chapterId": "ch6",
          "difficulty": "基础",
          "question": "以下关于云数据库与传统关系数据库、NoSQL 数据库关系的说法，正确的是？",
          "options": [
            "云数据库提出了一种与关系模型和键值模型完全不同的全新数据模型",
            "云数据库是一种服务化交付与部署形态，底层既可以承载关系数据库，也可以承载 NoSQL 数据库",
            "使用云数据库意味着所有网络安全责任完全由云厂商承担，用户无需设置白名单与权限",
            "云数据库只能部署在公有云上，不支持单主备高可用形态"
          ],
          "answerIndex": 1,
          "explanation": "云数据库的核心创新在于“DBaaS 服务化与弹性虚拟化交付”，底层完全可以采用 MySQL/SQL Server 等关系模型或 MongoDB/Redis 等非关系模型。"
        },
        {
          "chapterId": "ch6",
          "difficulty": "进阶",
          "question": "在阿里 UMP 云数据库系统中，为什么会在写操作后的 300ms 时间窗口内将读请求强制路由至主库？",
          "options": [
            "主库 CPU 性能永远是所有从库总和的 10 倍",
            "为防止异步主从复制尚未同步完成导致的短时脏旧读，保障读写分离体验",
            "因为 Proxy 无法解析 SELECT 查询语句",
            "用于每隔 300ms 自动清空一次 Mnesia 元数据表"
          ],
          "answerIndex": 1,
          "explanation": "双主/主从采用异步复制，写入后极短时间内从库可能尚未追平最新日志；强制 300ms 内读走主库能以极小代价消除“刚改完刷新却没生效”的问题。"
        },
        {
          "chapterId": "ch6",
          "difficulty": "综合",
          "question": "在阿里 UMP 多租户共享宿主机场景下，主要依靠哪两项机制避免个别租户突发流量拖垮同机其他租户？",
          "options": [
            "人工重启物理机与禁用 SQL 语法",
            "Linux cgroup 资源隔离与 Proxy 层 QPS 限流",
            "将所有租户数据合并到同一张无索引大表中",
            "关闭 SSL 加密传输以释放内存"
          ],
          "answerIndex": 1,
          "explanation": "UMP 结合底层操作系统 cgroup（限制 CPU/内存/磁盘 IO）与 Proxy 层的 QPS 限流实现多租户资源隔离，辅以 SSL、白名单和高危 SQL 拦截保障安全。"
        }
      ]
    },
    {
      "id": "M3",
      "isPlaceholder": false,
      "title": "离线批处理与数据仓库",
      "summary": "系统讲授大数据离线计算与分析技术栈：从 MapReduce 分而治之批处理模型、HDFS HA/联邦与 YARN 统一调度，到 Hive/Impala 数据仓库与交互式分析，再到 Spark 内存弹性分布式计算（RDD 与 DAG）。",
      "infographic": "modules/M3_batch/images/M3_infographic.svg",
      "gallery": [],
      "slides": [
        {
          "title": "第三篇：MapReduce、YARN、Hive 数仓与 Spark 内存计算（第7至10章）",
          "pdf": "modules/M3_batch/M3_slides.pdf",
          "pptx": "modules/M3_batch/M3_slides.pptx"
        }
      ],
      "aiMedia": [],
      "chapters": [
        {
          "id": "ch7",
          "name": "第7章 MapReduce",
          "overview": "针对单机与传统顺序程序难以处理 TB 级以上海量数据的瓶颈，深入剖析“分而治之”并行编程模型，完整拆解数据本地化、Map-Shuffle-Reduce 流程、Combiner 预聚合及关系与矩阵运算应用。",
          "keyPoints": [
            {
              "title": "分而治之与本地计算",
              "summary": "将大数据集拆分为独立分片并行处理，遵循“计算向数据靠拢”原则，尽量在数据节点运行 Map 任务，减少海量数据跨网搬移。",
              "detail": "MapReduce 的核心哲学是“移动计算比移动数据更划算”（Data Locality）。在 TB/PB 级数据规模下，把海量原始文件通过网络拉到远端计算节点会导致交换机严重拥塞；因此 JobTracker/ResourceManager 会优先把 Map 任务直接调度到存有对应 HDFS 数据块副本的 DataNode（或同机架节点）上就近执行，通过“拆分成独立子任务并行映射 → 归并汇总”把复杂分布式编程简化为两个纯函数。",
              "example": "例如统计 1 TB 文本词频：直接按 128MB 切分成约 8000 个切片，由集群节点各自在本地磁盘读取并输出局部词频，网络传输量骤降为汇总后的少量键值对。",
              "pitfall": "注意 MapReduce 只适合批处理、高吞吐、离线容忍分钟级以上延迟的任务，并不适合实时流式毫秒响应或需要高频内存迭代的机器学习算法。"
            },
            {
              "title": "核心洗牌与归并机制",
              "summary": "Shuffle 连接 Map 与 Reduce，涵盖 Map 端 100MB 缓存按 80% 溢写（分区、排序、合并）及 Reduce 端拉取与多路归并。",
              "detail": "Shuffle（洗牌）是连接 Map 端和 Reduce 端、决定 MapReduce 性能的核心阶段。在 Map 端：输出先写入默认 100MB 环形内存缓冲区，达到 80% 阈值后后台溢写（Spill）到磁盘，期间执行 Partition（分区）、Sort（按键排序）以及可选的 Combine（预聚合），最后将多个溢写文件归并为一个按分区有序的文件。在 Reduce 端：并行通过 HTTP 从各个 Map 节点拉取（Fetch）对应分区数据，经归并排序（Merge）后按相同 Key 聚合成 <key, Iterable<value>> 喂给 Reduce。",
              "example": "以 WordCount 为例：Map 输出 (\"big\",1), (\"data\",1), (\"big\",1) → 溢写排序归并为 (\"big\",[1,1]), (\"data\",[1]) → 按 hash(key) % numReducers 路由给同一 Reducer 保证相同单词必然落到同一节点汇总。",
              "pitfall": "MapReduce 每一轮计算结束的中间结果都要落盘到 HDFS 或本地磁盘，这也是多轮迭代任务（如 PageRank、K-Means）下 MapReduce 远慢于 Spark 的根本原因。"
            },
            {
              "title": "Map 与 Reduce 键值映射模型",
              "summary": "开发者只需编写处理键值对的 Map 与 Reduce 函数，分布式存储、任务调度、负载均衡、容错及网络通信均由框架自动完成。",
              "detail": "MapReduce 用严格的键值对数据流统一表达所有并行任务：map(k1, v1) -> list(k2, v2) 与 reduce(k2, list(v2)) -> list(k3, v3)。框架内部自动完成并发线程管理、数据分片、网络传输、按键分组和失败任务重算，开发者只需关注业务逻辑如何从输入行提取 <k2, v2> 以及如何对相同 k2 的值集合进行归约。",
              "example": "WordCount 核心伪逻辑如右图所示：输入是 <字节偏移量, 行文本>，输出是 <单词, 总出现次数>。",
              "pitfall": "切勿误以为 Reduce 任务数量永远只能是 1 个——Reducer 数量可通过 job.setNumReduceTasks(n) 设置（设为 0 时表示仅执行 Map 阶段，直接把结果写入 HDFS，无 Shuffle 开销）。",
              "code": "map(offset, line):\n  for word in line.split():\n    emit(word, 1)\n\nreduce(word, counts):\n  emit(word, sum(counts))"
            },
            {
              "title": "逻辑切分与完整执行阶段",
              "summary": "InputFormat 校验并逻辑切分 InputSplit，RecordReader 转为键值对交 Map 处理，经 Shuffle 整理后写回 HDFS。",
              "detail": "完整作业运行经历五大有序阶段：① InputFormat 对 HDFS 文件执行逻辑切分生成 InputSplit（每个 Split 对应一个 Map 任务，且默认大小近似 HDFS Block 以保本地性）；② Map 阶段读取记录并输出中间 KV；③ Shuffle 阶段完成分区、排序、溢写与跨节点拉取归并；④ Reduce 阶段聚合计算；⑤ OutputFormat 将最终结果以 part-r-00000 等文件写入 HDFS 输出目录。",
              "example": "若某个 HDFS 输出目录在作业提交前已存在，MapReduce 会默认直接抛 FileAlreadyExistsException 终止作业，以防误覆盖历史计算结果。",
              "pitfall": "InputSplit 是逻辑切片（仅记录文件路径、起始偏移和长度），而 Block 是物理存储块；Map 数量由 Split 数量决定，并非直接等于文件个数。"
            },
            {
              "title": "Combiner 本地预聚合优化",
              "summary": "在 Map 端溢写或归并阶段对相同键的值提前聚合以削减网络带宽，但前提是绝不能改变 Reduce 任务的最终计算语义。",
              "detail": "Combiner 本质上是运行在 Map 节点本地的“微型 Reducer”，它在 Map 溢写或归并阶段先对相同 Key 的值做一次局部聚合，极大压缩网络传输给 Reduce 端的数据量。但 Combiner 的启用必须满足严格数学前提：运算必须满足结合律与交换律，且输出键值类型与 Reduce 输入一致；同时框架不保证 Combiner 一定执行（可能执行 0 次、1 次或多次），因此业务逻辑不能依赖 Combiner 的副作用。",
              "example": "求总和（SUM）、最大值（MAX）、最小值（MIN）、计数（COUNT）可以直接用 Combiner；求平均值（AVG）不能直接把 Reduce 当 Combiner（因为 avg(avg(1,2), 3) != avg(1,2,3)），而需改传 (局部和, 局部个数)。",
              "pitfall": "考试最高频陷阱之一：“Combiner 可以直接用于求平均值的 Reduce 函数吗？”——答案是不能！必须保留分子与分母二元组做可合并聚合。"
            },
            {
              "title": "关系代数与矩阵运算应用",
              "summary": "除词频统计外，MapReduce 还广泛用于关系选择、投影、集合运算、自然连接与分组聚合，以及分条矩阵-向量与矩阵乘法。",
              "detail": "虽然 MapReduce 语法偏底层，但几乎所有经典数据代数操作都能改写成 MapReduce 任务：关系代数的选择（WHERE）只需 Map 过滤、投影（SELECT）只需 Map 裁剪字段；并/交/差/分组聚合借助 Shuffle 按 Key 分组即可完成；自然连接（JOIN）通过将两表按连接键打标签（Reduce-side Join）或把小表加载进内存（Map-side Join）实现；矩阵乘法则按结果矩阵坐标 (i, k) 作为中间 Key 汇聚对应行列元素求和。",
              "example": "过滤 age > 25 且仅取 name 列只需 Map-only 作业（Reducer 数为 0），无需任何跨节点 Shuffle 网络通信，效率极高。",
              "pitfall": "在多表关联时若大表遇到倾斜键（例如大量 user_id = NULL 的脏数据），会导致单个 Reducer 收到远超其他节点的数据发生长尾甚至 OOM，称为“数据倾斜”。"
            }
          ]
        },
        {
          "id": "ch8",
          "name": "第8章 Hadoop再探讨",
          "overview": "面向 Hadoop 1.0 存在单点故障、命名空间受限及 JobTracker 负载过重等架构缺陷，系统讲解 HDFS HA 热备份与联邦扩展、YARN 三组件资源调度拆分及 Pig、Tez、Kafka 生态协同。",
          "keyPoints": [
            {
              "title": "高可用双活备份与联邦",
              "summary": "HDFS 2.0 设置 Active/Standby 双名称节点，依托共享存储（NFS/QJM/ZooKeeper）同步状态防单点故障；联邦通过多命名空间横向扩容。",
              "detail": "Hadoop 1.0 最大短板是单 NameNode 带来“单点故障（SPOF）”与“单机内存容量天花板”。Hadoop 2.0 引入两项独立又互补的机制：HDFS HA（高可用）通过 Active/Standby 双 NameNode 共享 EditLog（通常基于 Quorum Journal Manager + ZooKeeper Failover Controller 自动选主），解决宕机单点风险；HDFS Federation（联邦）则允许集群部署多个相互独立的 NameNode，各自管理不同命名空间目录树并共享底层同一组 DataNode 存储池，突破单机内存元数据上限。",
              "example": "大型互联网集群可配置 Namespace-A（日志业务）、Namespace-B（交易数仓），每个 Namespace 内部再配一对 Active/Standby NameNode 实现 HA，同时把数据统一存进底层 DataNode 集群池。",
              "pitfall": "务必区分 HA 与 Federation 的目的：HA 解决的是“单点故障高可用”（主备切换），Federation 解决的是“命名空间内存瓶颈与业务隔离”（多命名空间横向扩展），二者不是替代关系。"
            },
            {
              "title": "YARN三组件解耦调度",
              "summary": "拆分原 JobTracker 职责：ResourceManager 管全局资源，ApplicationMaster 管单应用调度与容错，NodeManager 管单节点容器。",
              "detail": "YARN（Yet Another Resource Negotiator）遵循“分权解耦”理念，将 Hadoop 1.0 中臃肿的 JobTracker 拆成全局资源管理与作业级任务调度两层：全局 ResourceManager（RM） 只管集群整体资源分配（内置 Scheduler 调度器与 ApplicationsManager）；每个节点上的 NodeManager（NM） 负责本机 CPU/内存汇报与 Container 容器启停监控；而每个提交的作业会启动专属的 ApplicationMaster（AM），向 RM 申请资源并直接指挥 NM 执行具体任务与容错。",
              "example": "提交一个 Spark 作业时，RM 先在某台 NM 上拉起一个 Spark 的 ApplicationMaster；随后该 AM 自行向 RM 申请更多 Executor 容器，RM 完全不关心 Spark 内部 DAG 如何切分。",
              "pitfall": "ResourceManager 内部只关心资源量（如 4 vCore、8 GB 内存）而不跟踪每个具体 Task 的进度或重试——单个 Task 失败由该作业自己的 ApplicationMaster 负责重拉。"
            },
            {
              "title": "Hadoop 1.0 架构局限分析",
              "summary": "早期版本存在抽象层次低、表达受限、须手动管依赖、多轮迭代反复读写 HDFS 效率低、Reduce 须等 Map 全结束及仅支持离线批处理。",
              "detail": "Hadoop 1.0 由 JobTracker + TaskTracker 构成，在实际生产中暴露三大结构性缺陷：① 单点故障与扩展瓶颈：单个 JobTracker 同时承担资源分配、作业监控与任务调度，集群规模超过约 4000 节点即不堪重负；② 资源利用率低：强制静态划分为 Map Slot 与 Reduce Slot，Map 阶段完成后空闲的 Map Slot 无法借给 Reduce 使用；③ 架构僵化：只支持 MapReduce 单一框架，企业无法与 Spark/Flink/Storm 共享同一批硬件资源。",
              "example": "如果某集群配置 1000 个 Map Slot 和 200 个 Reduce Slot，在 Reduce 收尾阶段即便 1000 个 Map Slot 全部闲置，也只能干等 200 个 Reduce Slot 慢慢跑完。",
              "pitfall": "YARN 的核心突破就在于把“资源槽位 Slot”升级为“统一弹性容器 Container”，不再区分 Map/Reduce 专用槽，且可同时托管 MR、Spark、Tez、Flink 等多种引擎。"
            },
            {
              "title": "容器化动态资源与多框架",
              "summary": "YARN 以封装 CPU、内存与磁盘的容器替代固定 Map/Reduce 槽位，避免槽位闲置浪费，实现“一个集群多个框架”统一调度。",
              "detail": "YARN 中的 Container（容器） 是对集群多维计算资源的抽象封装（包含内存、vCore CPU 等配额，Hadoop 3.x 还支持 GPU 与 FPGA）。借助 Capacity Scheduler（容量调度器）和 Fair Scheduler（公平调度器），不同部门与作业队列可以按权重公平共享或抢占空闲资源，实现“一个集群、多套计算框架并行混部”，显著降低独立维护多套集群的运维与硬件成本。",
              "example": "离线报表队列夜间占满 90% 集群资源；白天交互式 Spark 查询提交后，Fair Scheduler 会在秒级内为其腾出配额，无需等夜间大作业全部结束。",
              "pitfall": "YARN 容器默认通过进程监控与 cgroup 限制资源，如果某个任务申请 2 GB 内存却实际消耗 3 GB，NodeManager 会主动 Kill 该容器并报 Container killed by YARN for exceeding memory limits。"
            },
            {
              "title": "Pig 数据流与 Tez 引擎优化",
              "summary": "Pig 将 Pig Latin 脚本自动编译为 MapReduce 简化 ETL；Tez 拆解 Map/Reduce 为元操作组装大 DAG，消除多余落盘步骤。",
              "detail": "在 MapReduce 生态演进中，Apache Pig 提供面向数据流的脚本语言 Pig Latin（适合 ETL 数据清洗管道，底层编译为 MR 或 Tez），降低了手写 Java MapReduce 的门槛；而 Apache Tez 则把多步链式 MapReduce 改造为单个 DAG（有向无环图）执行引擎，消除了“A → HDFS 落盘 → B → HDFS 落盘 → C”之间的反复写盘与作业重复启动开销，使 Hive 查询速度常提升数倍。",
              "example": "一个 3 表 JOIN 加 GROUP BY 的 SQL：传统 MR 需拆成 3 个独立串行 MR 作业落盘两次；Tez 将其编排为一个 DAG，中间数据直接通过网络管道流式传递给下游算子。",
              "pitfall": "注意 Tez 本身不是像 Spark 那样主打内存迭代的独立开发 API 框架，它更常作为 Hive / Pig 的底层高性能 DAG 执行引擎运行在 YARN 之上。"
            },
            {
              "title": "Kafka 分布式消息交换枢纽",
              "summary": "高吞吐分布式发布/订阅消息系统，兼顾在线低延迟与离线高吞吐，在企业大数据平台中统一接入异构系统并削峰填谷。",
              "detail": "Apache Kafka 是高吞吐、分布式的发布-订阅消息队列与事件流总线，在大数据架构中扮演“削峰填谷与系统解耦枢纽”。它按 Topic（主题）组织消息，每个 Topic 横向切分为多个有序的 Partition（分区）并分布到多台 Broker 节点；借助操作系统 PageCache、磁盘顺序追加写与 Linux sendfile 零拷贝技术，单集群即可支撑百万级 TPS 写入。消费者通过 Consumer Group（消费组）实现并行消费与广播，并用 Offset（偏移量）支持故障回溯重放。",
              "example": "大促秒杀流量峰值达每秒 10 万单时，Web 网关先异步写入 Kafka；下游 Flink 实时统计大屏、Hive 离线入湖、风控反欺诈三个系统以各自消费组独立订阅同一 Topic，互不拖累。",
              "pitfall": "Kafka 仅保证单个 Partition 内部消息严格有序，不保证跨多个 Partition 的全局严格有序；此外同一个 Partition 同一时刻最多只能被同一消费组里的一个消费者线程消费。"
            }
          ]
        },
        {
          "id": "ch9",
          "name": "第9章 数据仓库Hive与Impala",
          "overview": "解决传统关系数据库难以承载 PB 级异构数据及 MapReduce 编码门槛过高的问题，阐述 Hive 元数据映射、HiveQL 编译优化与高可用架构，并对比 Impala 内存 MPP 交互式查询引擎。",
          "keyPoints": [
            {
              "title": "数据仓库架构与类SQL",
              "summary": "Hive 自身不存储数据，而是依托 HDFS 存储与 MapReduce/Tez/Spark 执行，借助类 SQL 的 HiveQL 降低批处理分析门槛。",
              "detail": "Apache Hive 是构建在 Hadoop 之上的开源数据仓库工具，它通过 HiveQL（类 SQL） 让熟悉 SQL 的数据分析师无需编写 Java MapReduce 代码即可分析 PB 级静态结构化/半结构化数据。它的底层核心是将结构化“表定义（Schema）”保存在关系型 Metastore（如 MySQL）中，而真实表数据仍作为普通文件存放在 HDFS 上，采用“读时模式（Schema on Read）”——建表加载数据时不强校验每一行格式，查询读取时才按分隔符动态解析。",
              "example": "与传统 RDBMS 的“写时模式（Schema on Write）”相比，Hive 只需把日志文件 LOAD DATA 移动进 HDFS 对应目录即可完成入仓，导入 TB 级数据仅需秒级。",
              "pitfall": "Hive 并非在线事务数据库（OLTP）：它不适合高频单行增删改和毫秒级点查（即便支持有限 ACID 事务表，本质上仍面向 T+1 离线批处理 OLAP 分析）。"
            },
            {
              "title": "SQL编译优化与执行",
              "summary": "驱动模块用 Antlr 将 SQL 解析为抽象语法树（AST），依次转为查询块与操作树，经逻辑与物理优化后编译生成 MapReduce 计划。",
              "detail": "当你执行一条 HiveQL 语句时，Driver 驱动模块会经历五个核心步骤将其变成集群分布式任务：① 解析器（Parser）：借助 ANTLR 将 SQL 字符串转化为抽象语法树（AST）；② 语义分析器（Semantic Analyzer）：结合 Metastore 校验表/列/数据类型，生成逻辑查询块（QueryBlock）；③ 逻辑计划生成与优化器（Logical Plan & Optimizer）：执行谓词下推、列裁剪、合并小 MapJoin 等优化；④ 物理计划生成器（Physical Plan）：将逻辑算子编译为 MapReduce / Tez / Spark 的有向无环图作业；⑤ 执行引擎（Executor）：提交至 YARN 运行并汇总结果。",
              "example": "谓词下推优化示例：在 JOIN 前先把 WHERE dt=\"2026-12-01\" 过滤条件推到表扫描阶段，减少 90% 无关数据进入后续 Shuffle 网络传输。",
              "pitfall": "考试高频点：Hive 元数据（表名、列名、分区、HDFS 路径）并不存在 HDFS 里，而是存在外部关系数据库 Metastore（默认 Derby 仅限单连接，生产必换 MySQL/PostgreSQL）。"
            },
            {
              "title": "Hive 三大模块与访问接口",
              "summary": "由用户接口（CLI/Beeline、HWI、JDBC、ODBC、Thrift）、驱动模块（编译/优化/执行器）及基于 MySQL/Derby 的 Metastore 组成。",
              "detail": "Hive 系统架构可分为三大模块：用户接口层（CLI 命令行、HiveServer2 + Beeline JDBC/ODBC 客户端、Web UI）、核心驱动与编译层（Driver 编译器/优化器/执行器，以及独立的 Metastore 元数据服务）、以及底层存储计算依赖层（HDFS 文件存储 + YARN/MapReduce/Tez/Spark 执行引擎）。工程上推荐用 Beeline 连接 HiveServer2，以支持多用户并发与 Kerberos/Ranger 权限管控。",
              "example": "常用 HiveQL 创建分区表与汇总查询示例如下。",
              "pitfall": "分清分区（Partition）和分桶（Bucket）：分区在 HDFS 上表现为独立子目录（适合低基数字段如日期 dt），分桶则是同一目录下按哈希拆分的多个文件（适合高基数字段如 user_id 优化 JOIN 与抽样）。",
              "code": "CREATE TABLE logs (\n  user_id STRING, action STRING\n) PARTITIONED BY (dt STRING)\nROW FORMAT DELIMITED FIELDS TERMINATED BY '\\t';\n\nSELECT action, COUNT(*) AS cnt\nFROM logs WHERE dt = '2026-12-01'\nGROUP BY action;"
            },
            {
              "title": "表类型与集合数据类型管理",
              "summary": "内部表删除时同步清理元数据与数据，外部表仅删元数据；列支持 ARRAY、MAP、STRUCT 集合类型，并支持按分区字段裁剪扫描。",
              "detail": "Hive 表按数据生命周期管理方式分为内部表（Managed Table）与外部表（External Table）：删除内部表时，Metastore 元数据与 HDFS 上的实际数据文件会一并删除；而删除外部表时，仅删除元数据，HDFS 原始数据安全保留（非常适合多部门共享的原始数据湖层）。此外，Hive 还原生支持 ARRAY、MAP、STRUCT 等复杂集合数据类型，避免把半结构化日志强行拆成多张关联表。",
              "example": "数据湖建表规范：ODS（原始贴源层）几乎全部建为 EXTERNAL TABLE，避免误执行 DROP TABLE 导致不可恢复的原始业务日志丢失。",
              "pitfall": "千万记住：DROP TABLE 对内部表会删掉 HDFS 数据文件，对外部表只删表定义不动数据——这是大数据面试和期末考试必考题！"
            },
            {
              "title": "Hive HA 高可用代理架构",
              "summary": "为避免单实例端口不响应或进程丢失，Hive HA 将多实例纳入资源池并由 HAProxy 统一转发，异常实例入黑名单并周期性重启。",
              "detail": "在生产多用户并发访问场景下，单台 HiveServer2 和单台 Metastore 同样面临单点宕机和连接过载风险。Hive HA 高可用方案通常在前端部署 ZooKeeper 集群 + HAProxy / Nginx 代理：多个 HiveServer2 实例启动后自动向 ZooKeeper 注册临时服务节点，客户端（JDBC/Beeline）连接统一入口（通过 ZooKeeper 发现模式或代理负载均衡），当某台实例挂掉时自动将新连接路由至存活实例，实现高可用与水平扩展。",
              "example": "Beeline 的 ZK 服务发现 JDBC 连接串形态为：jdbc:hive2://zk1:2181,zk2:2181,zk3:2181/;serviceDiscoveryMode=zooKeeper;zooKeeperNamespace=hiveserver2。",
              "pitfall": "HiveServer2 无状态可水平扩展，但后端共享的 Metastore 底层 MySQL 也必须做主备高可用（如双主/MHA 或云 RDS），否则 MySQL 挂了整个 Hive HA 仍会失效。"
            },
            {
              "title": "Impala 内存 MPP 实时查询",
              "summary": "参照 Dremel 设计的开源引擎，复用 Hive 元数据与 HDFS/HBase，由 Impalad、State Store 与 CLI 协同直接下发计划树，避免落盘。",
              "detail": "Cloudera 开源的 Impala 旨在补齐 Hive 批处理延迟高的短板。虽然两者共享同一套 HDFS 数据与 Hive Metastore 元数据（支持无缝互查），但 Impala 完全绕过 MapReduce，采用 C++ 编写的 MPP（大规模并行处理）内存分布式架构：每个节点部署守护进程 impalad，中间结果直接通过内存高速交换而非落盘，因此交互式 BI 探查与即席 SQL 查询延迟通常比传统 Hive 快 10–100 倍。",
              "example": "经典互补架构（冷热/长短分层）：ETL 大规模清洗、长时间复杂批加工交给容错极强的 Hive（Tez/Spark）；面向领导大屏与分析师秒级拖拽探查的查询交给 Impala。",
              "pitfall": "Impala 高速的代价是容错能力弱于 Hive——它要求查询数据放得进集群内存，且单个节点中途故障时整个查询通常需要重跑（无 MR 落盘检查点）。"
            }
          ]
        },
        {
          "id": "ch10",
          "name": "第10章 Spark",
          "overview": "针对多轮迭代机器学习与交互式挖掘中 MapReduce 频繁读写磁盘带来的高 I/O 瓶颈，深入讲解基于内存的 RDD 抽象、宽窄依赖 Stage 切分、DAG 调度引擎及 BDAS 一体化软件栈。",
          "keyPoints": [
            {
              "title": "弹性分布式数据集RDD",
              "summary": "只读分区记录集合，提供粗粒度转换与行动两类算子，依靠惰性调用、内存缓存及基于血缘（Lineage）的分区重算机制实现高效容错。",
              "detail": "RDD（Resilient Distributed Dataset，弹性分布式数据集）是 Spark 最核心的抽象，代表一个不可变、可分区、可并行计算的数据集合。它具备五大核心属性：分区列表、作用在每个分片上的计算函数、与其他 RDD 的依赖关系列表、可选的 Partitioner 分区器以及首选计算位置（数据本地性）。Spark 将 RDD 算子分为两类：Transformation（转换算子，如 map/filter/flatMap，惰性求值不立即触发计算）与 Action（行动算子，如 count/collect/saveAsTextFile，真正触发作业提交）。",
              "example": "一段典型的 Spark 词频统计代码如右所示：前三行只是构建执行血缘 DAG，直到最后 collect() 或 saveAsTextFile() 被调用才真正开始分布式计算。",
              "pitfall": "RDD 的“弹性容错”并非依靠把数据默认存 3 副本到内存，而是依靠记录 Lineage（血缘依赖关系）——当某节点分区丢失时，只需沿着血缘仅重算丢失的那一小部分分区即可恢复。",
              "code": "val text = sc.textFile(\"hdfs:///input\")\nval counts = text.flatMap(_.split(\" \"))\n                 .map((_, 1))\n                 .reduceByKey(_ + _)\ncounts.collect()"
            },
            {
              "title": "宽窄依赖与阶段切分",
              "summary": "窄依赖（如 map、filter）支持单节点流水线优化；宽依赖（如 groupByKey）涉及 Shuffle，DAGScheduler 遇宽依赖断开划分 Stage。",
              "detail": "RDD 之间的血缘依赖严格分为窄依赖（Narrow Dependency）和宽依赖（Wide Dependency）：窄依赖中父 RDD 的每个分区最多只被子 RDD 的一个分区使用（如 map、filter、union），算子可以在同一节点内存里直接流水线融合（Pipeline）；宽依赖中父 RDD 的一个分区会被子 RDD 的多个分区依赖（如 groupByKey、reduceByKey、join），必然触发跨节点网络 Shuffle。DAGScheduler 正是从后往前遇到宽依赖就切分出一个新 Stage（阶段），同一 Stage 内的所有 Task 并行流水执行。",
              "example": "WordCount 中 flatMap 与 map 是窄依赖，与 textFile 合并进同一个 Stage 0；遇到宽依赖 reduceByKey 时切分出 Stage 1，Stage 0 写出 Shuffle 文件后 Stage 1 才开始拉取归约。",
              "pitfall": "优先使用 reduceByKey 而非 groupByKey：前者会在 Shuffle 前先在 Map 端做局部预聚合（类似 Combiner），极大降低网络传输量与 OOM 风险。"
            },
            {
              "title": "Spark 与 Hadoop 执行对比",
              "summary": "相比 MapReduce 迭代必写 HDFS，Spark 将中间结果驻留内存并采用多线程 Executor，减少进程启动开销，且兼容 YARN 与 HDFS。",
              "detail": "相比 Hadoop MapReduce，Spark 速度可提升 10–100 倍（内存场景），核心原因在于三点：① 内存驻留与复用：中间数据集可缓存（cache()/persist()）在集群内存中，多轮迭代（ML/图计算）无需反复写读 HDFS；② 通用 DAG 引擎：一次提交可将复杂多步逻辑编译为全局 DAG，消除多轮 MR 作业启动与落盘开销；③ 线程级任务调度：Executor 是常驻 JVM 进程，Task 以轻量级线程复用线程池，比 MR 每个 Task 独立拉起 JVM 进程快得多。",
              "example": "在 20 轮逻辑回归迭代训练中，MapReduce 需要读写 HDFS 20 次并反复启停 JVM；Spark 只需第 1 轮把训练样本 cache() 进内存，后续 19 轮直接从内存高速扫描。",
              "pitfall": "并不是说 Spark 永远“纯内存运行”——当数据超出 Executor 内存时，Spark 仍可依据存储级别（如 MEMORY_AND_DISK）自动溢出到磁盘，并依然拥有比 MR 更优的 DAG 调度优势。"
            },
            {
              "title": "BDAS 一体化生态技术栈",
              "summary": "以 Spark Core 为底座，集成 Spark SQL、Spark Streaming、Structured Streaming、MLlib 与 GraphX，实现数据共享。",
              "detail": "Spark 不只是单个批处理引擎，而是构建在 Spark Core（RDD 引擎） 之上的 BDAS（Berkeley Data Analytics Stack）一体化技术栈：上层统一提供 Spark SQL（结构化 DataFrame/Dataset 与 Catalyst 优化器）、Spark Streaming / Structured Streaming（实时微批流计算）、MLlib（分布式机器学习算法库）与 GraphX（分布式图计算引擎），底层无缝衔接 HDFS、HBase、Kafka 与 YARN/Kubernetes，实现“一套引擎、统一 API、全栈复用”。",
              "example": "一个推荐系统工程可以在同一个 Spark 应用里先用 Spark SQL 读取 Hive 日志清洗特征，再调用 MLlib 训练协同过滤模型，最后通过 GraphX 补充社交关系特征。",
              "pitfall": "不要以为 Spark 完全取代了 Hadoop——生产环境中 Spark 最常运行在 HDFS 存储 + YARN 调度 之上，二者是极佳的互补搭档。"
            },
            {
              "title": "Spark Shuffle 写读改进",
              "summary": "Map 端将多个桶写入同一数据文件并生成索引文件减少小文件；Reduce 端采用基于 HashMap 的 Aggregator 边拉取边聚合。",
              "detail": "早期 Spark 采用 Hash Shuffle，每个 Map Task 会为每个下游 Reduce 分区单独创建一个文件，导致集群文件数按 M × R 爆炸式增长（打开海量文件句柄耗尽内存与随机磁盘 I/O）。自 Spark 1.2/2.0 起全面切换为 Sort Shuffle：每个 Map Task 在内存中按目标分区 ID 与 Key 排序，最终只输出 2 个文件（1 个数据文件 .data + 1 个索引偏移文件 .index），将文件总数骤降为 2 × M，大幅提升大规模集群稳定性。",
              "example": "当有 1000 个 Map Task 和 1000 个 Reduce Task 时：未优化 Hash Shuffle 会产生 100 万个小文件，而 Sort Shuffle 仅产生 2000 个文件。",
              "pitfall": "如果下游不需要按 Key 排序且分区数较少（默认 ≤ 200），Spark Sort Shuffle 会走 BypassMergeSortShuffle 快速路径，跳过排序开销直接先写临时分区再合并成一个大文件。"
            },
            {
              "title": "五种部署模式与集群融合",
              "summary": "支持 Local、Standalone、Mesos、YARN 与 Kubernetes 五种部署模式；与 Hadoop 统一部署于 YARN 可实现弹性伸缩与存储共享。",
              "detail": "Spark 提供灵活的五种部署运行模式适应不同阶段需求：① Local（单机多线程，适合开发调试）；② Standalone（Spark 自带简易主从调度器）；③ YARN（最经典企业生产模式，与 Hive/HBase/MR 共享集群资源，含 Client 与 Cluster 两种 Driver 位置模式）；④ Mesos（早期通用资源调度框架）；⑤ Kubernetes（K8s）（云原生时代主流容器化调度模式，按 Pod 动态弹性拉起 Driver 与 Executor）。",
              "example": "YARN-Client 模式下 Driver 跑在提交客户端本机（方便看实时日志交互调试，但客户端断网作业即挂）；YARN-Cluster 模式下 Driver 跑在集群内某个 NodeManager 上，适合定时生产调度。",
              "pitfall": "在生产定时任务中切勿长期使用 yarn-client 模式在某一台边缘提交机上堆积上百个 Driver 进程，否则提交机内存和网卡会迅速被打满。"
            }
          ]
        }
      ],
      "stepDemos": [
        {
          "chapterId": "ch7",
          "demoTitle": "MapReduce 核心工作流与 Shuffle 全链路",
          "nodes": [
            {
              "id": "hdfs_in",
              "label": "HDFS输入文件",
              "x": 16,
              "y": 24
            },
            {
              "id": "split_rr",
              "label": "Split与RR读取",
              "x": 16,
              "y": 64
            },
            {
              "id": "map_task",
              "label": "Map并行映射",
              "x": 40,
              "y": 44
            },
            {
              "id": "map_shuf",
              "label": "缓存溢写归并",
              "x": 62,
              "y": 24
            },
            {
              "id": "red_shuf",
              "label": "拉取多路归并",
              "x": 62,
              "y": 64
            },
            {
              "id": "reduce_task",
              "label": "Reduce汇总输出",
              "x": 84,
              "y": 44
            }
          ],
          "edges": [
            {
              "id": "e1",
              "from": "hdfs_in",
              "to": "split_rr",
              "label": "逻辑切分加载"
            },
            {
              "id": "e2",
              "from": "split_rr",
              "to": "map_task",
              "label": "输入键值对"
            },
            {
              "id": "e3",
              "from": "map_task",
              "to": "map_shuf",
              "label": "写入环形缓存"
            },
            {
              "id": "e4",
              "from": "map_shuf",
              "to": "red_shuf",
              "label": "按分区远程拉取"
            },
            {
              "id": "e5",
              "from": "red_shuf",
              "to": "reduce_task",
              "label": "按键归并分组"
            }
          ],
          "steps": [
            {
              "stepTitle": "逻辑切分与记录加载",
              "activeNodes": [
                "hdfs_in",
                "split_rr"
              ],
              "activeEdges": [
                "e1"
              ],
              "caption": "InputFormat 验证输入格式并将文件逻辑切分为多个 InputSplit（仅记录位置与长度），随后由 RecordReader 加载数据并转为供 Map 读取的 <key, value>。"
            },
            {
              "stepTitle": "就近启动 Map 并行映射",
              "activeNodes": [
                "split_rr",
                "map_task"
              ],
              "activeEdges": [
                "e2"
              ],
              "caption": "遵循“计算向数据靠拢”原则在数据节点就近运行 MapTask；不同 Map 任务之间互不通信，各自输出中间键值对。"
            },
            {
              "stepTitle": "Map 端环形缓存溢写与归并",
              "activeNodes": [
                "map_task",
                "map_shuf"
              ],
              "activeEdges": [
                "e3"
              ],
              "caption": "结果先写入默认 100MB 内存缓存，达到 80% 比例后启动后台溢写，按分区哈希、按键排序并执行可选 Combiner 合并，最终归并为本地有序大文件。"
            },
            {
              "stepTitle": "Reduce 端拉取与多路归并",
              "activeNodes": [
                "map_shuf",
                "red_shuf"
              ],
              "activeEdges": [
                "e4"
              ],
              "caption": "当 Map 完成后，ReduceTask 从各 Map 节点拉取属于本分区的数据写入缓存，溢写后按 io.sort.factor 参数（默认 10）执行多轮归并。"
            },
            {
              "stepTitle": "Reduce 汇总并写回 HDFS",
              "activeNodes": [
                "red_shuf",
                "reduce_task"
              ],
              "activeEdges": [
                "e5"
              ],
              "caption": "将同一键对应的 value-list 输入用户定义的 Reduce 函数完成聚合计算，最终经 OutputFormat 校验目录与类型后写入 HDFS。"
            }
          ]
        },
        {
          "chapterId": "ch8",
          "demoTitle": "YARN 统一资源管理与作业调度流程",
          "nodes": [
            {
              "id": "client",
              "label": "Client客户端",
              "x": 16,
              "y": 50
            },
            {
              "id": "rm",
              "label": "RM资源管理器",
              "x": 46,
              "y": 22
            },
            {
              "id": "am",
              "label": "AM应用主控器",
              "x": 46,
              "y": 76
            },
            {
              "id": "nm",
              "label": "NodeManager",
              "x": 78,
              "y": 26
            },
            {
              "id": "container",
              "label": "Container",
              "x": 78,
              "y": 72
            }
          ],
          "edges": [
            {
              "id": "e_sub",
              "from": "client",
              "to": "rm",
              "label": "1.提交应用"
            },
            {
              "id": "e_boot",
              "from": "rm",
              "to": "am",
              "label": "2.分配容器启动"
            },
            {
              "id": "e_reg",
              "from": "am",
              "to": "rm",
              "label": "3.注册申请资源"
            },
            {
              "id": "e_alloc",
              "from": "rm",
              "to": "am",
              "label": "4.下发资源容器"
            },
            {
              "id": "e_nm",
              "from": "am",
              "to": "nm",
              "label": "5.请求启动任务"
            },
            {
              "id": "e_run",
              "from": "nm",
              "to": "container",
              "label": "6.拉起执行脚本"
            },
            {
              "id": "e_stat",
              "from": "container",
              "to": "am",
              "label": "7.RPC汇报进度"
            }
          ],
          "steps": [
            {
              "stepTitle": "客户端提交作业至 RM",
              "activeNodes": [
                "client",
                "rm"
              ],
              "activeEdges": [
                "e_sub"
              ],
              "caption": "客户端向 ResourceManager 提交应用程序，包含 ApplicationMaster 程序、启动命令及用户作业代码。"
            },
            {
              "stepTitle": "分配首个容器启动 AM",
              "activeNodes": [
                "rm",
                "am"
              ],
              "activeEdges": [
                "e_boot"
              ],
              "caption": "ResourceManager 中的资源调度器分配容器，由应用程序管理器通知对应 NodeManager 在该容器中启动该作业专属的 ApplicationMaster。"
            },
            {
              "stepTitle": "AM 注册并轮询申请容器",
              "activeNodes": [
                "am",
                "rm"
              ],
              "activeEdges": [
                "e_reg",
                "e_alloc"
              ],
              "caption": "ApplicationMaster 向 ResourceManager 注册后，通过 RPC 协议轮询申请计算资源；RM 依据数据本地化原则以 Container 形式分配资源。"
            },
            {
              "stepTitle": "通知 NodeManager 启动任务",
              "activeNodes": [
                "am",
                "nm",
                "container"
              ],
              "activeEdges": [
                "e_nm",
                "e_run"
              ],
              "caption": "AM 获得资源后与对应 NodeManager 通信，配置好环境变量与 JAR 包并生成启动脚本，在容器内拉起具体的 Map 或 Reduce 任务。"
            },
            {
              "stepTitle": "监控容错与注销回收",
              "activeNodes": [
                "container",
                "am",
                "rm"
              ],
              "activeEdges": [
                "e_stat",
                "e_reg"
              ],
              "caption": "各任务通过 RPC 向 AM 汇报状态与进度，任务失败时由 AM 重新申请资源重启；作业完成后 AM 向 RM 注销并释放所有容器。"
            }
          ]
        },
        {
          "chapterId": "ch10",
          "demoTitle": "Spark RDD 血统构建与 DAG 阶段调度",
          "nodes": [
            {
              "id": "driver",
              "label": "Driver控制节点",
              "x": 16,
              "y": 24
            },
            {
              "id": "cm",
              "label": "ClusterMgr",
              "x": 50,
              "y": 20
            },
            {
              "id": "dag",
              "label": "DAGScheduler",
              "x": 16,
              "y": 68
            },
            {
              "id": "ts",
              "label": "TaskSched",
              "x": 50,
              "y": 72
            },
            {
              "id": "exec",
              "label": "Executor进程",
              "x": 84,
              "y": 46
            }
          ],
          "edges": [
            {
              "id": "e_res",
              "from": "driver",
              "to": "cm",
              "label": "1.注册申资源"
            },
            {
              "id": "e_start",
              "from": "cm",
              "to": "exec",
              "label": "2.启动进程"
            },
            {
              "id": "e_dag",
              "from": "driver",
              "to": "dag",
              "label": "3.构建RDD血统"
            },
            {
              "id": "e_stage",
              "from": "dag",
              "to": "ts",
              "label": "4.切分Stage"
            },
            {
              "id": "e_task",
              "from": "ts",
              "to": "exec",
              "label": "5.分发Task"
            },
            {
              "id": "e_fb",
              "from": "exec",
              "to": "ts",
              "label": "6.反馈与缓存"
            }
          ],
          "steps": [
            {
              "stepTitle": "创建 SparkContext 并申请资源",
              "activeNodes": [
                "driver",
                "cm"
              ],
              "activeEdges": [
                "e_res"
              ],
              "caption": "Spark 应用提交后，Driver 创建 SparkContext 并向 Cluster Manager（Standalone/YARN/Mesos）注册，申请运行 Executor 所需集群资源。"
            },
            {
              "stepTitle": "工作节点启动驻留 Executor",
              "activeNodes": [
                "cm",
                "exec"
              ],
              "activeEdges": [
                "e_start"
              ],
              "caption": "资源管理器为应用分配资源并启动 Executor 进程；Executor 在应用运行期间一直驻留，通过多线程执行任务并汇报心跳。"
            },
            {
              "stepTitle": "惰性转换构建 DAG 血统",
              "activeNodes": [
                "driver",
                "dag"
              ],
              "activeEdges": [
                "e_dag"
              ],
              "caption": "Transformation 算子（如 map、filter）仅记录父子 RDD 依赖轨迹而不立即计算；遇到 Action 算子（如 count、collect）时才向 DAGScheduler 提交 DAG。"
            },
            {
              "stepTitle": "遇宽依赖断开切分 Stage",
              "activeNodes": [
                "dag",
                "ts"
              ],
              "activeEdges": [
                "e_stage"
              ],
              "caption": "DAGScheduler 从后向前反向解析依赖图：窄依赖合并入同一阶段实现内存 Pipeline 流水线，遇到 Shuffle 宽依赖则断开，将生成的任务集提交给 TaskScheduler。"
            },
            {
              "stepTitle": "多线程执行与 BlockManager 缓存",
              "activeNodes": [
                "ts",
                "exec"
              ],
              "activeEdges": [
                "e_task",
                "e_fb"
              ],
              "caption": "TaskScheduler 结合数据本地性与延时调度将任务发往 Executor 执行，中间 RDD 可由 BlockManager 驻留内存以支撑后续迭代，结束后注销释放资源。"
            }
          ]
        },
        {
          "chapterId": "ch9",
          "demoTitle": "Hive HQL 编译执行与元数据解析全流程",
          "nodes": [
            {
              "id": "cli",
              "label": "Beeline / CLI",
              "x": 12,
              "y": 50
            },
            {
              "id": "drv",
              "label": "Driver / Parser",
              "x": 35,
              "y": 26
            },
            {
              "id": "meta",
              "label": "Metastore(MySQL)",
              "x": 35,
              "y": 78
            },
            {
              "id": "opt",
              "label": "Optimizer 优化器",
              "x": 60,
              "y": 26
            },
            {
              "id": "yarn",
              "label": "YARN / Tez / MR",
              "x": 84,
              "y": 26
            },
            {
              "id": "hdfs",
              "label": "HDFS 数据文件",
              "x": 84,
              "y": 78
            }
          ],
          "edges": [
            {
              "id": "e_sql",
              "from": "cli",
              "to": "drv",
              "label": "1.提交HiveQL"
            },
            {
              "id": "e_meta_q",
              "from": "drv",
              "to": "meta",
              "label": "2.查询表结构/路径"
            },
            {
              "id": "e_meta_r",
              "from": "meta",
              "to": "drv",
              "label": "3.返回Schema元数据"
            },
            {
              "id": "e_opt",
              "from": "drv",
              "to": "opt",
              "label": "4.语义校验生成逻辑计划"
            },
            {
              "id": "e_exec",
              "from": "opt",
              "to": "yarn",
              "label": "5.编译为物理DAG提交"
            },
            {
              "id": "e_io",
              "from": "yarn",
              "to": "hdfs",
              "label": "6.按读时模式扫描计算"
            },
            {
              "id": "e_ret",
              "from": "hdfs",
              "to": "cli",
              "label": "7.回传查询结果集"
            }
          ],
          "steps": [
            {
              "stepTitle": "客户端提交 SQL 并由 Parser 构建抽象语法树",
              "activeNodes": [
                "cli",
                "drv"
              ],
              "activeEdges": [
                "e_sql"
              ],
              "caption": "用户通过 Beeline/HiveServer2 或 CLI 提交 HiveQL 查询，Driver 调用 Parser（基于 ANTLR）将 SQL 字符串解析为抽象语法树（AST）。"
            },
            {
              "stepTitle": "访问关系型 Metastore 获取表结构与 HDFS 路径",
              "activeNodes": [
                "drv",
                "meta"
              ],
              "activeEdges": [
                "e_meta_q",
                "e_meta_r"
              ],
              "caption": "语义分析器向外部关系数据库 Metastore（生产通常为 MySQL）查询表名、字段类型、分区目录与分隔符等元数据，验证 SQL 语法语义是否合法。"
            },
            {
              "stepTitle": "执行谓词下推、列裁剪与逻辑/物理计划优化",
              "activeNodes": [
                "drv",
                "opt"
              ],
              "activeEdges": [
                "e_opt"
              ],
              "caption": "优化器将 WHERE 过滤条件尽可能推到表扫描阶段（谓词下推），剔除无关列（列裁剪），并把逻辑算子转化为 MapReduce、Tez 或 Spark 物理执行 DAG。"
            },
            {
              "stepTitle": "提交 YARN 并行扫描 HDFS 并返回结果",
              "activeNodes": [
                "opt",
                "yarn",
                "hdfs",
                "cli"
              ],
              "activeEdges": [
                "e_exec",
                "e_io",
                "e_ret"
              ],
              "caption": "计算引擎在 YARN 上调度任务并行读取 HDFS 目录中的原始文件，按“读时模式”解析分隔符完成聚合，最后将结果回传给客户端展示。"
            }
          ]
        }
      ],
      "comparisons": [
        {
          "chapterId": "ch8",
          "title": "MapReduce 1.0 与新一代调度框架 YARN 对比",
          "dimensions": [
            "核心组件构成",
            "资源分配单位",
            "支持计算框架",
            "中心节点负载与扩展性",
            "集群资源利用率"
          ],
          "items": [
            {
              "name": "MapReduce 1.0 (MRv1)",
              "values": [
                "单一 JobTracker 兼管资源与作业调度 + 多个 TaskTracker",
                "固定大小的 Map 槽（Slot）与 Reduce 槽，二者不能通用",
                "仅支持 MapReduce 一种离线批处理模型",
                "JobTracker 集资源管理、调度、监控于一身，存在单点瓶颈（上限约 4000 节点）",
                "Map 槽与 Reduce 槽彼此隔离，单一阶段繁忙时容易出现槽位闲置浪费"
              ]
            },
            {
              "name": "YARN (Hadoop 2.0+)",
              "values": [
                "ResourceManager 专职资源管理 + 每应用独立 ApplicationMaster + NodeManager",
                "动态资源容器（Container），按需封装 CPU、内存、磁盘等资源",
                "可同时运行 MapReduce、Spark、Storm、Tez、Giraph 等多类引擎",
                "监控与容错下放至各应用专属的 AM，RM 轻量化且支持高可用横向扩展",
                "同一集群支持多负载混搭与资源弹性收缩，共享底层存储，显著提升利用率"
              ]
            }
          ]
        },
        {
          "chapterId": "ch10",
          "title": "Hadoop MapReduce 与 Apache Spark 对比",
          "dimensions": [
            "计算模型与表达能力",
            "中间结果存储介质",
            "执行方式与任务开销",
            "容错恢复机制",
            "典型适用场景"
          ],
          "items": [
            {
              "name": "Hadoop MapReduce",
              "values": [
                "受限于 Map 和 Reduce 固定两阶段，复杂多阶段流程须串联多个作业",
                "每轮作业及迭代间中间结果均须写入 HDFS 或本地磁盘，I/O 开销高",
                "采用进程模型启动任务，每次迭代均重新初始化，延迟多为分钟至小时级",
                "依赖磁盘持久化中间文件与慢任务推测执行/重试机制",
                "单轮超大规模离线批处理、日志归档与对时效不敏感的数据清洗"
              ]
            },
            {
              "name": "Apache Spark",
              "values": [
                "基于 RDD 与 DAG 提供丰富转换/行动算子，支持窄依赖 Pipeline 流水线",
                "计算数据与中间结果优先驻留内存（BlockManager），减少反复读写磁盘",
                "Executor 进程长期驻留且以多线程并发运行 Task，显著降低启动开销",
                "基于 RDD 粗粒度转换血统（Lineage）按分区并行重算，辅以检查点",
                "多轮迭代机器学习（MLlib）、图计算（GraphX）、交互式查询与流批融合"
              ]
            }
          ]
        },
        {
          "chapterId": "ch9",
          "title": "Hive、Impala 与传统关系数据库对比",
          "dimensions": [
            "数据存储位置",
            "索引支持能力",
            "执行引擎与模式",
            "查询执行延迟",
            "扩展性与数据规模",
            "核心适用场景"
          ],
          "items": [
            {
              "name": "Apache Hive",
              "values": [
                "依托分布式文件系统 HDFS（亦可对接 HBase），支持 TEXT/RCFILE/PARQUET/AVRO 等",
                "无传统键概念，仅提供有限索引功能（索引数据另存他表）",
                "将 HiveQL 编译为 MapReduce、Tez 或 Spark 作业执行，支持溢出至外存",
                "较高（作业提交与批调度开销大，常为分钟级）",
                "基于 Hadoop 集群横向扩展性好，可承载 PB 级静态海量数据",
                "大规模离线数据仓库 ETL 转换、周期性报表分析与批处理统计"
              ]
            },
            {
              "name": "Apache Impala",
              "values": [
                "直接复用 Hive Metastore 元数据，底层数据同样存放于 HDFS 与 HBase",
                "直接扫描列存/文本块并结合分区裁剪，不构建传统复杂 B+ 树索引",
                "基于常驻守护进程 Impalad 的原生分布式 MPP 查询引擎，不使用外存溢写",
                "较低（绕开 MapReduce 启动与落盘开销，可达亚秒至秒级）",
                "随工作节点水平扩展，但受内存容量限制更适合输出数据较小的查询",
                "与 Hive 互补，面向高频交互式即席查询与低延迟 BI 数据探索"
              ]
            },
            {
              "name": "传统关系数据库",
              "values": [
                "主要依赖本地文件系统与专用磁盘存储结构",
                "支持针对多列构建复杂索引，大幅加速点查与事务检索",
                "采用自身专有关系执行引擎与事务管理器",
                "极低（单条 SQL 延迟通常少于 1 秒）",
                "难以横向扩展且纵向扩展成本高，适合有限规模结构化数据",
                "高并发联机事务处理（OLTP）与中小规模严格一致性结构化业务"
              ]
            }
          ]
        },
        {
          "chapterId": "ch7",
          "title": "MapReduce 与 Spark 及 Flink 计算范式对比",
          "dimensions": [
            "核心数据抽象",
            "中间数据存储",
            "典型处理延迟",
            "容错机制",
            "最擅长场景"
          ],
          "items": [
            {
              "name": "Hadoop MapReduce",
              "values": [
                "磁盘键值对 (Key-Value)",
                "每轮强制落盘 HDFS / 本地磁盘",
                "分钟级～小时级",
                "Task 失败重试 + HDFS 副本",
                "超大规模 T+1 离线批处理、容错优先"
              ]
            },
            {
              "name": "Apache Spark",
              "values": [
                "RDD / DataFrame / Dataset",
                "优先内存驻留，不足时溢写磁盘",
                "秒级（批）/ 亚秒级（微批）",
                "Lineage 血缘关系按分区局部重算",
                "迭代计算、SQL 数仓、机器学习与特征工程"
              ]
            },
            {
              "name": "Apache Flink",
              "values": [
                "有界/无界数据流（DataStream）",
                "内存态流转 + 托管状态后端",
                "毫秒级低延迟（原生流）",
                "Chandy-Lamport 异步 Checkpoint",
                "实时风控、事件驱动应用、流批一体分析"
              ]
            }
          ]
        }
      ],
      "labs": [
        {
          "chapterId": "ch7",
          "labId": "实验5",
          "title": "MapReduce初级编程实践",
          "goal": "掌握 Hadoop 3.1.3 环境下 MapReduce 程序的编码、编译打包与提交运行流程，实现分布式词频统计、文件合并去重及数据排序等经典批处理任务。",
          "commands": [
            "# 1. 准备 HDFS 输入目录并上传待统计文本",
            "hdfs dfs -mkdir -p /user/hadoop/input",
            "hdfs dfs -put ./input/*.txt /user/hadoop/input/",
            "# 2. 提交 MapReduce 词频统计作业并查看输出结果",
            "./bin/hadoop jar WordCount.jar WordCount /user/hadoop/input /user/hadoop/output",
            "./bin/hadoop fs -cat /user/hadoop/output/*",
            "# 3. 本地编译并打包 WordCount.java（Hadoop 3.1.3）",
            "cd /usr/local/hadoop",
            "export CLASSPATH=\"/usr/local/hadoop/share/hadoop/common/hadoop-common-3.1.3.jar:/usr/local/hadoop/share/hadoop/mapreduce/hadoop-mapreduce-client-core-3.1.3.jar:/usr/local/hadoop/share/hadoop/common/lib/commons-cli-1.2.jar:$CLASSPATH\"",
            "javac WordCount.java",
            "jar -cvf WordCount.jar ./WordCount*.class"
          ]
        },
        {
          "chapterId": "ch9",
          "labId": "实验6",
          "title": "熟悉Hive的基本操作",
          "goal": "理解 Hive 作为数据仓库在 Hadoop 体系中的角色，熟练使用 HiveQL 创建内部表与外部分区表、动态加载股票与股息数据集并完成多表关联统计查询。",
          "commands": [
            "# 1. 创建股票内部表 stocks（逗号分隔）",
            "hive -e \"CREATE TABLE IF NOT EXISTS stocks (exchange STRING, symbol STRING, ymd STRING, price_open FLOAT, price_high FLOAT, price_low FLOAT, price_close FLOAT, volume INT, price_adj_close FLOAT) ROW FORMAT DELIMITED FIELDS TERMINATED BY ',';\"",
            "# 2. 创建外部分区表 dividends（按 exchange 与 symbol 分区）",
            "hive -e \"CREATE EXTERNAL TABLE IF NOT EXISTS dividends (ymd STRING, dividend FLOAT) PARTITIONED BY (exchange STRING, symbol STRING) ROW FORMAT DELIMITED FIELDS TERMINATED BY ',';\"",
            "# 3. 导入本地数据集 stocks.csv 至内部表",
            "hive -e \"LOAD DATA LOCAL INPATH '/home/hadoop/stocks.csv' OVERWRITE INTO TABLE stocks;\"",
            "# 4. 开启动态分区向 dividends 分区表插入数据",
            "hive -e \"SET hive.exec.dynamic.partition.mode=nonstrict; INSERT OVERWRITE TABLE dividends PARTITION (exchange, symbol) SELECT ymd, dividend, exchange, symbol FROM dividends_unpartitioned;\"",
            "# 5. 查询 IBM 自 2000 年起派息交易日的收盘价",
            "hive -e \"SELECT s.ymd, s.price_close, d.dividend FROM stocks s JOIN dividends d ON (s.ymd = d.ymd AND s.symbol = d.symbol) WHERE s.symbol = 'IBM' AND s.ymd >= '2000-01-01';\""
          ]
        },
        {
          "chapterId": "ch10",
          "labId": "实验7",
          "title": "Spark初级编程实践",
          "goal": "掌握 Spark Shell 交互式 RDD 转换与行动操作（读取本地与 HDFS 文件统计行数、词频及去重），以及使用 sbt 编译打包并提交独立 Spark 应用程序。",
          "commands": [
            "# 1. 启动 Spark Shell 并统计本地与 HDFS 文件行数",
            "./bin/spark-shell",
            "val textFile = sc.textFile(\"file:///home/hadoop/test.txt\")",
            "textFile.count()",
            "val hdfsFile = sc.textFile(\"hdfs://localhost:9000/user/hadoop/test.txt\")",
            "hdfsFile.flatMap(line => line.split(\" \")).map(word => (word, 1)).reduceByKey((a, b) => a + b).collect()",
            "# 2. 使用 sbt 打包独立 Scala 应用并提交运行",
            "cd ~/sparkapp",
            "/usr/local/sbt/sbt package",
            "/usr/local/spark/bin/spark-submit --class \"SimpleApp\" ~/sparkapp/target/scala-2.11/simple-project_2.11-1.0.jar"
          ]
        }
      ],
      "quizzes": [
        {
          "chapterId": "ch7",
          "question": "在 MapReduce 工作流程中，关于 InputSplit、Map 与 Reduce 阶段关系的描述，下列说法正确的是？",
          "options": [
            "InputSplit 会将 HDFS 文件在磁盘上进行物理切分并重新复制存储",
            "不同的 Map 任务之间可以通过显式消息传递直接交换中间键值对",
            "只有当所有 Map 任务处理全部结束后，Reduce 过程才能开始执行",
            "Reduce 任务与 Map 任务同样必须严格遵循“计算向数据靠拢”的本地性原则"
          ],
          "answerIndex": 2,
          "explanation": "InputSplit 只是记录数据位置与长度的逻辑切分；不同 Map 任务及不同 Reduce 任务之间互不通信；只有 Map 阶段全部完成后 Reduce 才开始计算，且只有 Map 需要考虑数据局部性。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch7",
          "question": "在 Map 端 Shuffle 过程中，关于环形内存缓冲区溢写与 Combiner 合并操作的说法，错误的是？",
          "options": [
            "默认内存缓冲区大小为 100 MB，当填充比例达到 80% 时由后台线程启动溢写",
            "溢写前会对缓冲区内的键值对按 Partitioner 分区并按 Key 排序",
            "使用 Combiner 合并可以减少溢写到磁盘以及跨网络传输的数据量",
            "所有 MapReduce 任务（如求全局算术平均值）都可以直接使用同一个 Reducer 作为 Combiner"
          ],
          "answerIndex": 3,
          "explanation": "Combiner 绝不能改变 Reduce 任务的最终计算语义。累加、求最大值等满足结合律与交换律的场景适用 Combiner，而直接求平均值等场景若先局部求平均再汇总会导致结果错误。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch7",
          "question": "在 Reduce 端的 Shuffle 过程中，将磁盘上多个溢写文件按参数 io.sort.factor（默认值为 10）进行归并后，若有 50 个溢写文件需要经过几轮归并？",
          "options": [
            "1 轮归并得到 1 个大文件",
            "5 轮归并得到 5 个大文件并直接输入 Reduce 任务",
            "10 轮归并得到 5 个大文件",
            "50 轮归并得到 10 个大文件"
          ],
          "answerIndex": 1,
          "explanation": "每轮最多归并 io.sort.factor（默认 10）个溢写文件，50 个溢写文件经 5 轮归并得到 5 个大文件，这些大文件不再继续归并成单个大文件，而是直接输入 Reduce 任务以减少磁盘读写开销。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch8",
          "question": "在 HDFS 2.0 的新特性中，关于 HDFS HA（高可用）与 HDFS 联邦（Federation）的对比，下列叙述正确的是？",
          "options": [
            "HDFS 1.0 中的 Secondary NameNode 可以在主 NameNode 故障时立即提供热备份切换",
            "HDFS HA 通过 Active/Standby 双名称节点与共享存储解决了单点故障问题，同时解决了单节点内存瓶颈",
            "HDFS 联邦引入多个相互独立的名称节点与块池（Block Pool），解决了单名称节点的扩展性、性能与隔离性问题",
            "HDFS 联邦架构中只要存在多个名称节点，便不再需要为单个名称节点部署后备节点"
          ],
          "answerIndex": 2,
          "explanation": "Secondary NameNode 仅负责定期合并 FsImage 与 EditLog，无法提供热备份；HDFS HA 解决单点故障但本质仍是单活跃名称节点；HDFS 联邦解决了扩展性、吞吐量与隔离性，但每个名称节点仍需各自配置后备节点解决单点故障。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch8",
          "question": "YARN 框架通过“放权”思想拆分了 MapReduce 1.0 中 JobTracker 的职责，其中专门负责单个应用程序的内部任务调度、状态监控与失败重启的组件是？",
          "options": [
            "ResourceManager（资源管理器）",
            "ApplicationMaster（应用主控器）",
            "NodeManager（节点管理器）",
            "Resource Scheduler（资源调度器）"
          ],
          "answerIndex": 1,
          "explanation": "YARN 将原 JobTracker 的三大功能拆分：ResourceManager 负责全局资源管理与分配，ApplicationMaster 负责单个应用的资源二次分配、任务调度监控与失败重启，NodeManager 负责单节点上抽象 Container 的生命周期管理。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch9",
          "question": "根据 Hive 与传统关系数据库的对比特性，下列关于 Hive 的描述正确的是？",
          "options": [
            "Hive 自身独立管理本地文件系统中的业务表数据，不依赖 HDFS",
            "Hive 支持在多个列上构建复杂主键与联合索引，查询延迟通常小于 1 秒",
            "Hive 表数据通常存于 HDFS，模式元数据存于 Metastore，查询执行延迟多为分钟级",
            "删除 Hive 的外部表（EXTERNAL TABLE）时，会同步彻底删除 HDFS 上的原始数据文件"
          ],
          "answerIndex": 2,
          "explanation": "Hive 依赖 HDFS 存储数据、Metastore 存储元数据，仅支持有限索引，因底层作业调度开销延迟多达分钟级；删除外部表时仅删除元数据而不删除 HDFS 上的实际数据。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch9",
          "question": "在 Hive 驱动模块将一条 HiveQL 查询自动转换为 MapReduce 作业的详细流程中，编译器（Antlr）首先将 SQL 语句转化为什么中间结构？",
          "options": [
            "操作树（OperatorTree）",
            "抽象语法树（AST）",
            "查询块（QueryBlock）",
            "物理执行计划（Physical Plan）"
          ],
          "answerIndex": 1,
          "explanation": "Hive 编译流程依次为：由 Antlr 对 SQL 进行词法语法解析生成抽象语法树（AST）-> 遍历 AST 转为查询块（QueryBlock）-> 生成逻辑操作树（OperatorTree）-> 逻辑优化 -> 生成 MapReduce 任务 -> 物理优化 -> 执行器运行。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch9",
          "question": "关于交互式大数据分析引擎 Impala 与 Hive 的异同点，下列说法错误的是？",
          "options": [
            "Impala 可以直接共享 Hive 的 Metastore 元数据与 HDFS/HBase 底层存储",
            "Impala 采用与 MPP 并行数据库类似的分布式查询引擎，无需将 SQL 转为 MapReduce 作业",
            "Impala 由 Impalad、State Store 和 CLI 三部分组成，查询延迟显著低于基于 MR 的 Hive",
            "当内存放不下中间数据时，Impala 会自动将中间数据溢写到外存磁盘继续完成大批量任务"
          ],
          "answerIndex": 3,
          "explanation": "Hive 在内存不足时会利用外存保证批量任务完成，而 Impala 在内存放不下数据时不会利用外存，因此更适合输出数据较小的交互式查询。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch10",
          "question": "在 Spark 执行架构中，DAGScheduler 将计算图（DAG）划分为多个调度阶段（Stage）的唯一依据是？",
          "options": [
            "RDD 转换算子链的长度是否超过 5 个",
            "父子 RDD 分区之间是否存在需要 Shuffle 的宽依赖（Wide Dependency）",
            "集群中可用 Executor 进程的个数",
            "输入数据集是否存储在 HDFS 还是本地文件系统"
          ],
          "answerIndex": 1,
          "explanation": "DAGScheduler 从后向前反向解析 RDD 依赖图：窄依赖（如 map、filter）可在同一 Stage 内实施流水线（Pipeline）优化，一旦遇到宽依赖（如 groupByKey、非协同分区 join）就断开并切分出新的 Stage。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch10",
          "question": "相比于 Hadoop MapReduce 的 Shuffle 实现，现代 Spark 在 Shuffle Write 与 Shuffle Fetch 阶段采取了哪项核心优化策略？",
          "options": [
            "强制要求所有任务在 Reduce 端执行外部归并排序",
            "每个 Map 任务为每个 Reduce 任务单独创建一个独立磁盘文件以减少索引开销",
            "Map 端将多个桶写入同一数据文件并配合索引（Index）文件记录分区偏移，Reduce 端采用基于 HashMap 的 Aggregator 边拉取边聚合",
            "完全将 Shuffle 中间数据保存在内存而不写入任何本地磁盘文件"
          ],
          "answerIndex": 2,
          "explanation": "为避免 m×r 个小文件压垮文件系统，Spark Map 端将多个桶写入同一个数据文件并生成索引文件；Reduce 端通常无需强制排序，通过 HashMap 结构的 Aggregator 边拉取边聚合（内存不足时仍会溢写磁盘）。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch7",
          "difficulty": "进阶",
          "question": "在 MapReduce 中，以下哪一种聚合运算不能直接把 Reduce 函数原样当作 Combiner 在 Map 端使用？",
          "options": [
            "统计每个单词出现的总次数（SUM）",
            "计算每个分组中的最大值（MAX）",
            "直接计算每个分组的算术平均值（AVG）",
            "计算每个分组中的最小值（MIN）"
          ],
          "answerIndex": 2,
          "explanation": "Combiner 要求操作满足结合律与交换律。平均值不满足结合律（局部平均再平均不等于全局平均），需改用“(局部和, 局部个数)”二元组才能安全合并。"
        },
        {
          "chapterId": "ch7",
          "difficulty": "基础",
          "question": "如果一个 MapReduce 作业只需要执行数据过滤（WHERE）和字段裁剪（SELECT），无需跨节点聚合，最佳优化方式是？",
          "options": [
            "将 Reduce 任务数设为 0（Map-only 作业），彻底跳过 Shuffle 阶段",
            "把 HDFS 副本数改为 10 份",
            "把所有数据强制发送到单个 Reducer 进行排序",
            "禁用 InputSplit 切分，只启动 1 个 Map 任务"
          ],
          "answerIndex": 0,
          "explanation": "只需过滤与投影的任务属于 Embarrassingly Parallel，设为 0 个 Reducer 可直接输出 Map 结果至 HDFS，省去全部 Shuffle 排序与网络传输开销。"
        },
        {
          "chapterId": "ch8",
          "difficulty": "进阶",
          "question": "Hadoop 2.0 中，HDFS Federation（联邦）与 HDFS HA（高可用）分别主要解决什么问题？",
          "options": [
            "HA 解决计算引擎只能跑 MR 的问题；Federation 解决磁盘坏道校验问题",
            "HA 解决单 NameNode 单点故障问题；Federation 解决单个 NameNode 内存元数据容量天花板及命名空间隔离问题",
            "两者功能完全相同，生产中只能二选一",
            "HA 用来替换 YARN 的资源调度；Federation 用来替换 ZooKeeper"
          ],
          "answerIndex": 1,
          "explanation": "HA 通过 Active/Standby 双活实现故障自动切换；Federation 通过多个独立 NameNode 共享底层 DataNode 存储池来突破单机内存元数据上限。"
        },
        {
          "chapterId": "ch8",
          "difficulty": "综合",
          "question": "在 Apache Kafka 分布式消息系统中，关于消息顺序性与消费组的表述正确的是？",
          "options": [
            "Kafka 保证同一个 Topic 下跨所有 Partition 的消息全局严格有序",
            "Kafka 仅保证单个 Partition 内部消息按写入顺序有序；同一时刻一个 Partition 最多被同一消费组内的一个消费者消费",
            "Kafka 通过把所有消息永久保存在 JVM 堆内存中实现零拷贝",
            "Kafka 必须依赖关系型数据库 MySQL 存储每条业务消息"
          ],
          "answerIndex": 1,
          "explanation": "Kafka 基于磁盘顺序追加写与 OS PageCache/sendfile 零拷贝；顺序性仅在单个 Partition 内严格成立，且同消费组内消费者与分区为互斥分配关系。"
        },
        {
          "chapterId": "ch8",
          "difficulty": "基础",
          "question": "与链式串行执行的传统 MapReduce 相比，Apache Tez 引擎的核心加速机制是？",
          "options": [
            "把 HDFS 数据全部转移到客户端本地笔记本磁盘",
            "将多步作业编排为单个有向无环图（DAG），减少中间结果反复落盘 HDFS 与作业重复启停开销",
            "强制关闭所有节点的数据校验与容错",
            "仅允许单线程执行 SQL 查询"
          ],
          "answerIndex": 1,
          "explanation": "Tez 把原本需要多个独立 MR 作业串行落盘的任务整合为单个 DAG 执行计划，大幅降低 Hive/Pig 等复杂查询的 I/O 与调度延迟。"
        },
        {
          "chapterId": "ch9",
          "difficulty": "基础",
          "question": "在 Hive 中执行 DROP TABLE 删除一张表时，内部表（Managed）与外部表（External）的关键区别是？",
          "options": [
            "内部表仅删元数据保留 HDFS 数据；外部表同时删除元数据和数据",
            "内部表会同时删除 Metastore 元数据与 HDFS 上的实际数据；外部表仅删除元数据而保留 HDFS 原始数据",
            "外部表不能使用 WHERE 子句过滤",
            "内部表不支持 PARTITIONED BY 分区"
          ],
          "answerIndex": 1,
          "explanation": "正因外部表删除时不会误删底层数据文件，企业数据湖的原始贴源层（ODS）通常统一建为 EXTERNAL TABLE。"
        },
        {
          "chapterId": "ch9",
          "difficulty": "进阶",
          "question": "以下关于 Hive 中“分区（Partition）”与“分桶（Bucket）”的说法，正确的是？",
          "options": [
            "分区对应 HDFS 上的独立子目录（适合低基数字段如日期），分桶对应同一目录下的多个哈希拆分文件（适合高基数字段）",
            "分区只能用于外部表，分桶只能用于内部表",
            "分桶会为每个不同用户 ID 单独创建一个 HDFS 子目录",
            "二者在底层物理存储上完全一致，没有任何区别"
          ],
          "answerIndex": 0,
          "explanation": "分区通过目录隔离实现分区裁剪（如 dt=2026-12-01），若用在超高基数字段会引发小文件风暴；分桶通过哈希取模切分成固定数量文件，利于抽样和 Bucket MapJoin。"
        },
        {
          "chapterId": "ch10",
          "difficulty": "进阶",
          "question": "在 Spark 编程中，为什么通常推荐使用 reduceByKey 而不是 groupByKey 来完成按键汇总？",
          "options": [
            "groupByKey 属于窄依赖，而 reduceByKey 属于宽依赖",
            "reduceByKey 会在 Shuffle 网络传输前先在 Map 端进行局部预聚合，显著降低网络 I/O 和 OOM 风险",
            "groupByKey 不支持分布式运行，只能在 Driver 单机执行",
            "reduceByKey 会跳过所有 Transformation 惰性求值直接落盘"
          ],
          "answerIndex": 1,
          "explanation": "两者都是宽依赖并会触发 Shuffle，但 reduceByKey 自带类似 Combiner 的 Map 端预聚合，能大幅减少跨节点传输的数据体积。"
        },
        {
          "chapterId": "ch10",
          "difficulty": "基础",
          "question": "在以下 Spark 算子中，属于 Action（行动算子，会立即触发作业执行）的是？",
          "options": [
            "map()",
            "filter()",
            "flatMap()",
            "collect()"
          ],
          "answerIndex": 3,
          "explanation": "map、filter、flatMap 均为惰性求值的 Transformation 转换算子，只记录血缘 DAG；collect() 等行动算子才真正触发集群计算并返回结果。"
        },
        {
          "chapterId": "ch10",
          "difficulty": "综合",
          "question": "关于 Spark 1.2/2.0 后默认采用的 Sort Shuffle 相对于早期 Hash Shuffle 的核心改进，表述正确的是？",
          "options": [
            "将每个 Map Task 输出的文件数从 R 个缩减为 2 个（.data 与 .index），避免海量小文件耗尽句柄与磁盘随机 I/O",
            "取消了所有 Shuffle 磁盘文件，要求集群内存必须大于总数据量 10 倍",
            "把所有数据集中到 Driver 节点进行单线程排序",
            "只允许在 Local 模式下运行，不再支持 YARN"
          ],
          "answerIndex": 0,
          "explanation": "Hash Shuffle 生成 M × R 个小文件导致扩展性崩溃；Sort Shuffle 每个 Map 仅产出数据与索引 2 个文件（总数 2 × M），大幅提升大规模作业稳定性。"
        }
      ]
    },
    {
      "id": "M4",
      "isPlaceholder": false,
      "title": "实时流、图计算与可视化",
      "summary": "聚焦高时效动态流数据、大规模图结构与可视化认知呈现：系统讲解流计算架构（Storm 与 Spark Streaming）、批流统一引擎 Flink、基于 BSP 模型的图计算框架 Pregel，以及数据可视化工具与分析实践。",
      "infographic": "modules/M4_stream/images/M4_infographic.svg",
      "gallery": [],
      "slides": [
        {
          "title": "第三篇（下）：流计算、Apache Flink、图计算与数据可视化",
          "pdf": "modules/M4_stream/M4_slides.pdf",
          "pptx": "modules/M4_stream/M4_slides.pptx"
        }
      ],
      "aiMedia": [],
      "chapters": [
        {
          "id": "ch11",
          "name": "第11章 流计算",
          "overview": "针对持续到达的动态流数据难以用传统批处理满足实时响应的问题，阐明流计算特征、三阶段处理流程、Storm 拓扑元组模型及 Spark Streaming 微批处理机制。",
          "keyPoints": [
            {
              "title": "流数据特征与实时计算",
              "summary": "流数据具有持续快速到达、潜在无穷、顺序可控性差等特征，价值随时间流逝而降低；传统关系数据库与 MapReduce 离线批处理均无法满足秒级至毫秒级实时响应需求。",
              "detail": "传统批处理遵循“先静态持久化存储，再批量查询计算”的假设，但现实中大量数据像水流一样持续产生（如金融交易、点击流、IoT 传感器）。流数据具备五大典型特征：数据实时到达、次序独立且可能乱序、规模庞大且无限无界、数据易逝（通常无法全部持久化重读）以及处理价值随延迟呈指数衰减。因此流计算采取“内存驻留、事件驱动、即来即算”的范式，将时效性从小时级压缩至毫秒/秒级。",
              "example": "信用卡盗刷风控必须在刷卡请求发出的 100ms 内 完成异常判定并拦截；如果等到半夜 T+1 批处理再发现异常，资金早已被转走。",
              "pitfall": "实时流计算并非追求“任何场景都要毫秒级”——许多统计看板 1–5 秒更新一次就足够了，盲目追求极低延迟反而会抬高运维成本与丢数风险。"
            },
            {
              "title": "流计算三阶段处理流程",
              "summary": "流计算涵盖数据实时采集（Agent、Collector 与 Store 三层架构）、流处理引擎持续内存计算，以及实时查询服务主动向用户推送结果三个核心阶段。",
              "detail": "完整的实时流计算系统遵循“数据采集 → 数据处理 → 结果服务”三阶段流水线：采集层通过 Flume/Logstash/Kafka 将多源异构事件解耦缓冲并平滑流量毛刺；处理层由流式引擎（Storm/Spark Streaming/Flink）执行过滤、连接、状态累加与时间窗口聚合；服务层将实时计算结果写入低延迟存储（Redis/HBase/Elasticsearch/ClickHouse）或直接推送至大屏仪表盘与告警规则引擎。",
              "example": "典型“双十一”实时大屏链路：订单支付网关 → Kafka → Flink 窗口实时求和 → Redis/Druid → 前端每秒刷新曲线。",
              "pitfall": "流处理系统中绝不能缺少消息队列缓冲层（如 Kafka）：若让业务系统直接 RPC 同步调用流计算引擎，一旦下游抖动或升级就会反向拖垮上游交易主链路。"
            },
            {
              "title": "Storm 拓扑与元组抽象模型",
              "summary": "Storm 将流数据抽象为无限 Tuple 序列，由 Spout 注入并经 Bolt 构成 Topology，支持 Shuffle 与 Fields 等 6 种分组路由。",
              "detail": "Apache Storm 是经典的原生逐条流计算框架，用 Topology（拓扑） 表示一个常驻不停止的有向无环流处理网络。拓扑内含两类核心组件：Spout（数据源喷口） 负责从 Kafka 等外部源源不断地读取并发射元组；Bolt（处理单元螺栓） 负责执行过滤、计算、写库或继续向下游发射。数据基本单元是 Tuple（元组，命名值列表），上下游间通过分组策略（如 Shuffle 随机轮询、Fields 按字段哈希）控制数据流向。",
              "example": "WordCount Topology：SentenceSpout 发射句子 → ShuffleGrouping 随机分发给 SplitBolt 切词 → FieldsGrouping(\"word\") 确保相同单词发往同一 CountBolt 精准累加。",
              "pitfall": "如果把 SplitBolt → CountBolt 之间的分组策略错配成 ShuffleGrouping，同一个单词会被拆散到不同 Task 中统计，最终词频结果一定是错的！"
            },
            {
              "title": "Storm 主从架构与无状态容错",
              "summary": "Storm 采用 Master-Worker 架构，Nimbus 分发任务、Supervisor 启停进程；二者均快速失败且无状态，依赖 ZooKeeper 协调恢复。",
              "detail": "Storm 采用主从架构：Nimbus（类似 JobTracker，负责接收任务、分配调度与监控）、Supervisor（驻留各工作节点，负责启停本机 Worker 进程）与 ZooKeeper（负责全集群协调与心跳状态持久化）。Storm 巧妙地设计成 Nimbus 和 Supervisor 本身无状态（Stateless）——所有调度元数据都存在 ZooKeeper 中，即使 Nimbus 短暂宕机，正在运行的 Worker 进程依然不受影响，实现快速恢复。",
              "example": "数据可靠性保障靠 Acker 机制（异或树追踪 Tuple 衍生链）：当下游 Bolt 全部 ack 成功，异或值为 0 即通知 Spout 确认消费；超时未归零则由 Spout 触发 fail() 重发（至少一次语义）。",
              "pitfall": "Storm 早期原生架构的短板是吞吐量相对受限、且原生状态管理较弱，难以轻松实现精确一次（Exactly-Once）语义；工程上后来常配合 Trident 微批或迁移到 Flink。"
            },
            {
              "title": "Spark Streaming 微批离散流",
              "summary": "以固定时间片（通常 0.5 至 2 秒）将输入流切分为离散化数据流 DStream 并转换为 RDD 序列执行，兼容批流逻辑与 RDD 容错，但难以达到毫秒级延迟。",
              "detail": "Spark Streaming 没有另起炉灶重造逐条流引擎，而是采用“微批处理（Micro-Batch）”巧思：按固定时间间隔（如 1 秒、2 秒）将无界数据流切分为一连串极小的静态 Batch，内部抽象为 DStream（Discretized Stream，离散化流），本质上就是一个随时间推移不断生成的 RDD 序列。因此它能直接复用 Spark 成熟的 RDD 生态（SQL/MLlib）并获得极高吞吐与简单容错，但代价是最小端到端延迟通常受限于批间隔（亚秒～秒级）。",
              "example": "设置批间隔 Seconds(5) 时，系统每 5 秒就把这段时间到达的 Kafka 数据打包成一个新 RDD，执行熟悉的 flatMap / reduceByKey 转换。",
              "pitfall": "注意区分 Batch Interval（批间隔，多久切一批） 与 Window Duration（窗口长度，一共回看多久的数据）、Slide Duration（滑动步长，多久输出一次窗口结果）——后两者必须是批间隔的整数倍。"
            }
          ]
        },
        {
          "id": "ch12",
          "name": "第12章 Flink",
          "overview": "为解决传统中心化数据库过载与 Lambda 架构双套引擎运维复杂的问题，系统解析新一代流处理引擎 Flink 的批流一体特性、三层技术栈、主从架构及编程实践。",
          "keyPoints": [
            {
              "title": "流处理架构与批流一体",
              "summary": "以共享消息队列和有状态流处理层替代集中式事务数据库，将有界批数据视作无界流的特殊子集，实现流批统一引擎并消除 Lambda 架构的多系统运维开销。",
              "detail": "早期大数据架构常采用 Lambda 架构（维护一套 Spark/Hive 离线批处理链路 + 一套 Storm 实时流链路，查询时合并结果），导致“两套代码、双倍运维、口径难对齐”。Apache Flink 提出批流一体（True Streaming）核心世界观：把无界实时流视为最通用的本质，把有界批数据视为流的一种特例（Kappa 架构思想），用同一套事件驱动引擎与 API 同时覆盖毫秒级流计算和海量批处理。",
              "example": "Flink 处理数据时每到达一条记录立刻触发算子计算（原生逐条流，不像 Spark Streaming 先攒批），因此能轻松实现几十毫秒级的端到端延迟。",
              "pitfall": "虽然 Lambda 与 Kappa 架构都被广泛讨论，但若历史数据需要极复杂回溯重算且团队已有成熟 Hive 离线数仓，很多企业依然采用渐进式演进策略，并非一刀切推翻。"
            },
            {
              "title": "高吞吐低延迟与窗口状态",
              "summary": "实现 Google Dataflow 模型，兼具毫秒级延迟与高吞吐；提供时间与计数驱动的翻滚、滚动及会话窗口，并支持有状态计算与精确一次（Exactly-Once）容错。",
              "detail": "Flink 能同时兼顾“高吞吐”与“低延迟”，归功于精细的网络缓冲刷新策略与一等公民级的状态窗口能力。围绕乱序事件流，Flink 区分三种时间语义：Event Time（事件发生时间）、Ingestion Time（进入 Flink 时间） 与 Processing Time（算子处理时间），并通过 Watermark（水位线） 机制在“等待迟到数据以保准确”和“及时触发窗口输出以保低延迟”之间取得可控平衡。",
              "example": "当设置允许最大乱序 5 秒时，Watermark = 当前观察到的最大事件时间 - 5s；只有当 Watermark 越过窗口结束时间（如 10:00:00），该窗口才会触发最终聚合计算。",
              "pitfall": "如果业务场景涉及跨网络传输延迟、移动端离线补传或历史日志回放，必须使用 Event Time + Watermark；若误用 Processing Time，同一份历史数据每次重跑的结果都会不同。"
            },
            {
              "title": "独立内存管理与增量迭代",
              "summary": "Flink 通过二进制序列化自主管理 JVM 内存以规避垃圾回收导致的停顿与溢出；同时支持增量迭代优化，仅聚焦热点变化数据重算从而缩减后续迭代规模。",
              "detail": "在 JVM 之上跑大型流式状态容易引发频繁 Full GC 卡顿与内存溢出。Flink 抛弃把大量对象直接交给 JVM 堆管理的做法，自主设计了托管内存管理器（MemoryManager），将对象序列化为紧凑的二进制字节数组存放在预分配内存页中，直接基于二进制做排序与哈希比较，大幅减少 GC 停顿并支持内存不足时优雅溢写磁盘。此外，Flink 支持原生循环迭代（Iterate），让图算法和机器学习只计算每轮发生变化的数据子集（增量迭代）。",
              "example": "连接百万级活跃用户的状态窗口时，配合 RocksDB 状态后端（本地 SSD + 增量 Checkpoint），Flink 可以可靠维护远超单机内存容量的 TB 级大状态。",
              "pitfall": "不要误以为所有 Flink 作业都在用 JVM 默认堆存状态——大数据量生产任务通常会切换为 EmbeddedRocksDBStateBackend，以换取超大状态容量与稳定性。"
            },
            {
              "title": "三层技术栈与主从执行架构",
              "summary": "技术栈分物理部署层、Runtime 核心层与 API&Libraries 层；运行时由 JobManager 协调资源并向 TaskManager 分发任务。",
              "detail": "Flink 运行时由三层技术栈（底层 Deploy 部署层、核心 Runtime 引擎层、上层 API 与生态库）支撑，集群采用经典主从协同架构：JobManager 负责调度执行图、协调 Checkpoint 与故障恢复；TaskManager 是实际工作节点，按 Task Slot（任务槽） 隔离内存并并发执行具体 Subtask。同一作业的不同算子可通过 Operator Chaining（算子链） 合并进同一个线程内直接传递对象，省去序列化与线程切换开销。",
              "example": "假设 2 台 TaskManager 各配 4 个 Slot，则集群总共有 8 个可用并行槽；若一个作业设置全局并行度为 6，则默认会占用 6 个 Slot 执行（允许不同算子共享 Slot）。",
              "pitfall": "Flink 中 TaskManager 内的 Slot 只隔离内存，不严格隔离 CPU——同一 TaskManager 上的所有 Slot 共享该进程的 JVM 与 CPU 资源。"
            },
            {
              "title": "四级分层编程模型抽象",
              "summary": "提供从底层有状态数据流、核心 DataStream/DataSet API、关系 Table API 到最高层 SQL 接口的四级统一编程抽象。",
              "detail": "Flink 提供从底层灵活到高层易用的四级分层 API 抽象：① 最底层 Stateful Stream Processing（ProcessFunction）：可直接操作原始事件、托管状态与定时器，实现复杂自定义逻辑；② DataStream / DataSet API：核心算子层（map、keyBy、window、reduce）；③ Table API：面向结构化表的声明式函数编程接口；④ 最顶层 Flink SQL：完全基于标准 SQL 的批流统一查询语言，让分析师零 Java/Scala 代码即可构建实时数仓。",
              "example": "最常用的 Flink 实时词频统计骨架如下（演示 DataStream + 窗口聚合模式）。",
              "pitfall": "初学者常纠结该学 DataStream 还是 Flink SQL：常规 ETL 与实时大屏优先用 Flink SQL / Table API（开发快、自带优化器）；涉及复杂状态机或自定义乱序定时器才下沉到 ProcessFunction。",
              "code": "env.socketTextStream(\"localhost\", 9999)\n   .flatMap((line, out) -> { for (String w : line.split(\" \")) out.collect(Tuple2.of(w, 1)); })\n   .keyBy(t -> t.f0)\n   .window(TumblingProcessingTimeWindows.of(Time.seconds(5)))\n   .sum(1)\n   .print();"
            },
            {
              "title": "三大典型应用与检查点机制",
              "summary": "涵盖事件驱动型应用（本地状态访问、异步增量检查点与保存点 Savepoint 升级）、批量与连续流式数据分析应用，以及低延迟持续数据流水线应用。",
              "detail": "Flink 支撑三大典型应用：事件驱动型应用（实时欺诈风控、异常告警）、数据分析型应用（实时指标报表、滚动窗口统计）与 数据管道型应用（CDC 实时同步 MySQL 变更入湖）。其可靠性基石是源于 Chandy-Lamport 分布式快照算法的异步 Checkpoint（检查点） 机制：JobManager 周期性向数据源注入特殊标记 Barrier（屏障），Barrier 随数据流穿过所有算子；当算子收到来自各上游分支的 Barrier 对齐后，异步将自身当前状态快照持久化至 HDFS/S3，从而在任意节点故障时回滚重放并保证 Exactly-Once（精确一次） 语义。",
              "example": "配合支持事务的两阶段提交（2PC）Sink（如 Kafka 事务生产者），Flink 即可实现“Source 偏移 → 算子状态 → 下游存储”全链路端到端精确一次。",
              "pitfall": "区分 Checkpoint 与 Savepoint：Checkpoint 由系统自动周期触发用于故障恢复，作业取消默认清理；Savepoint 则由用户手动触发生成持久化快照，用于发版升级或集群迁移后无损续跑。"
            }
          ]
        },
        {
          "id": "ch13",
          "name": "第13章 图计算",
          "overview": "针对大规模图数据存在内存局部性差、单机受限及 MapReduce 多轮落盘迭代低效的问题，深入讲解 BSP 同步并行模型、Pregel 顶点编程架构及 PageRank 对比。",
          "keyPoints": [
            {
              "title": "图计算痛点与BSP模型",
              "summary": "通用图计算软件分为实时图数据库与基于消息传递的并行批引擎；后者基于 BSP 整体同步并行模型，每个超步依次包含局部计算、消息通信与栅栏同步三组件。",
              "detail": "社交网络、知识图谱、网页链接和金融风控交易网都属于大规模稀疏图（高关联、局部结构复杂）。用传统 MapReduce 或关系型数据库处理图遍历（如最短路径、多跳欺诈圈、PageRank）会因反复全表/全图 JOIN 与每轮落盘产生灾难性 I/O。Google Pregel 采用 BSP（Bulk Synchronous Parallel，整体同步并行） 模型：把整个计算划分为一连串全局同步的 Superstep（超步），每个超步内所有处理器在各自本地内存并行计算并异步发消息，最后通过全局同步屏障（Barrier）统一进入下一超步。",
              "example": "在 10 亿顶点的社交图中寻找 3 度好友：BSP 只需 3 个内存超步传递邻居消息即可完成，而 SQL 自连接 3 次几乎必定导致内存与磁盘爆炸。",
              "pitfall": "BSP 模型的全局同步屏障带来著名的“木桶效应（Straggler）”：如果某个分区顶点度数极高（如千万粉丝大 V 节点），所有其他已完成计算的节点都必须原地等待该慢节点完成当前超步。"
            },
            {
              "title": "顶点中心超步迭代模型",
              "summary": "采用以顶点为中心的纯消息传递模型，各顶点在超步中并行执行 Compute() 读取上一超步消息并更新状态，无需计算时调用 VoteToHalt() 转为非活跃态。",
              "detail": "Pregel 提出“以顶点为中心（Think Like a Vertex）”的直观编程范式：开发者只需重写顶点自身的 Compute(messages) 函数，在超步 S 中每个活跃顶点做三件事：① 读取上一超步 S-1 发来的所有消息；② 更新自身顶点值与状态；③ 沿出边向其他顶点发送将在超步 S+1 可见的消息，随后可主动调用 VoteToHalt() 进入休眠。当所有顶点都处于休眠状态且无待投递消息时，整个图计算自动收敛终止（若休眠顶点收到新消息，会被自动重新唤醒）。",
              "example": "以“求全图最大值”为例：每个顶点把当前值发给邻居；若收到比自己更大的值就更新并继续广播，否则投票休眠 VoteToHalt()；几轮超步后全部节点均持有全局最大值并自动停机。",
              "pitfall": "超步 S 内发出的消息只能在超步 S+1 被读取，绝不能在同一超步内立即生效——这是避免并行竞态条件、保证计算结果确定性的关键约束。"
            },
            {
              "title": "Combiner与Aggregator协同",
              "summary": "对于满足交换律与结合律的操作，可启用 Combiner 在发送前合并发往同顶点的消息以降低通信开销，并利用 Aggregator 在超步间完成全图局部归约与全局协同。",
              "detail": "在大规模集群中，如果某个大 V 顶点同时向同一分区内目标顶点发送上百万条冗余消息，网络带宽会瞬间被打满。Pregel 提供两类协同优化原语：Combiner（消息合并器） 在发送端把发往同一目标顶点的多条可交换/结合消息提前合并成 1 条（如把多条增量求和或取最大）；Aggregator（全局聚合器） 则在超步间收集全图所有顶点的局部统计值（如全图收敛误差总和、活跃顶点数），归约成单一全局数值并广播给下一超步的所有顶点。",
              "example": "在 PageRank 迭代中，可以利用 Aggregator 每轮统计所有顶点本轮权值变化绝对值之和 delta_sum；一旦 delta_sum < 1e-6，全局通知所有顶点提前终止迭代。",
              "pitfall": "Combiner 只能合并发往同一目标顶点且满足结合/交换律的消息；对于需要保留每条独立发送者信息的场景，绝不能随意开启 Combiner。"
            },
            {
              "title": "拓扑冲突处理与主从容错机制",
              "summary": "图拓扑修改遵循先删边后删点、先加点后加边的局部有序原则并支持自定义 Handler；Master 按哈希取模划分分区，通过 Ping 心跳与超步检查点恢复失效分区。",
              "detail": "Pregel 允许顶点在运行期动态增删顶点与边（Topology Mutation）。当同一超步里多个顶点发出的拓扑修改请求产生冲突（如同时删除同一条边，或先删点再往该点加边）时，框架遵循两条内置局部有序规则：① 先删边后删点；② 先加点后加边，且未覆盖的极端冲突交给开发者自定义的 Handler 解决。在容错方面，Master 按顶点 ID 哈希取模划分分区并分发给 Worker，借助周期性 Ping 心跳探测节点存活，每隔若干超步将分区状态保存为检查点（Checkpoint）；一旦某 Worker 宕机，只需回滚恢复到最近检查点重算后续超步即可。",
              "example": "相比每步都要全图重启的策略，如果每 10 个超步存一次检查点，第 43 步发生单机宕机时只需从第 40 步检查点重新跑 3 个超步。",
              "pitfall": "若某个 Worker 失联，Pregel 的标准恢复是让集群协调回退到上一检查点（或者在开启日志机制时仅对缺失分区重放消息），并非依赖单机本地硬盘副本。"
            },
            {
              "title": "PageRank在Pregel与MR对比",
              "summary": "在 PageRank（0.15/N+0.85*sum）迭代中，MapReduce 将图视作键值对每轮传递整图链接产生大量 I/O，而 Pregel 驻留内存按顶点超步高效收敛。",
              "detail": "经典网页排名算法 PageRank 公式为 PR(u) = (1 - d)/N + d × Σ(PR(v)/L(v))（通常阻尼系数 d = 0.85）。用 MapReduce 实现时，每轮迭代都必须把“整个图的邻接表结构 + 当前 PR 值”打包重新 Shuffle 写入并读出 HDFS，图结构本身不会变却被反复无意义搬运；而 Pregel 直接把整张图与顶点状态驻留分布式内存，每轮超步只在网络中传递极轻量的 PR 数值消息，执行效率往往提升一个数量级以上。",
              "example": "当图包含 10 亿条边、需要迭代 30 轮时，MapReduce 要反复读写几十 TB 的图拓扑结构；Pregel 仅在初始化加载一次图，后续 30 轮内存超步只传浮点数权重贡献值。",
              "pitfall": "计算 PageRank 时要特别注意“悬挂节点（Dangling Nodes，出度为 0 的页面）”——如果不把它们的权重均匀重分配回全图，总权重会随迭代不断泄漏归零。"
            }
          ]
        },
        {
          "id": "ch14",
          "name": "第14章 数据可视化",
          "overview": "面对海量多维数据超出人类直接认知与快速决策能力的问题，介绍数据可视化的基本概念、四大核心作用、五大类主流工具矩阵及典型交互分析案例。",
          "keyPoints": [
            {
              "title": "数据可视化概念与演进",
              "summary": "将数据项映射为单个图元素并呈现多维属性值，从 1854 年霍乱地图、南丁格尔鸡冠花图演进至计算机图形学与大数据时代，助力高效洞察数据内在规律。",
              "detail": "数据可视化（Data Visualization）通过将抽象的数据属性映射为人类视觉系统最敏感的图形通道——位置、长度、角度、面积、颜色与形状，把原本枯燥的百万行数字转化为一目了然的模式与异常。历史上诸多经典案例印证了它的价值：1854 年约翰·斯诺绘制伦敦霍乱地图精准锁定污染水井；南丁格尔用玫瑰图（鸡冠花图）直观揭露野战医院卫生条件才是士兵主要死因，推动了医疗制度改革。",
              "example": "著名的“安斯库姆四重奏（Anscombe's Quartet）”中四组数据的均值、方差与相关系数几乎完全相同，但只要画出散点图就会发现分布形态截然不同——这正是不可只看汇总统计量而必须可视化的经典证明。",
              "pitfall": "视觉通道辨识度有高低之分：人类对“位置和长度”（条形图、折线图）的精确判断远高于“角度和面积”（饼图、气泡图），因此对比数值大小时优先选柱状图而非扇区过多的饼图。"
            },
            {
              "title": "大数据可视化的四大作用",
              "summary": "承担实时观测跟踪动态参数、引导用户通过调整设置参与交互探索分析、借助关系图谱辅助理解复杂关联，以及以直观图表新闻增强数据吸引力四大职能。",
              "detail": "在大数据全链路中，可视化不只是“画几张漂亮 PPT”，而是承担四大关键职能：① 实时观测：像驾驶舱仪表盘一样持续监控服务器负载、交易量与攻击态势；② 交互探索：允许用户通过缩放、筛选、下钻主动参与假设验证；③ 关联理解：依托节点-连线图谱展示海量实体间盘根错节的拓扑依赖；④ 叙事传播：借助动态信息图表与数据新闻降低跨领域沟通门槛，提升数据洞察的说服力与吸引力。",
              "example": "比如双十一监控大屏承担“实时观测”，运营团队在 BI 看板里按城市与类目逐层下钻定位下滑原因则属于“交互探索”。",
              "pitfall": "切勿为追求酷炫而在仪表盘里堆砌 3D 饼图或过度动画——误导性的透视畸变和闪烁装饰反而会掩盖真实数据异常、增加阅读认知负荷。"
            },
            {
              "title": "入门与信息图表可视化工具",
              "summary": "入门工具以 Excel 为代表；信息图表工具包括在线制图接口 Google Chart API、支持复杂网页交互的 D3 库，以及拖拽式 BI 工具 Tableau 与大数据魔镜。",
              "detail": "根据技术门槛与定制能力，入门与信息图表工具形成阶梯格局：入门级工具（如 Excel）零代码、普及度高，适合万级到十万级小样本快速统计作图；轻量在线制图 API（如 Google Chart API）适合网页快速嵌入；编程式交互库（如 D3.js、ECharts）直接操控 SVG/Canvas/DOM，拥有极高自定义自由度，可打造复杂的网页动态交互视觉效果；拖拽式 BI 平台（如 Tableau、大数据魔镜、Power BI）兼顾专业美观与业务零代码自助探索。",
              "example": "本项目网站的“知识图谱”和“原理分步演示沙盒”采用原生 SVG 动态映射，思路与 D3.js 数据驱动视图（Data-Driven Documents）完全相通。",
              "pitfall": "选择工具时要区分“报表容量”：Excel 在百万行以上极易卡死崩盘，面对海量大数据应先由 Hive/Spark/ClickHouse 完成聚合汇总，再交由前端或 BI 工具渲染。"
            },
            {
              "title": "地图时间线与高级分析工具",
              "summary": "地图呈现选用 Fusion Tables 与 Leaflet；时序串联依托 Timetoast 与 Xtimeline；统计与图谱分析采用 R、Weka 与 Gephi。",
              "detail": "面对空间、时序与高维关系三类特殊大数据，通用柱状/折线图往往力不从心，需要借助专有可视化与高级分析工具：地理空间地图工具（如 Fusion Tables、Leaflet、Mapbox）将经纬度数据渲染为热力图、飞线与轨迹图层；时间线工具（如 Timetoast、Xtimeline）擅长串联历史事件演进脉络；高级统计与图谱分析工具（如 R 语言 ggplot2、Weka、Gephi）则把数据挖掘算法与可视化紧密结合，用于社区发现、聚类评估与百万级复杂网络布局。",
              "example": "做城市出租车热点分析用 Leaflet 叠加 GPS 轨迹热力图；分析论文引用网络或微博大 V 传播拓扑则将边列表导入 Gephi 计算模块度与中心性后着色渲染。",
              "pitfall": "教材提及的 Google Fusion Tables 已于 2019 年底正式关停服务，实际工程项目做交互地图应选用 Leaflet、ECharts Geo 或 Mapbox 等现代替代方案。"
            },
            {
              "title": "人机交互闭环与典型应用案例",
              "summary": "遵循“数据—可视化—感知认知—设置探索”交互分析闭环，已广泛应用于全球实时攻击态势图、互联网网站关联地图、编程语言影响力网络与 3D 路由追踪。",
              "detail": "高水平的大数据可视化不是静态单向输出，而是遵循“数据 → 可视化映射 → 人类感知认知 → 参数调整与探索 → 反向过滤新数据”的人机交互闭环。通过将计算机的高速计算能力与人类的直觉模式识别能力耦合，分析者可以在数秒内完成“总览 → 缩放过滤 → 按需查看详情”（Shneiderman 视觉信息搜索准则）。这已广泛用于全球网络实时攻击态势图、互联网站点关联图、编程语言影响力演进与 3D 路由追踪等前沿领域。",
              "example": "本网站自带的“17 章知识图谱”就体现了交互闭环：先展示全书 17 章总览（Overview），点击筛选或拖拽节点（Zoom & Filter），再高亮前后置关系并一键跳转章节详情（Details-on-demand）。",
              "pitfall": "千万不要把所有原始点一股脑全画在屏幕上（导致严重“视觉遮挡 Overplotting”）；海量数据渲染前应先采用抽样、分箱聚合（Binning）或层级聚类。"
            }
          ]
        }
      ],
      "stepDemos": [
        {
          "chapterId": "ch12",
          "demoTitle": "Flink 作业调度与流式检查点容错机制",
          "nodes": [
            {
              "id": "client",
              "label": "Job Client",
              "x": 16,
              "y": 24
            },
            {
              "id": "jm",
              "label": "JobManager",
              "x": 46,
              "y": 24
            },
            {
              "id": "tm",
              "label": "TaskManager",
              "x": 80,
              "y": 24
            },
            {
              "id": "source",
              "label": "消息队列数据源",
              "x": 24,
              "y": 74
            },
            {
              "id": "state",
              "label": "远程持久化检查点",
              "x": 80,
              "y": 74
            }
          ],
          "edges": [
            {
              "id": "e1",
              "from": "client",
              "to": "jm",
              "label": "1.提交Flink作业"
            },
            {
              "id": "e2",
              "from": "jm",
              "to": "tm",
              "label": "2.分配资源与任务"
            },
            {
              "id": "e3",
              "from": "source",
              "to": "tm",
              "label": "3.流入实时事件流"
            },
            {
              "id": "e4",
              "from": "tm",
              "to": "jm",
              "label": "4.回报状态变更"
            },
            {
              "id": "e5",
              "from": "tm",
              "to": "state",
              "label": "5.异步写检查点"
            },
            {
              "id": "e6",
              "from": "jm",
              "to": "client",
              "label": "6.返回执行结果"
            }
          ],
          "steps": [
            {
              "stepTitle": "客户端提交 Flink 作业至 JobManager",
              "activeNodes": [
                "client",
                "jm"
              ],
              "activeEdges": [
                "e1"
              ],
              "caption": "应用程序首先提交至 Job Client，随后由 Job Client 将作业提交给作为 Master 节点的 JobManager 统筹执行。"
            },
            {
              "stepTitle": "JobManager 分配资源并向 TaskManager 下发任务",
              "activeNodes": [
                "jm",
                "tm"
              ],
              "activeEdges": [
                "e2"
              ],
              "caption": "JobManager 负责协调所需计算资源并将具体算子任务分发给作为 Slave 节点的各个 TaskManager。"
            },
            {
              "stepTitle": "TaskManager 订阅事件流并执行本地有状态计算",
              "activeNodes": [
                "source",
                "tm"
              ],
              "activeEdges": [
                "e3"
              ],
              "caption": "TaskManager 启动执行线程，从消息队列持续读取事件流并在本地内存维护中间状态，避免频繁远程查询事务数据库。"
            },
            {
              "stepTitle": "周期异步写入检查点并向主节点回报状态",
              "activeNodes": [
                "tm",
                "state",
                "jm"
              ],
              "activeEdges": [
                "e5",
                "e4"
              ],
              "caption": "TaskManager 以异步增量方式周期性将一致性状态快照写入远程持久化存储（检查点），同时向 JobManager 报告任务状态变更。"
            },
            {
              "stepTitle": "保障精确一次语义并向客户端反馈结果",
              "activeNodes": [
                "tm",
                "jm",
                "client"
              ],
              "activeEdges": [
                "e4",
                "e6"
              ],
              "caption": "故障发生时可依据检查点恢复到一致状态并实现精确一次容错；作业结果最终持续输出或返回给 Job Client。"
            }
          ]
        },
        {
          "chapterId": "ch13",
          "demoTitle": "Pregel 基于 BSP 模型的超步迭代与容错流程",
          "nodes": [
            {
              "id": "master",
              "label": "Master 协调节点",
              "x": 50,
              "y": 20
            },
            {
              "id": "w1",
              "label": "Worker 1 分区",
              "x": 20,
              "y": 52
            },
            {
              "id": "w2",
              "label": "Worker 2 分区",
              "x": 80,
              "y": 52
            },
            {
              "id": "ckpt",
              "label": "持久化检查点",
              "x": 50,
              "y": 82
            }
          ],
          "edges": [
            {
              "id": "p1",
              "from": "master",
              "to": "w1",
              "label": "划分分区与指令"
            },
            {
              "id": "p2",
              "from": "master",
              "to": "w2",
              "label": "下发超步指令"
            },
            {
              "id": "p3",
              "from": "w1",
              "to": "w2",
              "label": "异步批量发消息"
            },
            {
              "id": "p4",
              "from": "w2",
              "to": "w1",
              "label": "跨分区投递消息"
            },
            {
              "id": "p5",
              "from": "w1",
              "to": "master",
              "label": "栅栏同步汇报"
            },
            {
              "id": "p6",
              "from": "w2",
              "to": "master",
              "label": "汇报活跃顶点数"
            },
            {
              "id": "p7",
              "from": "w1",
              "to": "ckpt",
              "label": "超步初写检查点"
            },
            {
              "id": "p8",
              "from": "ckpt",
              "to": "w2",
              "label": "加载检查点恢复"
            }
          ],
          "steps": [
            {
              "stepTitle": "Master 按顶点哈希划分图分区并启动超步",
              "activeNodes": [
                "master",
                "w1",
                "w2"
              ],
              "activeEdges": [
                "p1",
                "p2"
              ],
              "caption": "Master 通过默认函数 hash(ID) mod N 将大图划分为多个分区分配给各 Worker，加载输入后所有顶点置为活跃状态并启动超步。"
            },
            {
              "stepTitle": "超步开始时保存分区检查点以支持故障回滚",
              "activeNodes": [
                "w1",
                "w2",
                "ckpt"
              ],
              "activeEdges": [
                "p7"
              ],
              "caption": "在超步开始阶段，Master 通知各 Worker 将所辖分区的顶点值、边值及接收到的消息写入持久化存储作为检查点。"
            },
            {
              "stepTitle": "活跃顶点并行执行 Compute() 并异步传递消息",
              "activeNodes": [
                "w1",
                "w2"
              ],
              "activeEdges": [
                "p3",
                "p4"
              ],
              "caption": "各分区为活跃顶点并行调用 Compute() 处理上一超步消息，在本地 Combiner 可选合并后将新消息异步批量发送至目标顶点，供下一超步读取。"
            },
            {
              "stepTitle": "全局栅栏同步并汇总下一超步活跃顶点数量",
              "activeNodes": [
                "w1",
                "w2",
                "master"
              ],
              "activeEdges": [
                "p5",
                "p6"
              ],
              "caption": "所有计算与消息发送在本超步栅栏同步前结束，Worker 向 Master 报告下一超步仍活跃的顶点数；若全图皆非活跃且无在途消息则计算终止。"
            },
            {
              "stepTitle": "心跳检测失效节点并基于检查点恢复计算",
              "activeNodes": [
                "master",
                "ckpt",
                "w2"
              ],
              "activeEdges": [
                "p2",
                "p8"
              ],
              "caption": "Master 周期性发送 Ping 检测 Worker 存活；若某 Worker 失效，Master 将其分区重分配给正常 Worker 并从最近超步检查点重新加载恢复。"
            }
          ]
        },
        {
          "chapterId": "ch11",
          "demoTitle": "实时流计算三阶段流水线（采集 · 处理 · 服务）",
          "nodes": [
            {
              "id": "src",
              "label": "多源事件流",
              "x": 12,
              "y": 50
            },
            {
              "id": "kafka",
              "label": "Kafka 缓冲层",
              "x": 33,
              "y": 50
            },
            {
              "id": "win",
              "label": "窗口/算子处理",
              "x": 56,
              "y": 26
            },
            {
              "id": "state",
              "label": "状态/Checkpoint",
              "x": 56,
              "y": 76
            },
            {
              "id": "sink",
              "label": "Redis/HBase",
              "x": 78,
              "y": 50
            },
            {
              "id": "ui",
              "label": "实时大屏/告警",
              "x": 92,
              "y": 50
            }
          ],
          "edges": [
            {
              "id": "e_s_k",
              "from": "src",
              "to": "kafka",
              "label": "1.削峰写入"
            },
            {
              "id": "e_k_w",
              "from": "kafka",
              "to": "win",
              "label": "2.低延迟订阅"
            },
            {
              "id": "e_w_st",
              "from": "win",
              "to": "state",
              "label": "3.更新/快照状态"
            },
            {
              "id": "e_w_sk",
              "from": "win",
              "to": "sink",
              "label": "4.增量结果落库"
            },
            {
              "id": "e_sk_ui",
              "from": "sink",
              "to": "ui",
              "label": "5.秒级刷新展示"
            }
          ],
          "steps": [
            {
              "stepTitle": "多源事件写入 Kafka 实现解耦与削峰填谷",
              "activeNodes": [
                "src",
                "kafka"
              ],
              "activeEdges": [
                "e_s_k"
              ],
              "caption": "点击日志、订单支付与传感器报文持续高速产生，先异步写入分布式消息队列 Kafka 分区缓冲，防止突发流量直接压垮下游计算节点。"
            },
            {
              "stepTitle": "流处理引擎即时消费并执行窗口聚合",
              "activeNodes": [
                "kafka",
                "win"
              ],
              "activeEdges": [
                "e_k_w"
              ],
              "caption": "Storm / Spark Streaming / Flink 并发订阅 Kafka 分区，在内存中实时执行过滤、清洗、关联与滚动/滑动窗口统计，即来即算。"
            },
            {
              "stepTitle": "维护中间状态并周期性持久化容错快照",
              "activeNodes": [
                "win",
                "state"
              ],
              "activeEdges": [
                "e_w_st"
              ],
              "caption": "对于跨事件累加的计数或会话特征，引擎将状态托管至内存/RocksDB 并异步执行 Checkpoint，确保单机故障后可无损回溯恢复。"
            },
            {
              "stepTitle": "实时写入低延迟存储并驱动大屏与告警",
              "activeNodes": [
                "win",
                "sink",
                "ui"
              ],
              "activeEdges": [
                "e_w_sk",
                "e_sk_ui"
              ],
              "caption": "聚合结果以毫秒～秒级推送至 Redis/HBase 或规则告警引擎，直接支撑业务监控大屏刷新与实时风控拦截。"
            }
          ]
        },
        {
          "chapterId": "ch14",
          "demoTitle": "人机交互数据可视化分析闭环流程",
          "nodes": [
            {
              "id": "raw",
              "label": "原始多维数据",
              "x": 14,
              "y": 50
            },
            {
              "id": "prep",
              "label": "清洗与聚合",
              "x": 35,
              "y": 26
            },
            {
              "id": "vis",
              "label": "视觉通道映射",
              "x": 58,
              "y": 26
            },
            {
              "id": "cog",
              "label": "感知与洞察",
              "x": 82,
              "y": 50
            },
            {
              "id": "ctrl",
              "label": "交互筛选设置",
              "x": 47,
              "y": 78
            }
          ],
          "edges": [
            {
              "id": "e_r_p",
              "from": "raw",
              "to": "prep",
              "label": "1.过滤采样分箱"
            },
            {
              "id": "e_p_v",
              "from": "prep",
              "to": "vis",
              "label": "2.位置/颜色/形状"
            },
            {
              "id": "e_v_c",
              "from": "vis",
              "to": "cog",
              "label": "3.模式/异常识别"
            },
            {
              "id": "e_c_ct",
              "from": "cog",
              "to": "ctrl",
              "label": "4.提出新假设"
            },
            {
              "id": "e_ct_p",
              "from": "ctrl",
              "to": "prep",
              "label": "5.调整条件重绘"
            }
          ],
          "steps": [
            {
              "stepTitle": "从海量原始数据完成清洗、分箱与聚合",
              "activeNodes": [
                "raw",
                "prep"
              ],
              "activeEdges": [
                "e_r_p"
              ],
              "caption": "面对百万级以上原始记录，直接绘图会导致严重重叠遮挡（Overplotting）；需先做缺值清洗、抽样或按维度聚合汇总。"
            },
            {
              "stepTitle": "将数据属性精确映射为人类敏感的视觉通道",
              "activeNodes": [
                "prep",
                "vis"
              ],
              "activeEdges": [
                "e_p_v"
              ],
              "caption": "数值对比优先映射到位置与长度（柱状/折线图），类别区分映射到色相，关系拓扑映射为节点与连线（如 D3.js / Gephi / Leaflet）。"
            },
            {
              "stepTitle": "依托视觉认知发现异常趋势与隐藏关联",
              "activeNodes": [
                "vis",
                "cog"
              ],
              "activeEdges": [
                "e_v_c"
              ],
              "caption": "大脑可在百毫秒内捕捉离群点、周期峰谷和聚集簇，远比人工翻阅枯燥的二维数字表格高效。"
            },
            {
              "stepTitle": "交互式调整参数并形成探索闭环",
              "activeNodes": [
                "cog",
                "ctrl",
                "prep",
                "vis"
              ],
              "activeEdges": [
                "e_c_ct",
                "e_ct_p",
                "e_p_v"
              ],
              "caption": "遵循“总览—缩放过滤—按需详情”原则，用户调整时间窗、下钻维度或阈值后实时触发新一轮数据过滤与图表重绘。"
            }
          ]
        }
      ],
      "comparisons": [
        {
          "chapterId": "ch11",
          "title": "批量计算与实时流计算模式对比",
          "dimensions": [
            "处理数据对象",
            "数据到达特征",
            "响应时延要求",
            "数据存储策略",
            "典型应用场景"
          ],
          "items": [
            {
              "name": "批量计算 (MapReduce)",
              "values": [
                "静态历史全量数据（数据仓库或 HDFS 归档）",
                "数据预先存储到位后再启动批量作业处理",
                "分钟级至小时级，重视总体数据吞吐量",
                "先落盘持久化存储，再经离线计算分析",
                "数据仓库周期性报表、离线全量统计分析"
              ]
            },
            {
              "name": "实时流计算 (Storm / Flink)",
              "values": [
                "持续到达的无界动态流数据（数据流元组或事件）",
                "数据快速持续到达且顺序不可控，边到达边处理",
                "秒级乃至毫秒级实时响应，强调低处理时延",
                "不过分关注全量存储，处理后可入库或直接丢弃",
                "实时交通导航调度、电商促销实时监控、点击流推荐"
              ]
            }
          ]
        },
        {
          "chapterId": "ch12",
          "title": "主流流计算框架对比：Storm vs Spark Streaming vs Flink",
          "dimensions": [
            "核心执行模型",
            "处理延迟",
            "吞吐能力",
            "状态与容错语义",
            "批流统一能力",
            "典型技术定位"
          ],
          "items": [
            {
              "name": "Apache Storm",
              "values": [
                "原生逐条事件驱动（Spout 与 Bolt 组成 Topology）",
                "毫秒级极低延迟",
                "单条处理模型下总体吞吐量相对受限",
                "默认无状态计算，支持至少一次（At-Least-Once）消息可靠性",
                "专注实时流计算，缺乏原生统一批处理能力",
                "早期开源分布式实时流计算基准框架"
              ]
            },
            {
              "name": "Spark Streaming",
              "values": [
                "微批处理模型（按 0.5~2 秒时间片切分为 DStream/RDD 序列）",
                "秒级至亚秒级，难以达到毫秒级响应",
                "依托 Spark 引擎具备高吞吐能力",
                "借助 RDD 血统与批调度实现精确一次容错",
                "以批模拟流，便于历史静态数据与实时流数据联合分析",
                "与 Spark 批处理及交互查询紧耦合的准实时流处理组件"
              ]
            },
            {
              "name": "Apache Flink",
              "values": [
                "原生流处理驱动（基于 Google Dataflow 分布式数据流模型）",
                "毫秒级低延迟",
                "兼具高吞吐量与独立内存管理高性能",
                "支持精密有状态计算、事件时间、检查点与精确一次（Exactly-Once）容错",
                "批流一体，将批处理视作流处理的特殊子集（DataStream/DataSet/SQL）",
                "面向事件驱动、连续分析与数据流水线的新一代统一引擎"
              ]
            }
          ]
        },
        {
          "chapterId": "ch13",
          "title": "大规模图计算实现对比：Pregel vs MapReduce（以 PageRank 为例）",
          "dimensions": [
            "数据抽象对象",
            "迭代控制粒度",
            "状态与拓扑传输开销",
            "适用图计算特征"
          ],
          "items": [
            {
              "name": "MapReduce 实现",
              "values": [
                "将网页与链接关系抽象为 <URL, <PR, url_list>> 键值对",
                "按批量作业任务级循环控制，每轮重启 Map 与 Reduce 阶段",
                "每轮迭代均需通过网络与磁盘传递整张静态图链接关系，产生大量序列化与 I/O 开销",
                "面向全量静态批处理，多轮迭代细粒度图算法效率偏低"
              ]
            },
            {
              "name": "Google Pregel 实现",
              "values": [
                "将网络直接视作有向连通图，围绕顶点及其出射边建模",
                "将计算细化到单个顶点，在顶点 Compute() 内通过超步与 VoteToHalt() 控制迭代",
                "图拓扑驻留 Worker 内存，各超步仅沿着出射边异步批量传递精简的 PR 贡献消息",
                "专为多迭代、稀疏结构与细粒度消息传递的大规模图计算设计"
              ]
            }
          ]
        },
        {
          "chapterId": "ch14",
          "title": "五大类大数据可视化工具特性对比",
          "dimensions": [
            "代表性工具",
            "核心适用场景",
            "主要优势特点"
          ],
          "items": [
            {
              "name": "入门级工具",
              "values": [
                "Microsoft Excel",
                "日常统计表格整理与基础折线、柱状、饼状图制作",
                "普及度高、上手门槛低，但样式与色彩定制相对有限"
              ]
            },
            {
              "name": "信息图表与自助 BI 工具",
              "values": [
                "Google Chart API、D3、Tableau、大数据魔镜",
                "网页交互图表渲染、企业日常报表与拖曳式商业智能看板",
                "支持 Voronoi 图与词云等丰富图表，兼顾编程灵活度与拖曳分析效率"
              ]
            },
            {
              "name": "地图与时间线工具",
              "values": [
                "Google Fusion Tables、Modest Maps、Leaflet；Timetoast、Xtimeline",
                "地理空间区域分布展示与按时间轴串联的多维历史事件演变",
                "轻量易嵌入网页与移动端，直观揭示空间聚类与时间演化脉络"
              ]
            },
            {
              "name": "高级分析与图谱工具",
              "values": [
                "R、Weka、Gephi",
                "大数据集统计建模、机器学习挖掘结果呈现与社交图谱关系可视化",
                "统计与图网络算法能力强大，适合深度科研与复杂网络结构洞察"
              ]
            }
          ]
        }
      ],
      "labs": [
        {
          "chapterId": "ch12",
          "labId": "实验8",
          "title": "Flink初级编程实践",
          "goal": "在 Ubuntu 环境中启动 Flink 本地集群并校验进程状态，运行批处理 WordCount 样例，使用 Netcat 模拟实时单词流完成流式词频统计，并通过 Maven 编译打包自定义 Flink 工程提交运行。",
          "commands": [
            "# 1. 启动 Flink 集群并检查 JobManager / TaskManager 进程",
            "/usr/local/flink/bin/start-cluster.sh",
            "jps",
            "# 2. 提交批处理 WordCount 与 Socket 流式词频统计作业",
            "/usr/local/flink/bin/flink run /usr/local/flink/examples/batch/WordCount.jar",
            "nc -lk 9999",
            "/usr/local/flink/bin/flink run /usr/local/flink/examples/streaming/SocketWindowWordCount.jar --hostname localhost --port 9999",
            "# 3. 使用 Maven 打包并提交自定义 WordCount JAR",
            "/usr/local/maven/bin/mvn -f ~/flinkapp/pom.xml package",
            "/usr/local/flink/bin/flink run --class cn.edu.xmu.WordCount ~/flinkapp/target/simple-project-1.0.jar"
          ]
        }
      ],
      "quizzes": [
        {
          "chapterId": "ch11",
          "question": "流计算之所以强调对新到达事件立即执行内存计算而非先落盘批处理，其秉承的核心理念是？",
          "options": [
            "流数据必须全部持久化到传统关系数据库后才能索引",
            "数据的价值随着时间的流逝而降低",
            "流数据的到达顺序严格可控且数据总量有限",
            "批量计算完全无法使用分布式集群架构"
          ],
          "answerIndex": 1,
          "explanation": "流计算秉承“数据的价值随着时间的流逝而降低”的基本理念，因此事件出现时应立即计算，才能在秒级或毫秒级时延内发挥最大业务价值。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch11",
          "question": "在 Apache Storm 的单词统计 Topology 中，若需确保含有相同单词（word 字段相同）的所有 Tuple 被分发到同一个计数 Bolt 任务中以保证统计准确，应采用哪种 Stream Grouping？",
          "options": [
            "ShuffleGrouping（随机分组）",
            "FieldsGrouping（按照字段分组）",
            "AllGrouping（广播发送）",
            "GlobalGrouping（全局分组）"
          ],
          "answerIndex": 1,
          "explanation": "FieldsGrouping 按照指定字段（如 word）分组，能够保证具有相同字段值的 Tuple 必定分配到同一个 Task 中进行局部累加计数。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch11",
          "question": "在 Storm 集群框架设计中，Nimbus 与 Supervisor 后台进程在意外终止重启后仍能恢复原有状态继续工作，其根本原因在于？",
          "options": [
            "二者均为有状态进程并在本地关系数据库中实时锁定全局事务",
            "二者均为快速失败且无状态设计，将状态信息存放在 ZooKeeper 或本地磁盘中",
            "Master 节点通过点对点长连接直接把所有内存快照同步给客户端",
            "Topology 运行一段时间后会自动退出并将状态写入 HDFS"
          ],
          "answerIndex": 1,
          "explanation": "Nimbus 和 Supervisor 均采用快速失败（Fail-fast）和无状态（Stateless）设计，借助 ZooKeeper 进行协调并存放任务分配等状态信息，因此重启后可快速恢复。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch11",
          "question": "与 Storm 相比，Spark Streaming 难以实现毫秒级极低延迟流计算的主要原因是什么？",
          "options": [
            "Spark Streaming 不支持 Kafka、Flume 或 TCP 套接字等实时输入源",
            "Spark Streaming 将流数据按 0.5~2 秒批处理窗口切分为 DStream 序列，每段数据均需经过 Spark DAG 分解与任务调度",
            "Spark Streaming 每次计算都必须把全部历史静态数据重新写入关系数据库",
            "Spark Streaming 只能运行在单机单线程模式下，无法分布式扩展"
          ],
          "answerIndex": 1,
          "explanation": "Spark Streaming 采用微批处理方式将连续流拆分为时间片（0.5~2s），每个时间片转为一个 RDD 批次并触发 Spark 作业的 DAG 分解与调度开销，因此适合秒级准实时而非毫秒级响应。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch12",
          "question": "与大数据 Lambda 架构相比，Flink 所代表的流处理架构能够有效解决哪一项核心痛点？",
          "options": [
            "彻底取消消息队列，重新恢复单一中心化关系数据库存储所有业务状态",
            "将批处理看作流处理的子集，用一套流处理架构统一处理流计算与批量计算，避免多套系统运维复杂",
            "强制所有实时业务必须退回每天一次或每周一次的周期性离线加载",
            "只支持无状态逐条消息处理，不再保存任何计算中间状态"
          ],
          "answerIndex": 1,
          "explanation": "Lambda 架构同时维护批处理层和实时处理层导致平台复杂度与运维成本过高；流处理架构以消息队列和有状态流处理为核心，并用统一引擎覆盖流与批处理。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch12",
          "question": "在 Apache Flink 编程模型的四级抽象中，自底向上从最底层、最细粒度到最高层声明式接口的正确排列顺序是？",
          "options": [
            "SQL -> Table API -> DataStream/DataSet API -> 有状态数据流（Process Function）",
            "DataStream/DataSet API -> SQL -> Table API -> 有状态数据流（Process Function）",
            "有状态数据流（Process Function） -> DataStream/DataSet API -> Table API -> SQL",
            "Table API -> 有状态数据流（Process Function） -> SQL -> DataStream/DataSet API"
          ],
          "answerIndex": 2,
          "explanation": "Flink 编程模型自底向上依次为：最低级提供细粒度时间与状态控制的有状态数据流（Process Function）、核心 DataStream/DataSet API、关系型 Table API 以及最高层 SQL 接口。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch12",
          "question": "Flink 为事件驱动型应用提供了一种一致性的状态镜像机制，可作为相互兼容应用的初始化点以安全支持应用升级、扩容或 A/B 测试，该机制称为？",
          "options": [
            "保存点（Savepoint）",
            "外键约束（Foreign Key）",
            "哈希分组（HashPartitioner）",
            "离散化流（DStream）"
          ],
          "answerIndex": 0,
          "explanation": "Savepoint（保存点）是 Flink 中的一致性状态镜像，允许在不丢失状态的前提下对应用进行升级、扩容或启动多版本开展 A/B 测试。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch13",
          "question": "在 Google Pregel 图计算框架所遵循的 BSP（整体同步并行）模型中，一个完整超步（Superstep）依次包含哪三个核心组件？",
          "options": [
            "数据切块、三副本写入、块报告汇报",
            "局部计算、通信（Put/Get 交换数据）、栅栏同步（Barrier Synchronization）",
            "Map 映射、Shuffle 排序溢写、Reduce 归约",
            "网页解析、外键 JOIN、定期增量快照"
          ],
          "answerIndex": 1,
          "explanation": "BSP 模型每个超步由三个组件构成：各处理器独立异步执行局部计算、处理器群通过 Put/Get 通信交换数据，以及全局栅栏同步等待所有处理器完成当前超步。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch13",
          "question": "在 Pregel 同一超步中，当多个顶点发出的拓扑改变请求存在增加/删除边和顶点的操作顺序依赖时，“局部有序”机制规定的执行顺序是？",
          "options": [
            "先增加边，再增加顶点，最后同时删除顶点和边",
            "先删除顶点，后删除边，再随机执行增加请求",
            "先删除边、后删除顶点，再先增加顶点、后增加边",
            "跳过拓扑删除请求，仅在下一超步结束时统一增加边"
          ],
          "answerIndex": 2,
          "explanation": "由于删除顶点会连带删除其关联出射边，且新增出射边必须依附于已存在顶点，因此 Pregel 局部有序机制先删边后删点，再先加点后加边。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch14",
          "question": "在《大数据技术原理与应用》介绍的五大类数据可视化工具中，下列工具与其所属类别对应完全正确的是？",
          "options": [
            "D3 属于入门级办公工具，Excel 属于社交图谱高级分析工具",
            "Leaflet 属于轻量级地图框架，Timetoast 属于时间线工具，Gephi 属于社交图谱高级分析工具",
            "Tableau 属于命令行图数据库，Weka 属于移动卫星地图库",
            "Modest Maps 属于时间轴社区网站，Google Chart API 属于离线批处理计算引擎"
          ],
          "answerIndex": 1,
          "explanation": "教材将可视化工具分为五类：入门级（Excel）、信息图表（Google Chart API、D3、Tableau、大数据魔镜）、地图（Google Fusion Tables、Modest Maps、Leaflet）、时间线（Timetoast、Xtimeline）和高级分析（R、Weka、Gephi）。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch11",
          "difficulty": "综合",
          "question": "在实时流计算工程架构中，为什么通常要在业务数据源和流处理引擎之间加入 Apache Kafka 消息队列？",
          "options": [
            "因为 Storm/Flink 只能读取 CSV 文件，不能读取网络流",
            "实现上下游系统解耦、突发流量削峰填谷，并支持多消费组独立订阅与偏移量回放",
            "用于替代 HDFS 作为永久 10 年冷备份归档",
            "因为 Kafka 会自动把 SQL 转换为 Java 字节码"
          ],
          "answerIndex": 1,
          "explanation": "Kafka 作为高吞吐缓冲层可以保护流计算引擎免受突发流量冲击，同时解耦上游业务并提供故障重放与多下游共享能力。"
        },
        {
          "chapterId": "ch12",
          "difficulty": "进阶",
          "question": "在 Apache Flink 中，当存在跨网络传输延迟和移动端离线补传等“乱序数据”场景时，应优先采用哪项机制保障窗口计算准确性？",
          "options": [
            "Processing Time（仅按服务器当前系统时间开窗）",
            "Event Time（事件时间）配合 Watermark（水位线）机制",
            "强制把所有数据发送到一个单线程中睡眠等待 1 小时",
            "关闭 Checkpoint 机制以提升吞吐"
          ],
          "answerIndex": 1,
          "explanation": "Event Time 以事件真实发生时间为基准，Watermark 允许系统容忍可控的乱序延迟并确定何时触发窗口输出，保证结果可复现且准确。"
        },
        {
          "chapterId": "ch12",
          "difficulty": "基础",
          "question": "关于 Flink 中 Checkpoint（检查点）与 Savepoint（保存点）的差别，以下表述正确的是？",
          "options": [
            "Checkpoint 由系统周期自动触发用于故障恢复；Savepoint 由用户手动触发用于作业升级或迁移续跑",
            "Savepoint 只能在作业报错崩溃后自动触发",
            "Checkpoint 只能保存 1 个字节的状态",
            "两者完全相同，没有任何管理和保留策略上的差别"
          ],
          "answerIndex": 0,
          "explanation": "Checkpoint 面向轻量级自动容错恢复（取消作业默认可清理）；Savepoint 则是用户显式创建的稳定状态快照，适合版本升级、A/B 测试与跨集群迁移。"
        },
        {
          "chapterId": "ch13",
          "difficulty": "进阶",
          "question": "在 Google Pregel 图计算框架中，如何判断整个 BSP 超步迭代作业已经全局收敛终止？",
          "options": [
            "固定执行满 10 次超步后强制结束",
            "当所有顶点都调用了 VoteToHalt() 处于休眠状态，且系统中没有任何待投递的消息时",
            "只要有任意 1 个顶点调用了 VoteToHalt() 就立即停止全图计算",
            "由客户端每隔 1 秒随机终止一个 Worker 进程"
          ],
          "answerIndex": 1,
          "explanation": "Pregel 中休眠顶点一旦在下一超步收到新消息就会自动重新唤醒；只有全部顶点休眠且消息队列为空时，计算才真正结束。"
        },
        {
          "chapterId": "ch13",
          "difficulty": "基础",
          "question": "在 Pregel 中，如果需要在每个超步汇总全图所有顶点的误差绝对值之和并广播给下一超步，应该使用哪类机制？",
          "options": [
            "Combiner（消息合并器）",
            "Aggregator（全局聚合器）",
            "ShuffleGrouping（随机分组）",
            "SecondaryNameNode（第二名称节点）"
          ],
          "answerIndex": 1,
          "explanation": "Combiner 仅合并发往“同一个目标顶点”的消息以减少带宽；全图级别的统计归约与广播必须通过 Aggregator 完成。"
        },
        {
          "chapterId": "ch13",
          "difficulty": "综合",
          "question": "同样计算大规模社交网络（10 亿条边）的 PageRank，Pregel 通常比 MapReduce 快一个数量级以上，根本原因是什么？",
          "options": [
            "Pregel 使用了量子计算芯片",
            "MapReduce 每轮迭代都要反复把整张图的静态拓扑结构写读 HDFS 和 Shuffle，而 Pregel 将图驻留内存并仅传递轻量的 PR 权重消息",
            "Pregel 会跳过阻尼系数公式计算，直接随机输出排名",
            "MapReduce 无法处理超过 100 条边的数据"
          ],
          "answerIndex": 1,
          "explanation": "PageRank 属于多轮迭代图算法，MapReduce 无状态磁盘批模型重复搬运未变化的图边表造成巨量 I/O，Pregel 则依靠内存驻留图结构与顶点消息通信高效收敛。"
        },
        {
          "chapterId": "ch14",
          "difficulty": "基础",
          "question": "历史上著名的“1854 年伦敦霍乱地图”（约翰·斯诺）和“南丁格尔鸡冠花图”共同说明了数据可视化的核心价值在于？",
          "options": [
            "用尽可能炫酷的 3D 特效替代统计科学",
            "将多维抽象数据映射为直观图形元素，帮助人类快速发现空间/时间模式与关键异常原因",
            "减少服务器磁盘的物理容量占用",
            "彻底取代所有数据清洗工作"
          ],
          "answerIndex": 1,
          "explanation": "两例经典可视化通过把死亡人数映射到街区位置或极坐标角度/面积，迅速揭露出污染水井与卫生条件等关键致因。"
        },
        {
          "chapterId": "ch14",
          "difficulty": "进阶",
          "question": "在数据可视化编码理论中，若需要让读者最精确地对比 8 个不同品类的销售额大小，应优先选择哪类图表与视觉通道？",
          "options": [
            "3D 透视旋转饼图（利用倾斜角度与面积）",
            "普通横向或纵向条形图（利用位置与长度）",
            "仅改变文字透明度的纯文本表格",
            "节点随机摆动的无标签拓扑图"
          ],
          "answerIndex": 1,
          "explanation": "人类视觉系统对“位置与长度”的量化判别精度显著高于“角度、面积与色彩深浅”；3D 透视饼图还会引入视觉畸变误导判断。"
        },
        {
          "chapterId": "ch14",
          "difficulty": "基础",
          "question": "以下可视化工具与其最擅长场景的搭配，不正确的是？",
          "options": [
            "D3.js —— 高度自定义的网页交互式数据驱动图形（SVG/Canvas）",
            "Gephi —— 复杂社交网络与大规模关系图谱布局分析",
            "Leaflet —— 地理空间地图图层、标注与轨迹呈现",
            "Excel —— 直接在单机内存里流畅渲染 5 亿行实时流式日志 scatter 图"
          ],
          "answerIndex": 3,
          "explanation": "Excel 适合中小规模数据快速分析与图表制作，在超过百万行级别即达工作表上限；海量大数据需先在后端聚合后再可视化。"
        },
        {
          "chapterId": "ch14",
          "difficulty": "综合",
          "question": "根据教材阐述的“人机交互数据可视化闭环”，合理的交互探索顺序应当遵循？",
          "options": [
            "直接随机展示 100 万个原始散点 → 禁止用户筛选 → 强制导出 PDF",
            "数据 → 可视化呈现 → 感知认知 → 参数调整与探索 → 按需过滤并更新视图",
            "删除全部原始数据 → 手工修改图表数字 → 输出美化报告",
            "只依赖算法黑盒结论，关闭所有图表视图"
          ],
          "answerIndex": 1,
          "explanation": "高质量可视化分析是一个双向循环：通过“总览—缩放过滤—按需详情”让计算算力与人类视觉认知优势互补。"
        }
      ]
    },
    {
      "id": "M5",
      "isPlaceholder": false,
      "title": "行业应用与推荐实战",
      "summary": "贯通全书大数据存储与批流分析技术，深入拆解互联网个性化推荐系统（UserCF、ItemCF、基于内容推荐与混合架构），并拓展至生物医学精准医疗及物流、城市、金融、零售等 12 大行业数智化落地实践。",
      "infographic": "modules/M5_apps/images/M5_infographic.svg",
      "gallery": [],
      "slides": [
        {
          "title": "第四篇：大数据应用（推荐系统、生物医学与行业实战）",
          "pdf": "modules/M5_apps/M5_slides.pdf",
          "pptx": "modules/M5_apps/M5_slides.pptx"
        }
      ],
      "aiMedia": [],
      "chapters": [
        {
          "id": "ch15",
          "name": "第15章 大数据在互联网领域的应用",
          "overview": "针对互联网信息过载与非明确检索需求难题，本章聚焦主动发掘用户兴趣与长尾商品价值的推荐系统，系统讲解推荐方法、三模块架构以及 UserCF 与 ItemCF 协同过滤算法实现。",
          "keyPoints": [
            {
              "title": "信息过载与长尾价值发掘",
              "summary": "搜索引擎依赖明确关键词，推荐系统则通过分析历史行为主动发掘潜在兴趣，连接用户个性化偏好与海量非热门长尾商品。",
              "detail": "互联网进入商品与内容极大丰富的时代，“信息过载”成为核心痛点。搜索引擎属于拉取式（Pull）服务，前提是用户能清晰用关键词描述自己想要什么，擅长满足头部明确需求；而推荐系统属于主动推送式（Push）服务，利用用户的浏览、点击、收藏与评分历史挖掘潜在偏好，尤其擅长把隐藏在“长尾（Long Tail）”里的冷门优质商品精准匹配给小众兴趣人群，创造巨大的增量商业价值。",
              "example": "亚马逊与 Netflix 的很大比例成交/观看量来自非热门排行榜的长尾图书与冷门电影——没有推荐系统，普通用户几乎不可能主动搜到它们。",
              "pitfall": "过度迎合历史点击可能导致“信息茧房”与同质化疲劳，因此现代推荐系统通常会引入多样性（Diversity）与新颖性（Novelty）重排策略。"
            },
            {
              "title": "推荐系统三模块混合架构",
              "summary": "完整推荐系统由用户建模、推荐对象建模与推荐算法三大模块构成，工程上结合高准确度离线计算与低延迟实时计算提升效果。",
              "detail": "教材将完整推荐系统拆解为三大协同模块：用户建模模块（采集人口统计、显式评分与隐式点击行为构建用户画像）、推荐对象建模模块（提取商品/内容类别、标签、文本与向量特征）以及推荐算法模块（根据两大模型计算匹配度生成 Top-N 排序）。在工程上，通常采用离线 + 实时双层混合：离线层用 Spark/Hadoop 每日批量算全量相似度与深度模型保障准确度；实时层用 Flink/Redis 毫秒级捕捉刚发生的点击行为动态微调排序。",
              "example": "当你刚在电商 App 里搜索并浏览了 3 双跑鞋后，即便离凌晨离线任务还有 10 小时，实时推荐层也会在下次刷新首页时立刻插入相关运动装备。",
              "pitfall": "显式反馈（如 1–5 星评分）准确但极其稀疏；工程实践中往往以更海量稠密的隐式反馈（点击、停留时长、加购、完播率）作为主力训练信号。"
            },
            {
              "title": "五大主流推荐方法体系",
              "summary": "涵盖专家推荐、基于统计的热门推荐、基于物品特征的内容推荐、协同过滤以及有机融合多种策略的混合推荐算法。",
              "detail": "推荐方法形成由浅入深的五大谱系：① 专家推荐：靠领域编辑人工编排书单/片单（冷启动极好但不可规模化）；② 基于统计的热门推荐：按销量、评分或点击榜排序（无个性化，适合新用户兜底）；③ 基于内容推荐（Content-Based）：推荐与用户过去喜欢物品属性/标签最相似的新物品（无新物品冷启动，但难发掘跨类惊喜）；④ 协同过滤（CF）：仅利用群体行为矩阵发现相似用户或物品，无需深入理解物品内容；⑤ 混合推荐：融合多种策略扬长避短（现代工业界绝对主流）。",
              "example": "新用户刚注册没有任何历史记录时，系统先用“热门推荐/引导选兴趣标签”破冰（解决冷启动），积累数次点击后切换为协同过滤与内容混合模型。",
              "pitfall": "纯基于内容的推荐容易造成“只推同类”（买了微波炉一直推微波炉），而协同过滤能借群体共现行为发现“买微波炉的人常买保鲜碗”这类跨品类惊喜。"
            },
            {
              "title": "UserCF 近邻用户协同过滤",
              "summary": "通过建立物品到用户倒排表并计算余弦相似度寻找 K 近邻，推荐邻居喜爱的新鲜物品，偏社会化但存在新用户冷启动与平方级开销。",
              "detail": "UserCF（基于用户的协同过滤）的核心假设是“兴趣相似的人未来也喜欢相似的东西”。工程上为避免两两遍历海量用户计算相似度，常先构建“物品 → 喜欢该物品的用户集合”倒排表，只计算至少共同喜欢过一个物品的用户对的余弦相似度 cos(u,v) = |N(u) ∩ N(v)| / sqrt(|N(u)|·|N(v)|)（也可加入热门惩罚因子降低爆款干扰），找到 Top-K 相似邻居后按相似度加权汇总邻居喜欢但目标用户未看过的物品。",
              "example": "UserCF 偏社会化与热点发现：非常适合新闻资讯平台（大家关心同一热点事件，且新闻生命周期极短、数量更新极快，用用户兴趣圈匹配比维护物品矩阵更稳定）。",
              "pitfall": "当网站用户数达数亿且远大于商品数时，维护 User-User 相似度矩阵的存储与计算开销呈平方级爆炸，且很难给用户给出直观的“因为你看过 X”解释。"
            },
            {
              "title": "ItemCF 物品共现协同过滤",
              "summary": "基于用户历史行为建立用户到物品倒排表并计算物品共现相似度，偏个性化且可解释性强，广泛用于电商、电影与图书推荐。",
              "detail": "ItemCF（基于物品的协同过滤）的核心假设是“用户过去喜欢的物品，与其高度共现的物品未来也大概率会被喜欢”。工程上构建“用户 → 历史喜欢物品集合”倒排表，统计物品对 i, j 的共同用户数，计算相似度 w(i,j) = |N(i) ∩ N(j)| / sqrt(|N(i)|·|N(j)|)（为防超级爆款主导结果，常用惩罚版本 IUF 降低活跃用户权重）。由于电商/视频平台的物品数量通常相对稳定且小于用户数，ItemCF 矩阵更容易离线预计算与缓存。",
              "example": "Amazon、淘宝“购买了该商品的人还买了”、豆瓣“喜欢这部电影的人也喜欢”都是 ItemCF 的经典工业落地，解释性天然极强（可直接标注来源商品）。",
              "pitfall": "常考对比口诀：用户数 ≪ 物品数、偏新闻热点与社区发现 → 选 UserCF；物品数 ≤ 用户数、偏个人历史延续与强可解释性 → 选 ItemCF。"
            },
            {
              "title": "MovieLens 电影推荐实战",
              "summary": "基于 MovieLens 100k 评分数据集，通过数据读取预处理、物品余弦相似度矩阵构建与加权评分排序，实现 Top-N 电影推荐。",
              "detail": "教材第 15 章以经典的 MovieLens 100k 数据集（943 位用户、1682 部电影、约 10 万条 1–5 分评分记录）串联推荐系统完整代码闭环：① 读取 u.data / u.item 并按训练集/测试集切分（如 80%/20%）；② 构建用户-物品稀疏评分字典并计算物品间余弦相似度矩阵；③ 对目标用户未评分电影按 Top-K 相似已看电影加权预测偏好得分，排序输出 Top-N 榜单；④ 用准确率（Precision）、召回率（Recall）、RMSE/覆盖率评估离线效果。",
              "example": "物品共现余弦相似度计算简化核心逻辑如右所示。",
              "pitfall": "评估推荐系统不能只盯着准确率和召回率：如果模型只敢推荐最火的 10 部大片，准确率看似不低，但“长尾覆盖率”与“新颖度”会非常差，商业价值有限。",
              "code": "def item_similarity(train):\n    C, N = {}, {}\n    for u, items in train.items():\n        for i in items:\n            N[i] = N.get(i, 0) + 1\n            for j in items:\n                if i == j: continue\n                C.setdefault(i, {})[j] = C.get(i, {}).get(j, 0) + 1\n    return {i: {j: c / (N[i]*N[j])**0.5 for j, c in js.items()} for i, js in C.items()}"
            }
          ]
        },
        {
          "id": "ch16",
          "name": "第16章 大数据在生物医学领域的应用",
          "overview": "针对传统疫病监测滞后、医疗资源分布不均与生物数据维度爆炸等挑战，本章剖析基于大数据的流行病预测、智慧医疗、生物信息学以及综合健康服务平台架构与落地实践。",
          "keyPoints": [
            {
              "title": "搜索与通信流行病预测",
              "summary": "传统疾控上报通常滞后一到两周；利用搜索词条或电信呼叫位置记录分析时空传播模式，可实现流感与埃博拉疫情的提前预警。",
              "detail": "传统流行病学监测（如美国 CDC 或医院上报体系）依赖患者就诊 → 医生确诊 → 逐级汇总报表，往往存在 1–2 周的滞后窗口。大数据方法通过实时聚合人们在搜索引擎检索“发烧/咳嗽/退烧药”的词条频次，或分析匿名化电信通话基站位置流动轨迹，可在疫情早期捕捉空间传播异常信号，实现显著提前预警。",
              "example": "谷歌流感趋势（GFT）曾成功提前约 1–2 周拟合美国多州流感暴发曲线；非洲西非埃博拉疫情期间，研究人员也借匿名的运营商呼叫详情记录（CDR）追踪人口跨城迁徙风险路径。",
              "pitfall": "谷歌流感趋势后期也曾出现显著高估（如 2013 年流感季因媒体大肆报道引发健康人群恐慌搜索导致偏差放大）——这警示我们：大数据相关预测必须结合持续校准与传统医学临床监测。"
            },
            {
              "title": "智慧医疗与六大基础库",
              "summary": "构建区域健康档案信息平台，整合药品目录、居民档案、PACS 影像与 LIS 检验等六大数据库，促进资源共享并避免重复检查。",
              "detail": "智慧医疗的核心是打破医院之间各自为政的“信息孤岛”，建设互联互通的区域健康档案与电子病历平台。系统底层围绕六大基础数据库协同组织：药品目录数据库、居民健康档案数据库、居民电子病历数据库、PACS 医学影像数据库、LIS 实验室检验数据库与公共卫生/综合管理数据库。依托标准化接口，患者跨院转诊时医生可调阅既往影像与化验结果，大幅减少重复昂贵检查并辅助临床精准诊断。",
              "example": "例如患者在县医院刚拍过头部 CT（写入 PACS 库），转诊至三甲医院时经患者授权即可在线调取原始 DICOM 影像，省去重复辐射与排队等待。",
              "pitfall": "跨院数据共享最大的阻碍往往不是存储算力不足，而是不同厂商 HIS/PACS 系统缺乏统一的数据字典编码标准以及权属与责任划分问题。"
            },
            {
              "title": "生物信息学与基因组大数据",
              "summary": "生物数据具有活性变化与维度组合爆炸特征；随着全基因组测序成本骤降，依托 NCBI、EBI 等数据中心推动生命科学向数据驱动转型。",
              "detail": "相比普通互联网点击日志，生物医学数据具备“活体动态变化、强个体差异、极高维且多尺度组合爆炸”的特征。得益于二代/三代高通量测序（NGS）技术飞跃，人类单人全基因组测序成本已从最初的数十亿美元骤降至百元/千元美元级，产生 PB 级基因序列、蛋白质三维结构与代谢组学数据。全球已建立 NCBI、EBI 等公共生物数据中心，推动生命科学从实验试错走向“数据密集型精准医疗”。",
              "example": "靶向抗癌药物筛选中，可对比成千上万份肿瘤患者与健康对照的基因组突变图谱，快速锁定高相关性致病靶点并缩短新药研发周期。",
              "pitfall": "基因组数据维度（数百万 SNP 位点）远高于样本量（常常仅几百～几千患者），直接套用复杂深度模型极易发生严重过拟合，需结合生物先验特征选择与严格交叉验证。"
            },
            {
              "title": "综合健康服务平台五层架构",
              "summary": "围绕“治未病”与“以人为中心”，构建数据源层、技术支撑层、业务层、交互层与用户层五层体系，融合健康评估与个性化诊疗。",
              "detail": "围绕“以治病为中心”转向“以人民健康和治未病为中心”，综合健康服务平台采用五层立体体系架构：① 数据源层（穿戴设备、医院 EMR/PACS、体检报告、基因与环境数据）；② 技术支撑层（云计算/HDFS/Spark/Flink 等通用分布式存储计算与 AI 分析底座）；③ 业务应用层（慢病风险预测、健康评估、个性化诊疗与医保控费）；④ 交互层（App、医生工作站、Web 门户与接口网关）；⑤ 用户层（普通居民、医护人员、药企与卫生监管部门）。",
              "example": "题目常考“哪一层提供通用大数据分布式存储与计算能力？”——对应的是 技术支撑层，而非业务层或数据源层。",
              "pitfall": "穿戴设备（智能手环）采集的心率、睡眠数据虽然连续性强，但属于消费级非临床指标，只能用于健康预警与趋势参考，不能直接替代医疗级诊断仪器。"
            },
            {
              "title": "医疗健康数据脱敏与隐私合规",
              "summary": "病历与基因数据属于高敏隐私信息，平台建设须严格落实去标识化脱敏、最小权限访问控制、操作审计与联邦学习等安全合规机制。",
              "detail": "医疗健康数据（病历、家族遗传史、基因序列）是敏感级别最高的个人隐私之一，一旦泄露将造成不可逆损害。因此平台全生命周期必须落实安全合规防线：对外共享前执行去标识化/匿名化脱敏（切记简单删除姓名依然可能通过“邮编+生日+性别”重识别！）；系统内遵循最小权限访问控制（RBAC）与全操作审计留痕；多院联合建模时优先采用联邦学习（Federated Learning）或安全多方计算，实现“数据不出院、模型参数共享协作”。",
              "example": "多项研究证明，仅凭“出生日期 + 性别 + 居住邮编”三个准标识符组合，就足以唯一重识别美国大部分人口，因此医疗数据发布还需配合 k-匿名或差分隐私扰动。",
              "pitfall": "考试与实操大忌：“将包含患者姓名、身份证号和基因序列的明文原始表直接打包跨院邮件发送或公开挂载”属于严重违法违规行为。"
            }
          ]
        },
        {
          "id": "ch17",
          "name": "第17章 大数据的其他应用",
          "overview": "面对跨行业海量多源数据价值挖掘与精细化运营需求，本章全景呈现大数据在物流、城市管理、金融、汽车、零售、餐饮、电信、能源、文体、安全及政务等领域的闭环应用。",
          "keyPoints": [
            {
              "title": "智能物流与菜鸟骨干网",
              "summary": "针对物流“黑大陆说”与“物流冰山说”痛点，菜鸟以电商“天网”大数据优化全国仓储与干线“地网”调度，实现预发货与智能分单。",
              "detail": "传统物流行业常被形容为成本高昂且难以透视的“黑大陆”与“冰山”。以菜鸟网络为代表的智能物流骨干网采用“天网 + 地网”协同模式：“天网”依托全链路电商交易大数据、运力数据与算法预测实现全国提前备货（预发货）、智能仓配路由与电子面单智能分单；“地网”则整合各地仓储园区、干线运输与末端快递驿站物理资源，把原本分散低效的物流节点织成一张数据驱动的协同网络。",
              "example": "大促前夕，“天网”通过历史预测某款家电在华东区的需求峰值，提前 1 周把货物从工厂下沉到杭州/上海前置仓，下单后实现次日达甚至当日达。",
              "pitfall": "菜鸟模式的精髓并非自己购买所有货车和雇佣全部快递员，而是做大数据与信息协同的“天网”底座，赋能合作伙伴共同提升“地网”周转率。"
            },
            {
              "title": "智慧城市交通环保与安防",
              "summary": "融合交通感知三层框架、卫星遥感森林与污染监测、公交 IC 卡城市规划及高清视频跨区联网检索，全面提升城市精细化治理效能。",
              "detail": "智慧城市将大数据贯穿治理全场景：交通领域构建“感知层（地磁/卡口/GPS）— 传输处理层 — 应用层（信号灯自适应配时/拥堵诱导）”三层框架；城市规划与公交借助公交 IC 卡刷卡 OD（起讫点）轨迹优化线路设站；环保领域利用卫星遥感光谱影像动态监测森林覆盖与大气/水体污染；安防领域通过高清视频联网检索与跨区人车特征追踪，提升公共安全应急响应效能。",
              "example": "通过分析数千万张公交/地铁 IC 卡的进出站刷卡时间与站点，可以精准识别“潮汐通勤瓶颈走廊”，科学增开早晚高峰区间快线。",
              "pitfall": "智慧城市建设切忌沦为只采集不应用的“监控墙工程”；必须打通交警、环保、市政等多部门数据壁垒，形成跨部门联合研判与反馈闭环。"
            },
            {
              "title": "金融高频交易与信贷风控",
              "summary": "运用战略顺序交易、社交媒体市场情绪量化分析及“阿里小贷”交易数据与人际网络交叉验证技术，有效化解中小企业信贷风险难题。",
              "detail": "金融是数据密度最高、对时效与风控最敏感的行业。在证券投资领域，高频/量化交易运用战略顺序交易（拆单隐藏意图）并实时抓取社交媒体情绪量化市场舆情；在普惠金融领域，传统银行因中小企业缺乏抵押物而难以放贷，“阿里小贷 / 互联网信贷风控”则交叉验证企业真实电商交易流水、物流履约、资金往来与上下游人际网络，无需传统房产抵押即可自动完成信用评估与秒级放款。",
              "example": "某小微商户虽无厂房抵押，但过去 2 年在平台上的退款率极低、复购率高且进货流水稳定，风控模型可据此给予动态授信额度。",
              "pitfall": "金融信贷风控模型绝不能盲目使用未经合规审核的敏感黑产数据或引发歧视性特征（如地域/性别偏见），需同时满足监管可解释性与反洗钱审计要求。"
            },
            {
              "title": "零售关联挖掘与餐饮 O2O",
              "summary": "依托购物车分析实现“啤酒与尿布”陈列优化及客户怀孕指数精准细分，并结合线上线下 O2O 闭环驱动餐饮团购、选址与人流调控。",
              "detail": "零售与餐饮行业借大数据实现了从“经验拍脑袋”到“精准洞察消费者”的跨越：经典“啤酒与尿布”购物车关联规则挖掘（Apriori/FP-Growth）揭示了商品隐藏共现关系，指导货架陈列与捆绑促销；美国塔吉特（Target）超市通过消费品类组合变化计算“怀孕预测指数”精准营销；餐饮与本地生活领域则依托 O2O 闭环整合线上搜索/团购/评价与线下客流数据，赋能科学选址、菜品研发与高峰排班。",
              "example": "关联规则常用三大指标衡量：Support（支持度，共现概率）、Confidence（置信度，买 A 条件下买 B 的概率）与 Lift（提升度，是否真正正相关而非巧合，>1 才有效）。",
              "pitfall": "“啤酒与尿布”只说明两者存在强相关关系而非严格因果，且如果仅看高置信度而忽略提升度（Lift），容易被“人人都会买的白米饭/塑料袋”等高频单品误导。"
            },
            {
              "title": "无人驾驶电信离网与电网",
              "summary": "无人车依托多传感器每秒 1 GB 实时决策；电信通过五步离网分析留存高价值客户；智能电网借细粒度电表数据消纳新能源并预测负荷。",
              "detail": "在工业与基础服务领域，大数据正驱动实时自治决策：无人驾驶汽车融合激光雷达、毫米波雷达、高清摄像头与 GPS，每秒产生约 1 GB 传感器流数据并需在车端毫秒级完成目标识别与路径规划；电信行业依托五步客户离网分析流程（数据采集 → 特征构建 → 建模预测 → 归因识别 → 精准挽留）留存高价值用户；智能电网利用海量智能电表细粒度用电采样实现精准负荷预测、削峰填谷与风电/光伏等波动性新能源的高效消纳。",
              "example": "电信离网分析典型信号：当某高 ARPU 用户连续两月主叫时长骤降、频繁查询携号转网政策或客服投诉未闭环时，系统提前触发专属保底套餐或回访挽留。",
              "pitfall": "无人驾驶避障决策绝不能把全部原始点云传到云端计算再等结果回传——网络几十毫秒的抖动都可能酿成事故，核心感知控制必须在车端边缘计算本地完成。"
            },
            {
              "title": "文体预测安全与个人大数据",
              "summary": "从足球训练、Netflix《纸牌屋》选材与赛事预测，到云杀毒防御 0day 漏洞与犯罪热点地图，同时强调个人大数据时代的隐私保护边界。",
              "detail": "大数据还深刻渗透至文化体育、网络安全与个人生活：职业足球与篮球依托穿戴传感器和视频追踪量化跑动热区与伤病风险；Netflix 分析用户暂停、快进与偏好标签助力制作热播剧《纸牌屋》；安全厂商利用云查杀与威胁情报图谱实现新型 0day 漏洞秒级全网免疫；警方依托犯罪热点地图实现警力动态巡逻。同时教材着重提醒：个人大数据时代必须守住隐私与数据权利边界，防止过度画像与算法滥用。",
              "example": "当全球某一台安装了云安全客户端的电脑首次遇到未知可疑木马（0day）时，文件特征上传云端沙箱秒级判定后，数百万终端即可同步获得拦截规则。",
              "pitfall": "公共安全与商业个性化便利并非没有边界——合法合规应遵循“知情同意、最小必要、目的限定与可被遗忘权”等现代数据治理原则。"
            }
          ]
        }
      ],
      "stepDemos": [
        {
          "chapterId": "ch15",
          "demoTitle": "UserCF 与 ItemCF 协同过滤推荐流水线",
          "nodes": [
            {
              "id": "user_model",
              "label": "用户行为与属性建模",
              "x": 16,
              "y": 24
            },
            {
              "id": "item_model",
              "label": "物品交互与属性建模",
              "x": 16,
              "y": 76
            },
            {
              "id": "user_cf",
              "label": "UserCF 用户相似度",
              "x": 50,
              "y": 24
            },
            {
              "id": "item_cf",
              "label": "ItemCF 物品相似度",
              "x": 50,
              "y": 76
            },
            {
              "id": "topn_rank",
              "label": "过滤重排与Top-N推荐",
              "x": 84,
              "y": 50
            }
          ],
          "edges": [
            {
              "id": "e1",
              "from": "user_model",
              "to": "user_cf",
              "label": "构建物品-用户倒排表"
            },
            {
              "id": "e2",
              "from": "item_model",
              "to": "item_cf",
              "label": "构建用户-物品倒排表"
            },
            {
              "id": "e3",
              "from": "user_cf",
              "to": "topn_rank",
              "label": "召回K近邻未接触物品"
            },
            {
              "id": "e4",
              "from": "item_cf",
              "to": "topn_rank",
              "label": "加权匹配历史相似物品"
            },
            {
              "id": "e5",
              "from": "topn_rank",
              "to": "user_model",
              "label": "曝光点击行为回流"
            },
            {
              "id": "e6",
              "from": "topn_rank",
              "to": "item_model",
              "label": "更新物品实时热度"
            }
          ],
          "steps": [
            {
              "stepTitle": "用户建模与推荐对象建模特征提取",
              "activeNodes": [
                "user_model",
                "item_model"
              ],
              "activeEdges": [],
              "caption": "对应教材推荐系统基本架构，分别采集用户行为数据与属性数据完成用户特征建模，同步融合对象属性与交互记录构建物品特征矩阵。"
            },
            {
              "stepTitle": "UserCF 路径：建立物品到用户倒排表",
              "activeNodes": [
                "user_model",
                "user_cf"
              ],
              "activeEdges": [
                "e1"
              ],
              "caption": "针对稀疏交互矩阵建立物品-用户倒排表，仅对存在共同交互物品的用户对累计共现次数并归一化，求得用户余弦相似度矩阵 W。"
            },
            {
              "stepTitle": "ItemCF 路径：建立用户到物品倒排表",
              "activeNodes": [
                "item_model",
                "item_cf"
              ],
              "activeEdges": [
                "e2"
              ],
              "caption": "基于“同时喜欢物品 i 与 j 的用户越多则物品越相似”假设，遍历每位用户的历史物品列表累加共现矩阵并按式 W[i][j] 归一化。"
            },
            {
              "stepTitle": "多路召回融合、已购过滤与 Top-N 排序",
              "activeNodes": [
                "user_cf",
                "item_cf",
                "topn_rank"
              ],
              "activeEdges": [
                "e3",
                "e4"
              ],
              "caption": "离线高准确度模型与实时近线召回相结合，剔除目标用户已交互物品并结合业务规则过滤调整后，按预测兴趣分降序输出 Top-N 列表。"
            },
            {
              "stepTitle": "线上反馈实时回流与模型持续迭代",
              "activeNodes": [
                "topn_rank",
                "user_model",
                "item_model"
              ],
              "activeEdges": [
                "e5",
                "e6"
              ],
              "caption": "用户对推荐榜单产生的浏览、点击与评分等隐显式反馈实时回流至用户建模与推荐对象建模模块，驱动下一轮个性化推荐更新。"
            }
          ]
        },
        {
          "chapterId": "ch16",
          "demoTitle": "综合健康服务平台五层协同闭环",
          "nodes": [
            {
              "id": "data_src",
              "label": "多源异构数据源层",
              "x": 16,
              "y": 50
            },
            {
              "id": "tech_layer",
              "label": "大数据与评估支撑层",
              "x": 38,
              "y": 24
            },
            {
              "id": "biz_layer",
              "label": "健康与循证业务层",
              "x": 62,
              "y": 24
            },
            {
              "id": "inter_layer",
              "label": "多端交互接入层",
              "x": 84,
              "y": 50
            },
            {
              "id": "user_layer",
              "label": "个人与机构用户层",
              "x": 50,
              "y": 76
            }
          ],
          "edges": [
            {
              "id": "h1",
              "from": "data_src",
              "to": "tech_layer",
              "label": "集成脱敏与存储"
            },
            {
              "id": "h2",
              "from": "tech_layer",
              "to": "biz_layer",
              "label": "健康评估与诊疗"
            },
            {
              "id": "h3",
              "from": "biz_layer",
              "to": "inter_layer",
              "label": "服务封装与API"
            },
            {
              "id": "h4",
              "from": "inter_layer",
              "to": "user_layer",
              "label": "多端触达用户群"
            },
            {
              "id": "h5",
              "from": "user_layer",
              "to": "data_src",
              "label": "可穿戴监测回传"
            }
          ],
          "steps": [
            {
              "stepTitle": "数据源层汇聚医疗与健康档案资源",
              "activeNodes": [
                "data_src"
              ],
              "activeEdges": [],
              "caption": "接入医院、社区卫生服务机构、独立体检机构、区域医疗信息平台、第三方检测机构以及医保社保和新农合等多源健康数据。"
            },
            {
              "stepTitle": "技术支撑层执行数据集成、脱敏与风险评估",
              "activeNodes": [
                "data_src",
                "tech_layer"
              ],
              "activeEdges": [
                "h1"
              ],
              "caption": "依据国家卫健委健康档案标准完成异构数据标准化集成与隐私安全防护，并运行健康状态评估模型与个性化诊疗支撑算法。"
            },
            {
              "stepTitle": "业务层构建线上线下协同服务能力",
              "activeNodes": [
                "tech_layer",
                "biz_layer"
              ],
              "activeEdges": [
                "h2"
              ],
              "caption": "对外输出面向普遍人群的通用健康服务、面向特定人群的主题服务、面向科研决策的循证医学数据服务及开放应用服务。"
            },
            {
              "stepTitle": "交互层通过全渠道精准触达多元用户",
              "activeNodes": [
                "biz_layer",
                "inter_layer",
                "user_layer"
              ],
              "activeEdges": [
                "h3",
                "h4"
              ],
              "caption": "经由门户网站、呼叫中心、移动终端与平台接入 API，服务个人用户、医疗卫生机构、疾控中心、科研与保险等相关机构。"
            },
            {
              "stepTitle": "智能终端实时回传形成“治未病”闭环",
              "activeNodes": [
                "user_layer",
                "data_src"
              ],
              "activeEdges": [
                "h5"
              ],
              "caption": "血压计、血糖仪与可穿戴设备持续采集日常体征并回传数据源层，支撑“未病先防、已病早治、既病防变、愈后防复”闭环管理。"
            }
          ]
        },
        {
          "chapterId": "ch17",
          "demoTitle": "智慧城市交通感知与协同决策三层闭环",
          "nodes": [
            {
              "id": "sens",
              "label": "感知终端/IC卡",
              "x": 12,
              "y": 50
            },
            {
              "id": "edge",
              "label": "边缘/传输网络",
              "x": 33,
              "y": 50
            },
            {
              "id": "store",
              "label": "分布式存储分析",
              "x": 56,
              "y": 28
            },
            {
              "id": "pred",
              "label": "拥堵预测模型",
              "x": 56,
              "y": 76
            },
            {
              "id": "ctrl",
              "label": "信号灯/调度台",
              "x": 82,
              "y": 28
            },
            {
              "id": "pub",
              "label": "出行导航/公众",
              "x": 82,
              "y": 76
            }
          ],
          "edges": [
            {
              "id": "e_se",
              "from": "sens",
              "to": "edge",
              "label": "1.多源车流采集"
            },
            {
              "id": "e_es",
              "from": "edge",
              "to": "store",
              "label": "2.汇总入仓"
            },
            {
              "id": "e_sp",
              "from": "store",
              "to": "pred",
              "label": "3.OD与时空建模"
            },
            {
              "id": "e_pc",
              "from": "pred",
              "to": "ctrl",
              "label": "4.动态配时指令"
            },
            {
              "id": "e_pp",
              "from": "pred",
              "to": "pub",
              "label": "5.实时路况诱导"
            }
          ],
          "steps": [
            {
              "stepTitle": "地磁、卡口、车载 GPS 与公交 IC 卡全量感知",
              "activeNodes": [
                "sens",
                "edge"
              ],
              "activeEdges": [
                "e_se"
              ],
              "caption": "城市道路终端持续采集车流量、车速、视频卡口与居民刷卡上下车记录，经边缘预处理与通信网络上传至城市交通数据平台。"
            },
            {
              "stepTitle": "汇聚进入分布式存储并构建城市时空轨迹底座",
              "activeNodes": [
                "edge",
                "store"
              ],
              "activeEdges": [
                "e_es"
              ],
              "caption": "海量多源异构交通流写入 HDFS/HBase 与实时流计算管道，完成时间对齐、异常噪点清洗与路段级流量聚合。"
            },
            {
              "stepTitle": "结合历史与实时数据运行 OD 分析及拥堵预测",
              "activeNodes": [
                "store",
                "pred"
              ],
              "activeEdges": [
                "e_sp"
              ],
              "caption": "利用起讫点（OD）轨迹分析识别潮汐通勤走廊，结合天气、节假日与实时车速预测未来 15–60 分钟的拥堵扩散趋势。"
            },
            {
              "stepTitle": "双向闭环赋能信号灯自适应配时与公众出行导航",
              "activeNodes": [
                "pred",
                "ctrl",
                "pub"
              ],
              "activeEdges": [
                "e_pc",
                "e_pp"
              ],
              "caption": "一方面向交管调度中心输出动态红绿灯配时与公交加密发车方案，另一方面将最优避堵路径实时推送至公众导航 App，实现精细化城市治理。"
            }
          ]
        }
      ],
      "comparisons": [
        {
          "chapterId": "ch15",
          "title": "UserCF 与 ItemCF 协同过滤算法对比",
          "dimensions": [
            "核心推荐思想",
            "倒排表与计算复杂度",
            "适用场景与实时性",
            "推荐解释性与多样性",
            "典型局限与应对"
          ],
          "items": [
            {
              "name": "基于用户的协同过滤 (UserCF)",
              "values": [
                "利用趣味相投的 K 个近邻用户喜欢的物品，推荐给尚未接触该物品的目标用户",
                "建立物品到用户倒排表计算用户相似度；用户数激增时时空复杂度近似平方级增长",
                "推荐偏向社会化与热点发现，适合新闻资讯、微博话题等用户数可控或热点更替快的场景",
                "新颖性与热点跟随性强，但难以结合目标用户自身历史给出直观解释，易受大众热门影响",
                "新用户或低活跃用户存在冷启动问题，需结合热门兜底与内容画像缓解"
              ]
            },
            {
              "name": "基于物品的协同过滤 (ItemCF)",
              "values": [
                "分析用户历史行为建立物品共现关系，向目标用户推荐与其过去喜爱物品相似的其他物品",
                "建立用户到物品倒排表并累加物品共现矩阵；物品规模远小于用户规模时更易缓存维护",
                "推荐偏向个性化，适合电子商务、电影与图书平台；可离线预计算矩阵并实现线上毫秒响应",
                "可利用用户自身历史行为给出清晰解释（如“购买过 A 的用户也买过 B”），但多样性与新颖度较低",
                "新上架物品缺少交互行为时存在冷启动，常引入基于内容的属性标签及随机探索破局"
              ]
            }
          ]
        },
        {
          "chapterId": "ch15",
          "title": "五大推荐方法技术特征与适用场景对比",
          "dimensions": [
            "核心依据与实现机制",
            "对物品属性与用户交互的依赖",
            "个性化能力与人工成本",
            "典型优势与短板",
            "常见工程应用定位"
          ],
          "items": [
            {
              "name": "专家推荐",
              "values": [
                "由资深行业专家基于专业经验对物品进行人工筛选与编排推荐",
                "高度依赖人工专业知识，不依赖大规模用户交互矩阵",
                "个性化能力弱，人工筛选与持续维护成本高",
                "结果质量受专家水准保障且权威性强，但难以规模化覆盖长尾商品",
                "常作为专业榜单或冷启动阶段的补充策略"
              ]
            },
            {
              "name": "基于统计的推荐",
              "values": [
                "依据全局点击量、销量或评分排行等统计指标进行热门聚合推荐",
                "仅依赖全局统计频次，无需精细物品特征或个体相似度矩阵",
                "面向大众共性需求，几乎不具备个体差异化推荐能力，开发成本低",
                "概念直观、易于实现且对冷启动用户友好，但推荐范围受限、内容易趋同",
                "各类网站首页热门排行榜及新用户默认兜底召回"
              ]
            },
            {
              "name": "基于内容的推荐",
              "values": [
                "借助机器学习抽取物品文本或类目特征，匹配用户历史偏好特征画像",
                "强依赖物品自身内容特征，完全独立于其他用户的评分交互数据",
                "能针对个体兴趣匹配标签，需投入特征工程或 NLP/CV 抽取成本",
                "无新物品冷启动问题且可解释直观，但难以跨出既有标签发掘潜在新兴趣",
                "在线音乐风格/歌手推荐、资讯文章及新上架商品冷启动召回"
              ]
            },
            {
              "name": "协同过滤推荐",
              "values": [
                "利用最近邻技术计算用户间或物品间行为相似度，预测目标用户喜好度",
                "强依赖用户与物品的历史交互记录，基本不依赖物品自身内容属性",
                "自动化程度与个性化精度高，在大规模稀疏矩阵下对并行算力要求较高",
                "能够发现跨类别潜在兴趣（尤其 UserCF），但面临新用户/新物品冷启动挑战",
                "电商、影视点播、新闻社交平台主力个性化召回算法"
              ]
            },
            {
              "name": "混合推荐",
              "values": [
                "将协同过滤、基于内容与基于统计等多种算法及离线/实时计算有机结合",
                "综合利用用户行为交互、物品元数据与上下文实时特征",
                "兼顾精准个性化、热点时效与冷启动兜底，系统架构复杂度较高",
                "取长补短显著提升推荐准确度与覆盖率，但多路融合与权重调优难度较大",
                "工业级大型互联网推荐系统（离线批计算 + 实时流推荐）标准范式"
              ]
            }
          ]
        },
        {
          "chapterId": "ch16",
          "title": "传统疾控上报与大数据流行病预测对比",
          "dimensions": [
            "数据采集来源与样本覆盖",
            "信息传递与预警时效",
            "核心分析方法",
            "典型案例与代表实践",
            "主要优势与局限"
          ],
          "items": [
            {
              "name": "传统自下而上疾控监测",
              "values": [
                "依赖患者发病严重后前往各级医院就诊，由医生登记并逐级上报疾控中心",
                "从发病、就诊、汇总到专家分析发布通常滞后一到两周，易错过最佳防控期",
                "基于医疗机构临床确诊病例的统计汇总与人工流行病学调查",
                "传统传染病直报体系及欠发达地区基于人口普查的疫情推断",
                "病例诊断准确性高，但轻症未就医人群未被纳入样本，响应明显滞后"
              ]
            },
            {
              "name": "基于大数据的流行病预测",
              "values": [
                "采集网民搜索引擎症状检索词条、电信运营商呼叫位置记录及气象交通等多源数据",
                "能够在患者尚未大规模就医前实现近实时监测与未来趋势（如未来 7 天）提前预警",
                "融合时间序列建模、人口流动模式分析与地理气象因子构建时空传播模型",
                "谷歌流感趋势预测（与美国 CDC 相关性达 97%）及利用通信 CDR 追踪埃博拉传播路径",
                "覆盖样本极广、时效领先且能指导医疗物资前置调配，但需防范搜索噪声干扰与隐私合规风险"
              ]
            }
          ]
        },
        {
          "chapterId": "ch17",
          "title": "第 17 章典型行业大数据应用特征矩阵",
          "dimensions": [
            "核心数据源",
            "关键技术方法",
            "时效性要求",
            "典型业务价值"
          ],
          "items": [
            {
              "name": "智能物流（菜鸟骨干网）",
              "values": [
                "订单交易、仓储库存、干线 GPS 与面单轨迹",
                "需求预测、路径规划、“天网+地网”协同",
                "准实时（分钟～小时）",
                "智能分单、前置仓预发货、降本增效"
              ]
            },
            {
              "name": "智慧城市交通/环保/安防",
              "values": [
                "路侧卡口、公交 IC 卡、卫星遥感与高清视频",
                "时空感知三层框架、图像识别、OD 轨迹挖掘",
                "实时～准实时",
                "信号灯优化、拥堵疏导、污染监测与联网追逃"
              ]
            },
            {
              "name": "金融量化与信贷风控",
              "values": [
                "行情委托流、社交媒体舆情、商户交易流水",
                "情绪分析、高频拆单、关联图网络风控",
                "毫秒级（交易）/ 秒级（授信）",
                "风险控制、普惠小微无抵押快速放贷"
              ]
            },
            {
              "name": "零售与餐饮 O2O",
              "values": [
                "购物小票篮子、会员画像、团购评价与客流",
                "Apriori/FP-Growth 关联规则、细分指数预测",
                "准实时～离线批处理",
                "货架优化、精准营销、门店选址与排班"
              ]
            },
            {
              "name": "电信离网与智能电网",
              "values": [
                "通话/流量详单、投诉记录、智能电表采样",
                "五步离网分析、时序负荷预测与异常检测",
                "准实时（电网）/ T+1（离网）",
                "高价值客户挽留、峰谷平衡与新能源消纳"
              ]
            },
            {
              "name": "无人驾驶汽车",
              "values": [
                "激光雷达点云、毫米波、多目视频（约 1 GB/s）",
                "车端边缘计算、多传感器融合感知与决策",
                "毫秒级强实时（本地闭环）",
                "障碍物识别、安全避障与自动驾驶规划"
              ]
            }
          ]
        }
      ],
      "labs": [],
      "quizzes": [
        {
          "chapterId": "ch15",
          "question": "某大型综合电商平台拥有数亿注册消费者，平台在售商品数量相对稳定且远少于用户规模，同时希望向用户提供“因为您购买过某商品，为您推荐……”的直观解释。该场景最适合采用哪种协同过滤算法？",
          "options": [
            "UserCF（基于用户的协同过滤）",
            "ItemCF（基于物品的协同过滤）",
            "完全随机抽样推荐",
            "仅按商品上架时间倒序排列"
          ],
          "answerIndex": 1,
          "explanation": "当用户规模远大于物品规模且物品关系相对稳定时，ItemCF 维护物品相似度矩阵的计算开销更低，且能依据用户自身历史交互给出清晰可信的关联解释。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch15",
          "question": "与搜索引擎相比，推荐系统在解决互联网“信息过载”问题时的核心差异在于？",
          "options": [
            "推荐系统要求用户必须输入精准的布尔检索关键词",
            "推荐系统只能展示全局销量最高的热门排行榜，无法覆盖长尾商品",
            "推荐系统在用户没有明确需求时，通过分析历史行为主动发掘潜在兴趣并推荐长尾物品",
            "推荐系统完全不保存用户历史行为数据，仅依据商品价格排序"
          ],
          "answerIndex": 2,
          "explanation": "搜索引擎以用户拥有明确需求并转化为关键词为前提；推荐系统则通过分析用户历史记录主动发现潜在兴趣，有效发掘符合个性化需求的长尾商品。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch15",
          "question": "根据教材第 15 章推荐系统基本架构，一个完整的推荐系统通常由哪三个核心模块组成？",
          "options": [
            "NameNode 模块、DataNode 模块与 SecondaryNameNode 模块",
            "用户建模模块、推荐对象建模模块与推荐算法模块",
            "数据源层、硬件驱动层与物理网络层",
            "数据脱敏模块、加密传输模块与日志清理模块"
          ],
          "answerIndex": 1,
          "explanation": "教材图 15-1 指出，完整推荐系统通常包含用户建模模块、推荐对象建模模块和推荐算法模块，工程上再结合离线计算与实时计算提升推荐质量。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch16",
          "question": "谷歌流感趋势预测相比传统疾控中心（CDC）监测能够更早发出流感预警，其主要机理在于？",
          "options": [
            "谷歌直接控制了全美所有医院的电子病历数据库写入权限",
            "普通民众出现轻微感冒症状时往往先通过网络搜索症状与疗法而非立即就医，从而在搜索端形成大样本早期信号",
            "谷歌人工逐一电话回访了全部 5000 万名网民的体温记录",
            "传统疾控中心完全不收集医院上报的门诊病例数据"
          ],
          "answerIndex": 1,
          "explanation": "传统自下而上医疗上报因患者重症后才就医及逐级汇总通常滞后 1~2 周；民众患病初期先求助搜索引擎，使基于搜索大数据的预测在样本量与时效上更具优势。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch16",
          "question": "在教材第 16 章综合健康服务平台体系架构中，负责提供通用型健康服务、主题式健康服务及循证医学数据服务的是哪一层？",
          "options": [
            "数据源层",
            "技术支撑层",
            "业务层",
            "交互层"
          ],
          "answerIndex": 2,
          "explanation": "综合健康服务平台五层体系架构中，数据源层负责数据汇聚，技术支撑层提供集成、评估与个性化诊疗技术，业务层对外提供各类健康与循证医学服务，交互层提供网站、移动端和 API 渠道。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch16",
          "question": "在医疗健康大数据跨院联合分析与综合健康服务平台建设中，下列哪项做法符合数据安全与隐私保护要求？",
          "options": [
            "将包含患者姓名、身份证号与基因序列的原始表直接明文公开共享",
            "在源代码中硬编码医院生产库管理员账号密码以方便脚本读取",
            "严格执行身份去标识化脱敏、细粒度权限控制、全程访问审计及隐私计算协同建模",
            "为提高查询吞吐量关闭全部数据访问日志与安全校验"
          ],
          "answerIndex": 2,
          "explanation": "患者病历与基因序列属于高敏感个人隐私信息，必须落实去标识化脱敏、最小权限访问控制、访问审计以及联邦学习等“数据可用不可见”的安全措施。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch17",
          "question": "在中国智能物流骨干网“菜鸟”的“天网 + 地网”协同模式中，“天网”与“地网”分别指代什么？",
          "options": [
            "“天网”指航空货运机队，“地网”指铁路货运干线",
            "“天网”指以电商平台为核心的大数据平台，“地网”指全国性的智能物流骨干网",
            "“天网”指气象监测卫星，“地网”指门店电子价签系统",
            "“天网”指金融结算网关，“地网”指海外海关报关系统"
          ],
          "answerIndex": 1,
          "explanation": "教材 17.1.5 指出，“天网”是以阿里旗下电商平台为核心的大数据平台，“地网”是中国智能物流骨干网，通过“以天网数据优化地网效率”实现仓储选址优化与双 11 预发货。",
          "difficulty": "基础"
        },
        {
          "chapterId": "ch17",
          "question": "美国沃尔玛超市通过“购物车分析”发现“啤酒与尿布”常被同时购买并据此调整货架陈列，这体现了大数据在零售行业中的哪类典型应用？",
          "options": [
            "高频证券套利交易",
            "发现客户关联购买行为",
            "全基因组致病位点组装",
            "电信基站呼叫信令追踪"
          ],
          "answerIndex": 1,
          "explanation": "沃尔玛从海量交易记录中挖掘商品间的关联购买规律，将尿布与啤酒相邻摆放后促进了双方销量增长；Target 百货“怀孕预测指数”则属于客户群体细分应用。",
          "difficulty": "进阶"
        },
        {
          "chapterId": "ch17",
          "question": "在大数据驱动的电信客户离网分析标准流程（教材图 17-7）中，正确的五个推进步骤依次是？",
          "options": [
            "特征分析与对策 → 建模 → 数据准备 → 应用检验 → 问题定义",
            "数据准备 → 问题定义 → 应用检验 → 特征分析与对策 → 建模",
            "问题定义 → 数据准备 → 建模 → 应用检验 → 特征分析与对策",
            "应用检验 → 数据准备 → 问题定义 → 建模 → 特征分析与对策"
          ],
          "answerIndex": 2,
          "explanation": "电信发展新客户的成本通常是留住老客户的 5 倍；教材 17.7 明确电信客户离网分析依次包括问题定义、数据准备、建模、应用检验、特征分析与对策五个步骤。",
          "difficulty": "综合"
        },
        {
          "chapterId": "ch15",
          "difficulty": "进阶",
          "question": "相比于基于物品的协同过滤（ItemCF），基于用户的协同过滤（UserCF）通常更适合以下哪种业务场景？",
          "options": [
            "商品总数相对稳定且远小于注册用户数、需要给出“因你买过 X”强解释的综合电商平台",
            "物品更新极快且生命周期短、强调群体热点与社区发现的新闻资讯平台",
            "完全没有任何历史用户行为记录的纯静态本地 PDF 阅读器",
            "仅包含 1 个固定商品且无需个性化的单品秒杀页"
          ],
          "answerIndex": 1,
          "explanation": "UserCF 偏社会化与群体热点发现，适合新闻资讯等物品高频更新且更依赖用户兴趣圈层的场景；ItemCF 偏个人历史延续且易解释，适合电商、电影和图书。"
        },
        {
          "chapterId": "ch15",
          "difficulty": "综合",
          "question": "在工业界推荐系统的离线评估中，如果某个模型只一味推荐全站最热门的 10 个商品，以下哪项指标最容易暴露它的严重短板？",
          "options": [
            "仅统计绝对点击总数",
            "推荐列表的长尾覆盖率（Coverage）与新颖度（Novelty）",
            "推荐服务器的机柜重量",
            "数据库的磁盘块大小"
          ],
          "answerIndex": 1,
          "explanation": "热门推荐容易获得虚高的基础命中率，但覆盖率（推荐出的商品占全库比例）与新颖度极低，无法发掘长尾商品价值并易引起用户审美疲劳。"
        },
        {
          "chapterId": "ch16",
          "difficulty": "进阶",
          "question": "在基因组等生物医学大数据分析中，相比传统互联网行为数据，以下哪项特征最容易导致机器学习模型发生严重过拟合？",
          "options": [
            "特征维度（数百万基因位点）远远大于可用患者样本量（仅数百至数千例）",
            "所有数据都是简单的 0 到 10 整数",
            "不存在任何个体差异与环境噪声",
            "样本量远超互联网全局网页总数"
          ],
          "answerIndex": 0,
          "explanation": "典型“高维小样本（p ≫ n）”挑战是生物医学与精准医疗建模的难点，需结合特征选择、正则化与生物先验知识避免过拟合。"
        },
        {
          "chapterId": "ch16",
          "difficulty": "综合",
          "question": "为了在“多家医院联合训练疾病预测模型”的同时守住患者隐私不出院的合规底线，以下哪种做法最科学合理？",
          "options": [
            "将包含患者姓名、身份证号和病历的明文 CSV 通过普通邮件群发给所有医院",
            "仅删除姓名字段后就将“邮编+生日+性别+基因数据”直接公开上传至网盘",
            "采用去标识化脱敏、最小权限审计与联邦学习（Federated Learning）等协同机制，做到数据不出院、参数协同建模",
            "关闭数据库访问日志以便节省磁盘空间"
          ],
          "answerIndex": 2,
          "explanation": "单删姓名仍可能通过准标识符组合（邮编+生日+性别）重识别；联邦学习配合严格脱敏与访问审计能在合规前提下实现跨机构数据价值协同。"
        },
        {
          "chapterId": "ch17",
          "difficulty": "基础",
          "question": "在超市购物车关联规则分析（如“啤酒与尿布”）中，用来判断“买 A 后买 B 是真正正相关还是仅仅因为 B 本身很热门”的核心指标是？",
          "options": [
            "支持度（Support）",
            "提升度（Lift，需显著大于 1 才表明正相关）",
            "网络延迟（Latency）",
            "副本冗余因子（Replication Factor）"
          ],
          "answerIndex": 1,
          "explanation": "Lift(A→B) = Confidence(A→B) / Support(B)。只有当 Lift > 1 时才说明 A 的出现确实提升了 B 的购买概率，而非巧合。"
        },
        {
          "chapterId": "ch17",
          "difficulty": "进阶",
          "question": "无人驾驶汽车多传感器每秒可产生约 1 GB 数据，但核心障碍物识别与刹车避障决策必须优先在车端本地完成而非全部上传云端，最根本的原因是？",
          "options": [
            "因为云端数据中心不支持存储浮点数组",
            "避障控制需要确定性的毫秒级强实时响应，无法承受公网传输抖动或断网风险",
            "车端硬盘空间永远比云端数据中心更大",
            "云端服务器禁止运行任何视觉识别模型"
          ],
          "answerIndex": 1,
          "explanation": "高速行驶中几十毫秒的网络往返延迟或隧道断网都可能造成严重事故，因此采用“车端边缘强实时决策 + 云端离线训练升级”协同架构。"
        }
      ]
    }
  ]
};
