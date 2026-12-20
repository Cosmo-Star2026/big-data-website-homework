/**
 * 《大数据技术原理与应用（第3版）》跨模块与跨章节核心技术演进关联配置
 * 供 window.KnowledgeGraph 渲染跨模块虚线关联与上下游技术溯源
 */
window.CROSS_MODULE_LINKS = [
  {
    "id": "xl1",
    "from": "ch1",
    "to": "ch2",
    "label": "4V需求落地Hadoop生态"
  },
  {
    "id": "xl2",
    "from": "ch2",
    "to": "ch3",
    "label": "生态底层存储基石HDFS"
  },
  {
    "id": "xl3",
    "from": "ch3",
    "to": "ch4",
    "label": "HDFS承载HBase底层HFile"
  },
  {
    "id": "xl4",
    "from": "ch3",
    "to": "ch7",
    "label": "数据块本地化批处理调度"
  },
  {
    "id": "xl5",
    "from": "ch4",
    "to": "ch5",
    "label": "列族模型归属NoSQL谱系"
  },
  {
    "id": "xl6",
    "from": "ch5",
    "to": "ch6",
    "label": "NoSQL弹性上云托管演进"
  },
  {
    "id": "xl7",
    "from": "ch7",
    "to": "ch9",
    "label": "HQL编译为MapReduce作业"
  },
  {
    "id": "xl8",
    "from": "ch7",
    "to": "ch10",
    "label": "磁盘批处理演进至内存RDD"
  },
  {
    "id": "xl9",
    "from": "ch8",
    "to": "ch12",
    "label": "Kafka消息流接入Flink引擎"
  },
  {
    "id": "xl10",
    "from": "ch10",
    "to": "ch11",
    "label": "Spark核心延伸微批DStream"
  },
  {
    "id": "xl11",
    "from": "ch11",
    "to": "ch12",
    "label": "微批流演进至原生事件流"
  },
  {
    "id": "xl12",
    "from": "ch10",
    "to": "ch13",
    "label": "内存迭代赋能GraphX图计算"
  },
  {
    "id": "xl13",
    "from": "ch10",
    "to": "ch15",
    "label": "Spark MLlib支撑协同过滤"
  },
  {
    "id": "xl14",
    "from": "ch14",
    "to": "ch17",
    "label": "可视化大屏赋能行业决策"
  }
];
