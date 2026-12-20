// 自动生成文件 — 请勿手工直接编辑本文件！
// 修改各模块 modules/Mx_<name>/Mx_data.json 后，运行 `python tools/build_site.py` 重新生成。
window.COURSE_DATA = {
  "courseTitle": "《大数据技术原理与应用》交互式课程站",
  "bookTitle": "大数据技术原理与应用—概念、存储、处理、分析与应用（第 3 版）",
  "generatedAt": "2026-12-20T12:45:52+08:00",
  "stats": {
    "partCount": 4,
    "moduleCount": 5,
    "chapterCount": 17,
    "keyPointCount": 98,
    "demoCount": 12,
    "comparisonCount": 17,
    "labCount": 8,
    "quizCount": 49,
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
              "summary": "1980年PC、1995年互联网与2010年大数据、云计算、物联网构成三次浪潮；数据产生经历运营式、用户原创内容与感知式三个阶段。"
            },
            {
              "title": "大数据四大核心特征",
              "summary": "4V特征指数据量大（Volume，年增约50%）、类型繁多（Variety，非结构化约90%）、处理速度快（Velocity，秒级响应）与价值密度低（Value）。"
            },
            {
              "title": "科学研究第四范式与思维转变",
              "summary": "吉姆·格雷总结科研历经实验、理论、计算与数据密集型科学四范式；大数据推动思维转向全样而非抽样、效率而非精确、相关而非因果。"
            },
            {
              "title": "关键技术栈与四大计算模式",
              "summary": "大数据涵盖采集预处理、存储管理、处理分析与安全隐私层；计算模式分为批处理（MapReduce）、流计算（Flink）、图计算与查询分析。"
            },
            {
              "title": "六层产业链与多行业典型应用",
              "summary": "大数据广泛赋能制造、金融、交通、医疗与物流等行业；产业链由IT基础设施、数据源、数据管理、数据分析、数据平台与应用六层构成。"
            },
            {
              "title": "云·数·物三位一体协同机制",
              "summary": "云计算（IaaS/PaaS/SaaS）提供弹性算力与存储底座，物联网依托四层架构汇聚感知数据，大数据负责挖掘价值，三者融合共生。"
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
              "summary": "源于 Apache Nutch，借鉴 Google 的 GFS、MapReduce 与 BigTable 论文开源实现 HDFS、MapReduce 与 HBase。"
            },
            {
              "title": "核心特性与三代演进",
              "summary": "具备高可靠、高效、高扩展、高容错与低成本特性；架构从 1.0 演进至引入 YARN 的 2.0，再到要求 JDK 1.8 与支持可擦除编码的 3.0。"
            },
            {
              "title": "Hadoop 开源生态系统全景",
              "summary": "以 HDFS 与 MapReduce 为核心，协同列式库 HBase、数仓 Hive、数据流 Pig、机器学习 Mahout、ZooKeeper、Flume 与 Sqoop。"
            },
            {
              "title": "三种集群部署运行模式",
              "summary": "单机模式使用本地文件系统适合调试；伪分布式在单机模拟多守护进程并启用 HDFS；完全分布式跨多节点部署，满足生产级海量计算。"
            },
            {
              "title": "Linux 用户与 SSH 免密准备",
              "summary": "创建 hadoop 用户并授权 sudo，使用 ssh-keygen 配置 SSH 无密码登录，安装 JDK 1.8 以上版本并在 ~/.bashrc 配置 JAVA_HOME。"
            },
            {
              "title": "伪分布式 XML 配置与启停",
              "summary": "配置 core-site.xml 与 hdfs-site.xml，经 hdfs namenode -format 格式化后用 start-dfs.sh 启动并访问 9870 端口。"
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
          "commands": "# 1. 配置本机 SSH 无密码登录（须先安装 openssh-server）\nssh-keygen -t rsa\ncat ~/.ssh/id_rsa.pub >> ~/.ssh/authorized_keys\n# 2. 修改 ~/.bashrc 配置 JDK 1.8 并使其生效\nexport JAVA_HOME=/usr/lib/jvm/jdk1.8.0_162 && source ~/.bashrc\n# 3. 核对 core-site.xml (fs.defaultFS=hdfs://localhost:9000) 与 hdfs-site.xml (dfs.replication=1) 后格式化\ncd /usr/local/hadoop && ./bin/hdfs namenode -format\n# 4. 启动 HDFS、核验守护进程（Web UI 为 http://localhost:9870）\n./sbin/start-dfs.sh\njps\n# 5. 在 HDFS 创建目录、上传文件、运行 Grep 示例并验证实验文件操作\n./bin/hdfs dfs -mkdir -p /user/hadoop\n./bin/hdfs dfs -mkdir input\n./bin/hdfs dfs -put ./etc/hadoop/*.xml input\n./bin/hadoop jar /usr/local/hadoop/share/hadoop/mapreduce/hadoop-mapreduce-examples-3.1.3.jar grep input output 'dfs[a-z.]+'\n./bin/hdfs dfs -cat output/*\n./bin/hdfs dfs -rm -r output\n# 6. 关闭 HDFS 守护进程\n./sbin/stop-dfs.sh",
          "commandList": [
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
          "explanation": "大数据总体商业与科研价值高，但单位数据的价值密度较低（Value），必须通过高效的分布式筛选与挖掘才能从海量冗余中提炼关键信息。"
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
          "explanation": "第四范式即“数据密集型科学发现”，计算机不再仅用于仿真验证已知公式，而是先有海量数据，再通过计算从中发现未知规律与理论。"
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
          "explanation": "借助分布式存储与并行计算，大数据分析可直接处理全集数据（避免抽样误差放大），更看重秒级响应效率以及数据间的相关性而非追问因果机理。"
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
          "explanation": "MapReduce 在表达多迭代、稀疏结构与细粒度图数据时效率较低；大规模图计算需采用 Pregel、GraphX、Flink Gelly 等专用图计算框架。"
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
          "explanation": "Google 发布的 GFS、MapReduce 与 BigTable 三篇论文直接催生了开源生态中的 HDFS、Hadoop MapReduce 与 HBase；Chubby 则对应 ZooKeeper。"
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
          "explanation": "因 JDK 1.7 停止更新，Hadoop 3.0 将最低依赖提升至 JDK 1.8，并新增 HDFS 可擦除编码、多 NameNode 支持、任务级本地优化及基于 cgroup 的隔离等特性。"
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
          "explanation": "Sqoop（SQL-to-Hadoop）通过 JDBC 接口在关系数据库与 Hadoop 之间导入导出数据并支持增量更新；Flume 专用于海量日志采集，ZooKeeper 负责分布式协调。"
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
          "explanation": "Hadoop 3.x 启动 HDFS 后通过 jps 可看到 NameNode、DataNode 与 SecondaryNameNode 三个守护进程，默认 NameNode Web 管理页面端口由 2.x 的 50070 变更为 9870。"
        }
      ],
      "folder": "M1_basics",
      "partTitle": "第一篇 大数据基础",
      "pageEstimate": "42 页（课件约 20 页）",
      "ownerRole": "成员 A（基础与分布式存储）"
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
              "summary": "采用远大于本地磁盘块的数据块（教材默认 64MB，Hadoop 3.x 为 128MB）分摊寻址与定位开销，支持超大文件切分与高吞吐流式扫描，但不适于低延迟或海量小文件。"
            },
            {
              "title": "主从架构与命名空间",
              "summary": "采用单 NameNode 主从结构维护目录树与块映射，更新先写 EditLog 再结合 FsImage 启动重构；DataNode 在本地保存块并定期发送心跳。"
            },
            {
              "title": "第二名称节点检查点机制",
              "summary": "第二名称节点定期触发切换 EditLog.new，拉取 FsImage 与 EditLog 合并生成 FsImage.ckpt 回传替换，仅起检查点作用而非热备。"
            },
            {
              "title": "机架感知三副本放置策略",
              "summary": "默认冗余因子为 3：第 1 副本就近放在写节点，第 2 副本置于不同机架节点，第 3 副本置于与第 1 副本同机架的另一节点，兼顾跨机架容灾、就近读取与写带宽。"
            },
            {
              "title": "流水线复制与客户端读写",
              "summary": "读文件时通过 DFSInputStream 就近直连 DataNode；写文件时 DFSOutputStream 按分包沿三副本流水线转发并逆向回传 ACK。"
            },
            {
              "title": "硬件容错与编程接口实践",
              "summary": "依靠心跳超时检测宕机并补齐副本，借助 MD5/SHA-1 校验块错误；提供 hadoop fs Shell、9870 端口 Web 界面及 FileSystem Java API。"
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
              "summary": "以〈行键, 列族, 列限定符, 时间戳〉四维坐标索引字节数组，行键按字典序排列；概念视图呈稀疏二维表，物理视图按列族分离存储且不保存空单元格，节省空间与 I/O。"
            },
            {
              "title": "分区分裂与三层寻址",
              "summary": "表按行键切分为 Region 并自动等分；客户端依次经 ZooKeeper、-ROOT- 与 .META. 完成三级寻址（容量达 2^34 个 Region）并缓存路由。"
            },
            {
              "title": "三大功能组件协同架构",
              "summary": "Client 通过 RPC 直连 RegionServer 读写；ZooKeeper 负责 Master 选主、状态监控与根表定位；HMaster 专注建表、负载均衡与迁移。"
            },
            {
              "title": "Store 刷写与文件合并",
              "summary": "每个 Region 按列族分设 Store，内含内存 MemStore 与磁盘 StoreFile（HDFS 压缩 HFile）；满阈值 Flush 落盘，过多时触发合并分裂。"
            },
            {
              "title": "HLog 预写日志容错恢复",
              "summary": "同一 RegionServer 上所有 Region 共用单个 HLog 顺序追加写以减少寻址；宕机时由 Master 按 Region 拆分并交新节点重放恢复。"
            },
            {
              "title": "多元访问接口与局限权衡",
              "summary": "支持 Java API、Shell、Thrift/REST 与 Pig/Hive；具备高伸缩与多版本特性，但仅支持行键索引与单行原子性，不支持多表连接。"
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
              "summary": "典型 NoSQL 分为键值型（Redis）、列族型（HBase）、文档型（MongoDB）与图数据库（Neo4j），分别适配高速缓存、海量宽表、半结构化文档索引与复杂关联遍历。"
            },
            {
              "title": "CAP定理三选二权衡",
              "summary": "分布式系统无法兼得强一致性、可用性与分区容忍性。因分区必然发生，设计常在 CP（HBase、Neo4j）与 AP（Dynamo、Cassandra）间取舍。"
            },
            {
              "title": "关系数据库在 Web 2.0 局限",
              "summary": "关系库难以应对十亿级记录查询、每秒万级并发及突发流量横向扩展，且 ACID 强事务、严格实时读写与复杂多表连接在多数互联网场景下代价高昂，反而成为性能负担。"
            },
            {
              "title": "BASE 柔性事务模型",
              "summary": "与 ACID 刚性事务相对，BASE 倡导基本可用（允许局部节点故障仍服务）、软状态（副本同步存在短暂滞后）与最终一致性，以短暂一致性窗口换取高可用与横向扩展。"
            },
            {
              "title": "最终一致性五种变体",
              "summary": "依据不一致性窗口内进程读取规则，最终一致性细分为因果一致性、读己之所写一致性、会话一致性、单调读一致性与单调写一致性，满足不同并发场景的读写语义需求。"
            },
            {
              "title": "从 NoSQL 到 NewSQL 演进",
              "summary": "大数据时代形成 OldSQL、NoSQL 与 NewSQL 三阵营共存格局；NewSQL（如 Spanner、VoltDB）兼具 SQL/ACID 事务与分布式横向扩展。"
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
              "summary": "云数据库以 SaaS 模式提供透明云端数据服务，具备动态可扩展、多节点冗余高可用、多租户按需付费低成本、兼容标准协议易用性、高性能、免维护与安全隔离七大特性。"
            },
            {
              "title": "UMP系统架构与组件",
              "summary": "UMP 采用 Erlang 与 Mnesia，以 Controller 管元数据、Proxy 路由限流、Agent 管实例，借 ZooKeeper 与 RabbitMQ 协同。"
            },
            {
              "title": "与传统及 NoSQL 数据库关系",
              "summary": "云数据库并非全新数据模型，而是服务化交付形态，后端可采用关系模型（MySQL、SQL Server）或非关系模型（MongoDB、Redis），以低成本满足中小企业与弹性业务需求。"
            },
            {
              "title": "主流云数据库产品矩阵",
              "summary": "含 Amazon（SimpleDB、DynamoDB、RDS）、Google Cloud SQL、基于 VM 簇与 Fabric 的 SQL Azure 及阿里云 RDS、腾讯云。"
            },
            {
              "title": "UMP 容灾与读写分离机制",
              "summary": "UMP 配双主 MySQL，ZooKeeper 测故障并由 Controller 经 RabbitMQ 通知 Proxy 无感切换；读写分离时写后 300ms 内读走主库。"
            },
            {
              "title": "分库分表与资源隔离安全",
              "summary": "Proxy 支持 SQL 重写与分库分表结果合并；借愚公系统不停机迁库扩缩容，以 cgroup 和 QPS 限流隔离租户，辅以 SSL、白名单与 SQL 拦截。"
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
        }
      ],
      "labs": [
        {
          "chapterId": "ch3",
          "labId": "实验2",
          "title": "熟悉常用的HDFS操作",
          "goal": "理解 HDFS 在 Hadoop 体系中的角色，熟练使用 hadoop fs Shell 命令及 FileSystem/FSDataInputStream 等 Java API 完成文件上传、下载、查看、合并与过滤操作。",
          "commands": "# 启动 HDFS 守护进程并创建目录\nstart-dfs.sh\nhadoop fs -mkdir -p /user/hadoop/input\n# 上传本地文本文件并查看目录与内容\nhadoop fs -put ./student_scores.txt /user/hadoop/input/\nhadoop fs -ls /user/hadoop/input\nhadoop fs -cat /user/hadoop/input/student_scores.txt\nhadoop fs -get /user/hadoop/input/student_scores.txt ./download.txt\nhadoop fs -getmerge /user/hadoop/input ./merged_scores.txt\nhadoop fs -rm /user/hadoop/input/student_scores.txt",
          "commandList": [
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
          "commands": "# 启动 HBase 集群并进入交互式 Shell\nstart-hbase.sh\nhbase shell\ncreate 'student', 'score'\nput 'student', 'zhangsan', 'score:English', '69'\nput 'student', 'zhangsan', 'score:Math', '86'\nscan 'student'\nget 'student', 'zhangsan', {COLUMN => 'score:English'}\ndescribe 'student'\ncount 'student'",
          "commandList": [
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
          "commands": "# MySQL 与 Redis 键值对操作示例\nmysql -u root -p -e \"USE bigdata_lab; SELECT Computer FROM student WHERE Name='zhangsan';\"\nredis-cli HSET student.zhangsan English 69 Math 86 Computer 77\nredis-cli HGETALL student.zhangsan\nredis-cli HGET student.zhangsan Computer\n# MongoDB 文档集合插入、投影查询与更新\nmongosh --eval \"use bigdata_lab; db.student.insertOne({name:'zhangsan', score:{English:69, Math:86, Computer:77}})\"\nmongosh --eval \"use bigdata_lab; db.student.find({name:'zhangsan'}, {score:1, _id:0})\"\nmongosh --eval \"use bigdata_lab; db.student.updateOne({name:'lisi'}, {$set:{'score.Math':95}})\"",
          "commandList": [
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
          "explanation": "大块设计可分摊寻址开销、简化存储管理并减轻 NameNode 元数据压力；但每个文件、目录和块在 NameNode 中均约占 150 字节元数据，海量小文件反而会耗尽 NameNode 内存。"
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
          "explanation": "SecondaryNameNode 通过通知 NameNode 切换 EditLog.new 并合并 FsImage 与 EditLog 来压缩日志、缩短重启时间，但它无法同步切换期间的新增操作，不能替代 NameNode 作为热备份。"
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
          "explanation": "两个副本位于同一机架不同节点、第 3 个副本位于另一机架，既保证了单个机架断电或交换机故障时数据仍可恢复，又减少了跨机架写传输带宽消耗。"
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
          "explanation": "HBase 是稀疏多维排序映射表，通过〈行键, 列族, 列限定符, 时间戳〉定位 byte[] 值；物理存储按列族分离，未赋值的空列不会占用任何物理存储空间。"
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
          "explanation": "客户端先读 ZooKeeper 获取不可分裂的 -ROOT- 表地址，再查 -ROOT- 表找到 .META. 表对应分区，最后从 .META. 表获得用户 Region 所在 RegionServer 地址并直连读写。"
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
          "explanation": "同一 RegionServer 上所有 Region 共用单个 HLog 顺序追加以减少磁盘寻址；节点故障时 Master 按 Region 拆分遗留 HLog 并交由新 RegionServer 重放恢复未刷盘的 MemStore 数据。"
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
          "explanation": "键值数据库的 Value 对数据库透明不可见，无法基于内容建索引；文档数据库不仅能按 Key 定位，还能解析文档结构并基于内部字段构建索引和复杂查询。"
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
          "explanation": "传统单机关系数据库属 CA（放弃 P）；HBase、BigTable、Neo4j 等属 CP（分区时宁可等待同步或暂停部分服务）；Dynamo、Cassandra 属 AP，依托软状态允许短暂异步滞后最终达到一致。"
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
          "explanation": "“读己之所写”一致性是因果一致性的特例，保证同一进程执行更新后自己总能读到最新写入值；而单调写一致性仅保证来自同一进程的写操作按序执行。"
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
          "explanation": "NewSQL 旨在融合传统关系数据库（OldSQL）的 ACID 强事务、关系模型及 SQL 生态，与 NoSQL 的高并发、分布式横向扩展能力。"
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
          "explanation": "UMP 在写操作发生后开启计时器（默认 300 ms），窗口期内的读请求由 Proxy 强制转发至主库，窗口期外再均衡分发至主从库实现透明读写分离。"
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
          "explanation": "Controller 服务器依托 Mnesia 维护元数据与路由表并由 ZooKeeper 选出总管；物理机内多 MySQL 实例共存时采用 cgroup 限制进程组资源，而多用户共享同实例时在 Proxy 端限制 QPS。"
        }
      ],
      "folder": "M2_storage",
      "partTitle": "第二篇 大数据存储与管理",
      "pageEstimate": "82 页（课件约 32 页）",
      "ownerRole": "成员 A（基础与分布式存储）"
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
              "summary": "将大数据集拆分为独立分片并行处理，遵循“计算向数据靠拢”原则，尽量在数据节点运行 Map 任务，减少海量数据跨网搬移。"
            },
            {
              "title": "核心洗牌与归并机制",
              "summary": "Shuffle 连接 Map 与 Reduce，涵盖 Map 端 100MB 缓存按 80% 溢写（分区、排序、合并）及 Reduce 端拉取与多路归并。"
            },
            {
              "title": "Map 与 Reduce 键值映射模型",
              "summary": "开发者只需编写处理键值对的 Map 与 Reduce 函数，分布式存储、任务调度、负载均衡、容错及网络通信均由框架自动完成。"
            },
            {
              "title": "逻辑切分与完整执行阶段",
              "summary": "InputFormat 校验并逻辑切分 InputSplit，RecordReader 转为键值对交 Map 处理，经 Shuffle 整理后写回 HDFS。"
            },
            {
              "title": "Combiner 本地预聚合优化",
              "summary": "在 Map 端溢写或归并阶段对相同键的值提前聚合以削减网络带宽，但前提是绝不能改变 Reduce 任务的最终计算语义。"
            },
            {
              "title": "关系代数与矩阵运算应用",
              "summary": "除词频统计外，MapReduce 还广泛用于关系选择、投影、集合运算、自然连接与分组聚合，以及分条矩阵-向量与矩阵乘法。"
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
              "summary": "HDFS 2.0 设置 Active/Standby 双名称节点，依托共享存储（NFS/QJM/ZooKeeper）同步状态防单点故障；联邦通过多命名空间横向扩容。"
            },
            {
              "title": "YARN三组件解耦调度",
              "summary": "拆分原 JobTracker 职责：ResourceManager 管全局资源，ApplicationMaster 管单应用调度与容错，NodeManager 管单节点容器。"
            },
            {
              "title": "Hadoop 1.0 架构局限分析",
              "summary": "早期版本存在抽象层次低、表达受限、须手动管依赖、多轮迭代反复读写 HDFS 效率低、Reduce 须等 Map 全结束及仅支持离线批处理。"
            },
            {
              "title": "容器化动态资源与多框架",
              "summary": "YARN 以封装 CPU、内存与磁盘的容器替代固定 Map/Reduce 槽位，避免槽位闲置浪费，实现“一个集群多个框架”统一调度。"
            },
            {
              "title": "Pig 数据流与 Tez 引擎优化",
              "summary": "Pig 将 Pig Latin 脚本自动编译为 MapReduce 简化 ETL；Tez 拆解 Map/Reduce 为元操作组装大 DAG，消除多余落盘步骤。"
            },
            {
              "title": "Kafka 分布式消息交换枢纽",
              "summary": "高吞吐分布式发布/订阅消息系统，兼顾在线低延迟与离线高吞吐，在企业大数据平台中统一接入异构系统并削峰填谷。"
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
              "summary": "Hive 自身不存储数据，而是依托 HDFS 存储与 MapReduce/Tez/Spark 执行，借助类 SQL 的 HiveQL 降低批处理分析门槛。"
            },
            {
              "title": "SQL编译优化与执行",
              "summary": "驱动模块用 Antlr 将 SQL 解析为抽象语法树（AST），依次转为查询块与操作树，经逻辑与物理优化后编译生成 MapReduce 计划。"
            },
            {
              "title": "Hive 三大模块与访问接口",
              "summary": "由用户接口（CLI/Beeline、HWI、JDBC、ODBC、Thrift）、驱动模块（编译/优化/执行器）及基于 MySQL/Derby 的 Metastore 组成。"
            },
            {
              "title": "表类型与集合数据类型管理",
              "summary": "内部表删除时同步清理元数据与数据，外部表仅删元数据；列支持 ARRAY、MAP、STRUCT 集合类型，并支持按分区字段裁剪扫描。"
            },
            {
              "title": "Hive HA 高可用代理架构",
              "summary": "为避免单实例端口不响应或进程丢失，Hive HA 将多实例纳入资源池并由 HAProxy 统一转发，异常实例入黑名单并周期性重启。"
            },
            {
              "title": "Impala 内存 MPP 实时查询",
              "summary": "参照 Dremel 设计的开源引擎，复用 Hive 元数据与 HDFS/HBase，由 Impalad、State Store 与 CLI 协同直接下发计划树，避免落盘。"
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
              "summary": "只读分区记录集合，提供粗粒度转换与行动两类算子，依靠惰性调用、内存缓存及基于血缘（Lineage）的分区重算机制实现高效容错。"
            },
            {
              "title": "宽窄依赖与阶段切分",
              "summary": "窄依赖（如 map、filter）支持单节点流水线优化；宽依赖（如 groupByKey）涉及 Shuffle，DAGScheduler 遇宽依赖断开划分 Stage。"
            },
            {
              "title": "Spark 与 Hadoop 执行对比",
              "summary": "相比 MapReduce 迭代必写 HDFS，Spark 将中间结果驻留内存并采用多线程 Executor，减少进程启动开销，且兼容 YARN 与 HDFS。"
            },
            {
              "title": "BDAS 一体化生态技术栈",
              "summary": "以 Spark Core 为底座，集成 Spark SQL、Spark Streaming、Structured Streaming、MLlib 与 GraphX，实现数据共享。"
            },
            {
              "title": "Spark Shuffle 写读改进",
              "summary": "Map 端将多个桶写入同一数据文件并生成索引文件减少小文件；Reduce 端采用基于 HashMap 的 Aggregator 边拉取边聚合。"
            },
            {
              "title": "五种部署模式与集群融合",
              "summary": "支持 Local、Standalone、Mesos、YARN 与 Kubernetes 五种部署模式；与 Hadoop 统一部署于 YARN 可实现弹性伸缩与存储共享。"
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
        }
      ],
      "labs": [
        {
          "chapterId": "ch7",
          "labId": "实验5",
          "title": "MapReduce初级编程实践",
          "goal": "掌握 Hadoop 3.1.3 环境下 MapReduce 程序的编码、编译打包与提交运行流程，实现分布式词频统计、文件合并去重及数据排序等经典批处理任务。",
          "commands": "# 1. 准备 HDFS 输入目录并上传待统计文本\nhdfs dfs -mkdir -p /user/hadoop/input\nhdfs dfs -put ./input/*.txt /user/hadoop/input/\n# 2. 提交 MapReduce 词频统计作业并查看输出结果\n./bin/hadoop jar WordCount.jar WordCount /user/hadoop/input /user/hadoop/output\n./bin/hadoop fs -cat /user/hadoop/output/*\n# 3. 本地编译并打包 WordCount.java（Hadoop 3.1.3）\ncd /usr/local/hadoop\nexport CLASSPATH=\"/usr/local/hadoop/share/hadoop/common/hadoop-common-3.1.3.jar:/usr/local/hadoop/share/hadoop/mapreduce/hadoop-mapreduce-client-core-3.1.3.jar:/usr/local/hadoop/share/hadoop/common/lib/commons-cli-1.2.jar:$CLASSPATH\"\njavac WordCount.java\njar -cvf WordCount.jar ./WordCount*.class",
          "commandList": [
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
          "commands": "# 1. 创建股票内部表 stocks（逗号分隔）\nhive -e \"CREATE TABLE IF NOT EXISTS stocks (exchange STRING, symbol STRING, ymd STRING, price_open FLOAT, price_high FLOAT, price_low FLOAT, price_close FLOAT, volume INT, price_adj_close FLOAT) ROW FORMAT DELIMITED FIELDS TERMINATED BY ',';\"\n# 2. 创建外部分区表 dividends（按 exchange 与 symbol 分区）\nhive -e \"CREATE EXTERNAL TABLE IF NOT EXISTS dividends (ymd STRING, dividend FLOAT) PARTITIONED BY (exchange STRING, symbol STRING) ROW FORMAT DELIMITED FIELDS TERMINATED BY ',';\"\n# 3. 导入本地数据集 stocks.csv 至内部表\nhive -e \"LOAD DATA LOCAL INPATH '/home/hadoop/stocks.csv' OVERWRITE INTO TABLE stocks;\"\n# 4. 开启动态分区向 dividends 分区表插入数据\nhive -e \"SET hive.exec.dynamic.partition.mode=nonstrict; INSERT OVERWRITE TABLE dividends PARTITION (exchange, symbol) SELECT ymd, dividend, exchange, symbol FROM dividends_unpartitioned;\"\n# 5. 查询 IBM 自 2000 年起派息交易日的收盘价\nhive -e \"SELECT s.ymd, s.price_close, d.dividend FROM stocks s JOIN dividends d ON (s.ymd = d.ymd AND s.symbol = d.symbol) WHERE s.symbol = 'IBM' AND s.ymd >= '2000-01-01';\"",
          "commandList": [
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
          "commands": "# 1. 启动 Spark Shell 并统计本地与 HDFS 文件行数\n./bin/spark-shell\nval textFile = sc.textFile(\"file:///home/hadoop/test.txt\")\ntextFile.count()\nval hdfsFile = sc.textFile(\"hdfs://localhost:9000/user/hadoop/test.txt\")\nhdfsFile.flatMap(line => line.split(\" \")).map(word => (word, 1)).reduceByKey((a, b) => a + b).collect()\n# 2. 使用 sbt 打包独立 Scala 应用并提交运行\ncd ~/sparkapp\n/usr/local/sbt/sbt package\n/usr/local/spark/bin/spark-submit --class \"SimpleApp\" ~/sparkapp/target/scala-2.11/simple-project_2.11-1.0.jar",
          "commandList": [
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
          "explanation": "InputSplit 只是记录数据位置与长度的逻辑切分；不同 Map 任务及不同 Reduce 任务之间互不通信；只有 Map 阶段全部完成后 Reduce 才开始计算，且只有 Map 需要考虑数据局部性。"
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
          "explanation": "Combiner 绝不能改变 Reduce 任务的最终计算语义。累加、求最大值等满足结合律与交换律的场景适用 Combiner，而直接求平均值等场景若先局部求平均再汇总会导致结果错误。"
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
          "explanation": "每轮最多归并 io.sort.factor（默认 10）个溢写文件，50 个溢写文件经 5 轮归并得到 5 个大文件，这些大文件不再继续归并成单个大文件，而是直接输入 Reduce 任务以减少磁盘读写开销。"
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
          "explanation": "Secondary NameNode 仅负责定期合并 FsImage 与 EditLog，无法提供热备份；HDFS HA 解决单点故障但本质仍是单活跃名称节点；HDFS 联邦解决了扩展性、吞吐量与隔离性，但每个名称节点仍需各自配置后备节点解决单点故障。"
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
          "explanation": "YARN 将原 JobTracker 的三大功能拆分：ResourceManager 负责全局资源管理与分配，ApplicationMaster 负责单个应用的资源二次分配、任务调度监控与失败重启，NodeManager 负责单节点上抽象 Container 的生命周期管理。"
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
          "explanation": "Hive 依赖 HDFS 存储数据、Metastore 存储元数据，仅支持有限索引，因底层作业调度开销延迟多达分钟级；删除外部表时仅删除元数据而不删除 HDFS 上的实际数据。"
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
          "explanation": "Hive 编译流程依次为：由 Antlr 对 SQL 进行词法语法解析生成抽象语法树（AST）-> 遍历 AST 转为查询块（QueryBlock）-> 生成逻辑操作树（OperatorTree）-> 逻辑优化 -> 生成 MapReduce 任务 -> 物理优化 -> 执行器运行。"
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
          "explanation": "Hive 在内存不足时会利用外存保证批量任务完成，而 Impala 在内存放不下数据时不会利用外存，因此更适合输出数据较小的交互式查询。"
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
          "explanation": "DAGScheduler 从后向前反向解析 RDD 依赖图：窄依赖（如 map、filter）可在同一 Stage 内实施流水线（Pipeline）优化，一旦遇到宽依赖（如 groupByKey、非协同分区 join）就断开并切分出新的 Stage。"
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
          "explanation": "为避免 m×r 个小文件压垮文件系统，Spark Map 端将多个桶写入同一个数据文件并生成索引文件；Reduce 端通常无需强制排序，通过 HashMap 结构的 Aggregator 边拉取边聚合（内存不足时仍会溢写磁盘）。"
        }
      ],
      "folder": "M3_batch",
      "partTitle": "第三篇 大数据处理与分析",
      "pageEstimate": "88 页（课件约 32 页）",
      "ownerRole": "成员 B（批处理数仓与主站架构）"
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
              "summary": "流数据具有持续快速到达、潜在无穷、顺序可控性差等特征，价值随时间流逝而降低；传统关系数据库与 MapReduce 离线批处理均无法满足秒级至毫秒级实时响应需求。"
            },
            {
              "title": "流计算三阶段处理流程",
              "summary": "流计算涵盖数据实时采集（Agent、Collector 与 Store 三层架构）、流处理引擎持续内存计算，以及实时查询服务主动向用户推送结果三个核心阶段。"
            },
            {
              "title": "Storm 拓扑与元组抽象模型",
              "summary": "Storm 将流数据抽象为无限 Tuple 序列，由 Spout 注入并经 Bolt 构成 Topology，支持 Shuffle 与 Fields 等 6 种分组路由。"
            },
            {
              "title": "Storm 主从架构与无状态容错",
              "summary": "Storm 采用 Master-Worker 架构，Nimbus 分发任务、Supervisor 启停进程；二者均快速失败且无状态，依赖 ZooKeeper 协调恢复。"
            },
            {
              "title": "Spark Streaming 微批离散流",
              "summary": "以固定时间片（通常 0.5 至 2 秒）将输入流切分为离散化数据流 DStream 并转换为 RDD 序列执行，兼容批流逻辑与 RDD 容错，但难以达到毫秒级延迟。"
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
              "summary": "以共享消息队列和有状态流处理层替代集中式事务数据库，将有界批数据视作无界流的特殊子集，实现流批统一引擎并消除 Lambda 架构的多系统运维开销。"
            },
            {
              "title": "高吞吐低延迟与窗口状态",
              "summary": "实现 Google Dataflow 模型，兼具毫秒级延迟与高吞吐；提供时间与计数驱动的翻滚、滚动及会话窗口，并支持有状态计算与精确一次（Exactly-Once）容错。"
            },
            {
              "title": "独立内存管理与增量迭代",
              "summary": "Flink 通过二进制序列化自主管理 JVM 内存以规避垃圾回收导致的停顿与溢出；同时支持增量迭代优化，仅聚焦热点变化数据重算从而缩减后续迭代规模。"
            },
            {
              "title": "三层技术栈与主从执行架构",
              "summary": "技术栈分物理部署层、Runtime 核心层与 API&Libraries 层；运行时由 JobManager 协调资源并向 TaskManager 分发任务。"
            },
            {
              "title": "四级分层编程模型抽象",
              "summary": "提供从底层有状态数据流、核心 DataStream/DataSet API、关系 Table API 到最高层 SQL 接口的四级统一编程抽象。"
            },
            {
              "title": "三大典型应用与检查点机制",
              "summary": "涵盖事件驱动型应用（本地状态访问、异步增量检查点与保存点 Savepoint 升级）、批量与连续流式数据分析应用，以及低延迟持续数据流水线应用。"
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
              "summary": "通用图计算软件分为实时图数据库与基于消息传递的并行批引擎；后者基于 BSP 整体同步并行模型，每个超步依次包含局部计算、消息通信与栅栏同步三组件。"
            },
            {
              "title": "顶点中心超步迭代模型",
              "summary": "采用以顶点为中心的纯消息传递模型，各顶点在超步中并行执行 Compute() 读取上一超步消息并更新状态，无需计算时调用 VoteToHalt() 转为非活跃态。"
            },
            {
              "title": "Combiner与Aggregator协同",
              "summary": "对于满足交换律与结合律的操作，可启用 Combiner 在发送前合并发往同顶点的消息以降低通信开销，并利用 Aggregator 在超步间完成全图局部归约与全局协同。"
            },
            {
              "title": "拓扑冲突处理与主从容错机制",
              "summary": "图拓扑修改遵循先删边后删点、先加点后加边的局部有序原则并支持自定义 Handler；Master 按哈希取模划分分区，通过 Ping 心跳与超步检查点恢复失效分区。"
            },
            {
              "title": "PageRank在Pregel与MR对比",
              "summary": "在 PageRank（0.15/N+0.85*sum）迭代中，MapReduce 将图视作键值对每轮传递整图链接产生大量 I/O，而 Pregel 驻留内存按顶点超步高效收敛。"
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
              "summary": "将数据项映射为单个图元素并呈现多维属性值，从 1854 年霍乱地图、南丁格尔鸡冠花图演进至计算机图形学与大数据时代，助力高效洞察数据内在规律。"
            },
            {
              "title": "大数据可视化的四大作用",
              "summary": "承担实时观测跟踪动态参数、引导用户通过调整设置参与交互探索分析、借助关系图谱辅助理解复杂关联，以及以直观图表新闻增强数据吸引力四大职能。"
            },
            {
              "title": "入门与信息图表可视化工具",
              "summary": "入门工具以 Excel 为代表；信息图表工具包括在线制图接口 Google Chart API、支持复杂网页交互的 D3 库，以及拖拽式 BI 工具 Tableau 与大数据魔镜。"
            },
            {
              "title": "地图时间线与高级分析工具",
              "summary": "地图呈现选用 Fusion Tables 与 Leaflet；时序串联依托 Timetoast 与 Xtimeline；统计与图谱分析采用 R、Weka 与 Gephi。"
            },
            {
              "title": "人机交互闭环与典型应用案例",
              "summary": "遵循“数据—可视化—感知认知—设置探索”交互分析闭环，已广泛应用于全球实时攻击态势图、互联网网站关联地图、编程语言影响力网络与 3D 路由追踪。"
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
          "commands": "# 1. 启动 Flink 集群并检查 JobManager / TaskManager 进程\n/usr/local/flink/bin/start-cluster.sh\njps\n# 2. 提交批处理 WordCount 与 Socket 流式词频统计作业\n/usr/local/flink/bin/flink run /usr/local/flink/examples/batch/WordCount.jar\nnc -lk 9999\n/usr/local/flink/bin/flink run /usr/local/flink/examples/streaming/SocketWindowWordCount.jar --hostname localhost --port 9999\n# 3. 使用 Maven 打包并提交自定义 WordCount JAR\n/usr/local/maven/bin/mvn -f ~/flinkapp/pom.xml package\n/usr/local/flink/bin/flink run --class cn.edu.xmu.WordCount ~/flinkapp/target/simple-project-1.0.jar",
          "commandList": [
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
          "explanation": "流计算秉承“数据的价值随着时间的流逝而降低”的基本理念，因此事件出现时应立即计算，才能在秒级或毫秒级时延内发挥最大业务价值。"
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
          "explanation": "FieldsGrouping 按照指定字段（如 word）分组，能够保证具有相同字段值的 Tuple 必定分配到同一个 Task 中进行局部累加计数。"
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
          "explanation": "Nimbus 和 Supervisor 均采用快速失败（Fail-fast）和无状态（Stateless）设计，借助 ZooKeeper 进行协调并存放任务分配等状态信息，因此重启后可快速恢复。"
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
          "explanation": "Spark Streaming 采用微批处理方式将连续流拆分为时间片（0.5~2s），每个时间片转为一个 RDD 批次并触发 Spark 作业的 DAG 分解与调度开销，因此适合秒级准实时而非毫秒级响应。"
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
          "explanation": "Lambda 架构同时维护批处理层和实时处理层导致平台复杂度与运维成本过高；流处理架构以消息队列和有状态流处理为核心，并用统一引擎覆盖流与批处理。"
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
          "explanation": "Flink 编程模型自底向上依次为：最低级提供细粒度时间与状态控制的有状态数据流（Process Function）、核心 DataStream/DataSet API、关系型 Table API 以及最高层 SQL 接口。"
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
          "explanation": "Savepoint（保存点）是 Flink 中的一致性状态镜像，允许在不丢失状态的前提下对应用进行升级、扩容或启动多版本开展 A/B 测试。"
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
          "explanation": "BSP 模型每个超步由三个组件构成：各处理器独立异步执行局部计算、处理器群通过 Put/Get 通信交换数据，以及全局栅栏同步等待所有处理器完成当前超步。"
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
          "explanation": "由于删除顶点会连带删除其关联出射边，且新增出射边必须依附于已存在顶点，因此 Pregel 局部有序机制先删边后删点，再先加点后加边。"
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
          "explanation": "教材将可视化工具分为五类：入门级（Excel）、信息图表（Google Chart API、D3、Tableau、大数据魔镜）、地图（Google Fusion Tables、Modest Maps、Leaflet）、时间线（Timetoast、Xtimeline）和高级分析（R、Weka、Gephi）。"
        }
      ],
      "folder": "M4_stream",
      "partTitle": "第三篇 大数据处理与分析",
      "pageEstimate": "72 页（课件约 26 页）",
      "ownerRole": "成员 C（流图计算、行业应用与交互集成）"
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
              "summary": "搜索引擎依赖明确关键词，推荐系统则通过分析历史行为主动发掘潜在兴趣，连接用户个性化偏好与海量非热门长尾商品。"
            },
            {
              "title": "推荐系统三模块混合架构",
              "summary": "完整推荐系统由用户建模、推荐对象建模与推荐算法三大模块构成，工程上结合高准确度离线计算与低延迟实时计算提升效果。"
            },
            {
              "title": "五大主流推荐方法体系",
              "summary": "涵盖专家推荐、基于统计的热门推荐、基于物品特征的内容推荐、协同过滤以及有机融合多种策略的混合推荐算法。"
            },
            {
              "title": "UserCF 近邻用户协同过滤",
              "summary": "通过建立物品到用户倒排表并计算余弦相似度寻找 K 近邻，推荐邻居喜爱的新鲜物品，偏社会化但存在新用户冷启动与平方级开销。"
            },
            {
              "title": "ItemCF 物品共现协同过滤",
              "summary": "基于用户历史行为建立用户到物品倒排表并计算物品共现相似度，偏个性化且可解释性强，广泛用于电商、电影与图书推荐。"
            },
            {
              "title": "MovieLens 电影推荐实战",
              "summary": "基于 MovieLens 100k 评分数据集，通过数据读取预处理、物品余弦相似度矩阵构建与加权评分排序，实现 Top-N 电影推荐。"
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
              "summary": "传统疾控上报通常滞后一到两周；利用搜索词条或电信呼叫位置记录分析时空传播模式，可实现流感与埃博拉疫情的提前预警。"
            },
            {
              "title": "智慧医疗与六大基础库",
              "summary": "构建区域健康档案信息平台，整合药品目录、居民档案、PACS 影像与 LIS 检验等六大数据库，促进资源共享并避免重复检查。"
            },
            {
              "title": "生物信息学与基因组大数据",
              "summary": "生物数据具有活性变化与维度组合爆炸特征；随着全基因组测序成本骤降，依托 NCBI、EBI 等数据中心推动生命科学向数据驱动转型。"
            },
            {
              "title": "综合健康服务平台五层架构",
              "summary": "围绕“治未病”与“以人为中心”，构建数据源层、技术支撑层、业务层、交互层与用户层五层体系，融合健康评估与个性化诊疗。"
            },
            {
              "title": "医疗健康数据脱敏与隐私合规",
              "summary": "病历与基因数据属于高敏隐私信息，平台建设须严格落实去标识化脱敏、最小权限访问控制、操作审计与联邦学习等安全合规机制。"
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
              "summary": "针对物流“黑大陆说”与“物流冰山说”痛点，菜鸟以电商“天网”大数据优化全国仓储与干线“地网”调度，实现预发货与智能分单。"
            },
            {
              "title": "智慧城市交通环保与安防",
              "summary": "融合交通感知三层框架、卫星遥感森林与污染监测、公交 IC 卡城市规划及高清视频跨区联网检索，全面提升城市精细化治理效能。"
            },
            {
              "title": "金融高频交易与信贷风控",
              "summary": "运用战略顺序交易、社交媒体市场情绪量化分析及“阿里小贷”交易数据与人际网络交叉验证技术，有效化解中小企业信贷风险难题。"
            },
            {
              "title": "零售关联挖掘与餐饮 O2O",
              "summary": "依托购物车分析实现“啤酒与尿布”陈列优化及客户怀孕指数精准细分，并结合线上线下 O2O 闭环驱动餐饮团购、选址与人流调控。"
            },
            {
              "title": "无人驾驶电信离网与电网",
              "summary": "无人车依托多传感器每秒 1 GB 实时决策；电信通过五步离网分析留存高价值客户；智能电网借细粒度电表数据消纳新能源并预测负荷。"
            },
            {
              "title": "文体预测安全与个人大数据",
              "summary": "从足球训练、Netflix《纸牌屋》选材与赛事预测，到云杀毒防御 0day 漏洞与犯罪热点地图，同时强调个人大数据时代的隐私保护边界。"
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
          "explanation": "当用户规模远大于物品规模且物品关系相对稳定时，ItemCF 维护物品相似度矩阵的计算开销更低，且能依据用户自身历史交互给出清晰可信的关联解释。"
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
          "explanation": "搜索引擎以用户拥有明确需求并转化为关键词为前提；推荐系统则通过分析用户历史记录主动发现潜在兴趣，有效发掘符合个性化需求的长尾商品。"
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
          "explanation": "教材图 15-1 指出，完整推荐系统通常包含用户建模模块、推荐对象建模模块和推荐算法模块，工程上再结合离线计算与实时计算提升推荐质量。"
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
          "explanation": "传统自下而上医疗上报因患者重症后才就医及逐级汇总通常滞后 1~2 周；民众患病初期先求助搜索引擎，使基于搜索大数据的预测在样本量与时效上更具优势。"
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
          "explanation": "综合健康服务平台五层体系架构中，数据源层负责数据汇聚，技术支撑层提供集成、评估与个性化诊疗技术，业务层对外提供各类健康与循证医学服务，交互层提供网站、移动端和 API 渠道。"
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
          "explanation": "患者病历与基因序列属于高敏感个人隐私信息，必须落实去标识化脱敏、最小权限访问控制、访问审计以及联邦学习等“数据可用不可见”的安全措施。"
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
          "explanation": "教材 17.1.5 指出，“天网”是以阿里旗下电商平台为核心的大数据平台，“地网”是中国智能物流骨干网，通过“以天网数据优化地网效率”实现仓储选址优化与双 11 预发货。"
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
          "explanation": "沃尔玛从海量交易记录中挖掘商品间的关联购买规律，将尿布与啤酒相邻摆放后促进了双方销量增长；Target 百货“怀孕预测指数”则属于客户群体细分应用。"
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
          "explanation": "电信发展新客户的成本通常是留住老客户的 5 倍；教材 17.7 明确电信客户离网分析依次包括问题定义、数据准备、建模、应用检验、特征分析与对策五个步骤。"
        }
      ],
      "folder": "M5_apps",
      "partTitle": "第四篇 大数据应用",
      "pageEstimate": "60 页（课件约 22 页）",
      "ownerRole": "成员 C（流图计算、行业应用与交互集成）"
    }
  ]
};
