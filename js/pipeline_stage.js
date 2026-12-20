/* ==========================================================================
   《大数据技术原理与应用》高精 2.5D 分布式数据管线交互舞台 (js/pipeline_stage.js)
   - 纯原生 DOM + 高清矢量电路 SVG + 真实数据封包流动画，零外部依赖
   - 暴露 window.PipelineStage.mount(containerEl, model, opts) -> { destroy() }
   - 核心交互：
     1. 四层实体硬件/引擎模块（采集基础 -> HDFS 机架三副本/存储 -> 计算引擎 -> 应用）
     2. 顶部 4 种运行态一键切换：全景数据流 / 批处理 DAG / 实时流窗口 / 模拟 HDFS 容灾
     3. 亲手点击 DataNode「模拟宕机」开关，触发实时告警与副本自动重建动画
     4. 悬停任意引擎点亮上下游精密电路走线与底部遥测面板，点击直达对应教材章节
   ========================================================================== */
(function () {
  'use strict';

  var MODULES = [
    // L01 采集与基础层 (col 0)
    {
      id: 'src-4v',
      layer: 0,
      partId: 'P1',
      code: 'CH 01',
      ch: 'ch1',
      name: '4V 数据源与范式',
      tag: 'INGESTION',
      badge: 'Volume · Velocity',
      metric: '1.28 GB/s 接入',
      desc: '应对海量、高速、多源异构数据冲击，迈入数据密集型科学发现第四范式。',
      accent: '#3b82f6'
    },
    {
      id: 'src-hadoop',
      layer: 0,
      partId: 'P1',
      code: 'CH 02',
      ch: 'ch2',
      name: 'Hadoop 开源生态',
      tag: 'ECOSYSTEM',
      badge: 'YARN · ZooKeeper',
      metric: '全栈底座协同',
      desc: '以廉价商用集群构建高容错分布式基础设施，统一资源调度与集群协调。',
      accent: '#60a5fa'
    },

    // L02 存储与管理层 (col 1)
    {
      id: 'sto-hdfs',
      layer: 1,
      partId: 'P2',
      code: 'CH 03',
      ch: 'ch3',
      name: 'HDFS 分布式文件系统',
      tag: 'STORAGE RACK',
      badge: '128MB Block · 3x 副本',
      metric: '机架感知容灾',
      desc: '一次写入多次流式读取，NameNode 统管元数据，DataNode 流水线三副本落盘。',
      accent: '#0ea5e9',
      isRack: true
    },
    {
      id: 'sto-hbase',
      layer: 1,
      partId: 'P2',
      code: 'CH 04',
      ch: 'ch4',
      name: 'HBase 列族数据库',
      tag: 'LSM-TREE',
      badge: 'WAL · MemStore · HFile',
      metric: '百亿行毫秒定位',
      desc: '依托 HDFS 构建稀疏面向列宽表，借 LSM 树实现高吞吐顺序写入与随机查询。',
      accent: '#38bdf8'
    },
    {
      id: 'sto-nosql',
      layer: 1,
      partId: 'P2',
      code: 'CH 05–06',
      ch: 'ch5',
      name: 'NoSQL 与云数据库',
      tag: 'CAP / BASE',
      badge: 'Redis · MongoDB · RDS',
      metric: '弹性扩展 / 多模型',
      desc: '在分布式网络分区下权衡 CP 与 AP，融合存算分离云原生弹性数据库架构。',
      accent: '#22d3ee'
    },

    // L03 计算与分析层 (col 2)
    {
      id: 'cmp-mr',
      layer: 2,
      partId: 'P3',
      code: 'CH 07–09',
      ch: 'ch7',
      name: 'MapReduce 与 Hive',
      tag: 'OFFLINE BATCH',
      badge: 'Shuffle · HQL 数仓',
      metric: 'PB 级离线吞吐',
      desc: '分而治之的 Map/Reduce 批处理范式与 Hive 类 SQL 数据仓库离线分析。',
      accent: '#818cf8'
    },
    {
      id: 'cmp-spark',
      layer: 2,
      partId: 'P3',
      code: 'CH 10',
      ch: 'ch10',
      name: 'Spark 内存计算',
      tag: 'IN-MEMORY DAG',
      badge: 'RDD · 窄/宽依赖',
      metric: '迭代提速 100×',
      desc: '以弹性分布式数据集 RDD 与 DAG 血缘容错取代磁盘落盘，统一批/SQL/ML。',
      accent: '#6366f1'
    },
    {
      id: 'cmp-flink',
      layer: 2,
      partId: 'P3',
      code: 'CH 11–12',
      ch: 'ch12',
      name: 'Flink 实时流计算',
      tag: 'EVENT STREAM',
      badge: 'Watermark · Checkpoint',
      metric: '< 15ms 毫秒延迟',
      desc: '以流为本、批为特例，依托事件时间水位线与异步屏障快照实现精确一次语义。',
      accent: '#a78bfa'
    },
    {
      id: 'cmp-graph',
      layer: 2,
      partId: 'P3',
      code: 'CH 13–14',
      ch: 'ch13',
      name: '图计算与可视化',
      tag: 'GRAPH & VIZ',
      badge: 'Pregel · 多维洞察',
      metric: 'BSP 超步迭代',
      desc: '面向社交与知识网络的顶点中心并行图计算，并将高维结论转化为直观视觉洞察。',
      accent: '#c084fc'
    },

    // L04 行业与应用层 (col 3)
    {
      id: 'app-rec',
      layer: 3,
      partId: 'P4',
      code: 'CH 15',
      ch: 'ch15',
      name: '智能推荐系统',
      tag: 'USERCF / ITEMCF',
      badge: '实时召回 · 精准排序',
      metric: '千人千面引擎',
      desc: '融合离线协同过滤矩阵与实时特征流，破解互联网信息过载难题。',
      accent: '#10b981'
    },
    {
      id: 'app-ind',
      layer: 3,
      partId: 'P4',
      code: 'CH 16–17',
      ch: 'ch17',
      name: '生物医学与行业落地',
      tag: '12 INDUSTRIES',
      badge: '基因 · 金融 · 智慧城市',
      metric: '全行业价值闭环',
      desc: '贯穿基因测序、金融风控、智慧交通与智能制造等十二大国民经济核心场景。',
      accent: '#14b8a6'
    }
  ];

  // 精密管线连接（带协议类型标记）
  var LINKS = [
    { from: 'src-4v', to: 'sto-hdfs', mode: ['all', 'batch', 'failover'], color: '#38bdf8', proto: 'BLK' },
    { from: 'src-4v', to: 'sto-nosql', mode: ['all', 'stream'], color: '#22d3ee', proto: 'EVT' },
    { from: 'src-hadoop', to: 'sto-hdfs', mode: ['all', 'batch', 'failover'], color: '#60a5fa', proto: 'RPC' },
    { from: 'src-hadoop', to: 'sto-hbase', mode: ['all', 'batch'], color: '#38bdf8', proto: 'WAL' },
    { from: 'sto-hdfs', to: 'cmp-mr', mode: ['all', 'batch'], color: '#818cf8', proto: 'SPLIT' },
    { from: 'sto-hdfs', to: 'cmp-spark', mode: ['all', 'batch', 'failover'], color: '#6366f1', proto: 'RDD' },
    { from: 'sto-hbase', to: 'cmp-spark', mode: ['all', 'batch'], color: '#6366f1', proto: 'SCAN' },
    { from: 'sto-nosql', to: 'cmp-flink', mode: ['all', 'stream'], color: '#a78bfa', proto: 'STREAM' },
    { from: 'sto-hdfs', to: 'cmp-flink', mode: ['all', 'stream'], color: '#a78bfa', proto: 'CKPT' },
    { from: 'cmp-mr', to: 'cmp-graph', mode: ['all', 'batch'], color: '#c084fc', proto: 'DAG' },
    { from: 'cmp-spark', to: 'app-rec', mode: ['all', 'batch'], color: '#10b981', proto: 'VEC' },
    { from: 'cmp-spark', to: 'app-ind', mode: ['all', 'batch'], color: '#14b8a6', proto: 'MOD' },
    { from: 'cmp-flink', to: 'app-rec', mode: ['all', 'stream'], color: '#34d399', proto: 'RT' },
    { from: 'cmp-flink', to: 'app-ind', mode: ['all', 'stream'], color: '#14b8a6', proto: 'ALERT' },
    { from: 'cmp-graph', to: 'app-ind', mode: ['all', 'batch'], color: '#2dd4bf', proto: 'REL' }
  ];

  var MODES = {
    all: {
      label: '全景实时管线',
      throughput: '1.28 GB/s',
      latency: '14 ms',
      banner: '四层分布式数据管线全链路运行中 · 悬停任意组件查看遥测，点击直达章节'
    },
    batch: {
      label: '离线批处理 DAG',
      throughput: '4.60 GB/s',
      latency: '2.4 s',
      banner: '批处理模式：HDFS 大块流式读取 → MapReduce / Spark 内存 DAG 并行计算 → 离线模型产出'
    },
    stream: {
      label: '毫秒级实时流',
      throughput: '860 MB/s',
      latency: '8 ms',
      banner: '实时流模式：事件流接入 NoSQL/队列 → Flink Watermark 滑动窗口与 Checkpoint 快照 → 毫秒推荐'
    },
    failover: {
      label: 'HDFS 容灾演练',
      throughput: '940 MB/s',
      latency: '26 ms',
      banner: '容灾模式：点击 HDFS 机架内任意 DataNode 模拟节点宕机，观察三副本自动迁移重建'
    }
  };

  function escapeHtml(val) {
    return String(val || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function mount(containerEl, model, opts) {
    if (!containerEl) return { destroy: function () {} };

    var options = opts || {};
    var onSelectChapter = typeof options.onSelectChapter === 'function' ? options.onSelectChapter : null;
    var reduced = prefersReducedMotion();

    var modById = {};
    var neighbors = {};
    for (var i = 0; i < MODULES.length; i++) {
      modById[MODULES[i].id] = MODULES[i];
      neighbors[MODULES[i].id] = {};
    }
    for (var l = 0; l < LINKS.length; l++) {
      neighbors[LINKS[l].from][LINKS[l].to] = true;
      neighbors[LINKS[l].to][LINKS[l].from] = true;
    }

    var currentMode = 'all';
    var hoveredId = null;
    var failedRack = null; // null | 0 | 1 | 2
    var recoveringTimer = null;
    var destroyed = false;
    var rafId = null;
    var inView = true;
    var lastTime = 0;

    // 渲染四列实体硬件/引擎结构
    var layerTitles = [
      { idx: '01', name: '采集与基础', en: 'FOUNDATION', color: '#3b82f6' },
      { idx: '02', name: '分布式存储', en: 'STORAGE', color: '#0ea5e9' },
      { idx: '03', name: '并行计算引擎', en: 'COMPUTE', color: '#6366f1' },
      { idx: '04', name: '智能行业应用', en: 'APPLICATIONS', color: '#10b981' }
    ];

    function buildModuleCard(m) {
      var rackHtml = '';
      if (m.isRack) {
        rackHtml =
          '<div class="ps-rack-array" id="ps-rack-array" aria-label="HDFS 三副本物理机架">' +
            '<div class="ps-rack-slot" data-rack-idx="0">' +
              '<div class="ps-rack-top"><span class="ps-rack-id">DN-01</span><span class="ps-rack-led"></span></div>' +
              '<div class="ps-rack-blocks"><i class="is-b1"></i><i class="is-b2"></i><i class="is-b3"></i></div>' +
              '<button type="button" class="ps-rack-kill" data-kill-rack="0" title="点击模拟 DN-01 宕机">模拟宕机</button>' +
            '</div>' +
            '<div class="ps-rack-slot" data-rack-idx="1">' +
              '<div class="ps-rack-top"><span class="ps-rack-id">DN-02</span><span class="ps-rack-led"></span></div>' +
              '<div class="ps-rack-blocks"><i class="is-b1"></i><i class="is-b2"></i><i class="is-b3"></i></div>' +
              '<button type="button" class="ps-rack-kill" data-kill-rack="1" title="点击模拟 DN-02 宕机">模拟宕机</button>' +
            '</div>' +
            '<div class="ps-rack-slot" data-rack-idx="2">' +
              '<div class="ps-rack-top"><span class="ps-rack-id">DN-03</span><span class="ps-rack-led"></span></div>' +
              '<div class="ps-rack-blocks"><i class="is-b1"></i><i class="is-b2"></i><i class="is-b3"></i></div>' +
              '<button type="button" class="ps-rack-kill" data-kill-rack="2" title="点击模拟 DN-03 宕机">模拟宕机</button>' +
            '</div>' +
          '</div>';
      }

      return (
        '<div class="ps-node' + (m.isRack ? ' is-rack-node' : '') + '" data-ps-node="' + m.id + '" data-ps-ch="' + m.ch + '" style="--node-accent:' + m.accent + '" tabindex="0" role="button" aria-label="' + escapeHtml(m.name + ' ' + m.code) + '">' +
          '<div class="ps-node-head">' +
            '<span class="ps-node-tag">' + escapeHtml(m.tag) + '</span>' +
            '<span class="ps-node-ch">' + escapeHtml(m.code) + '</span>' +
          '</div>' +
          '<div class="ps-node-name">' + escapeHtml(m.name) + '</div>' +
          '<div class="ps-node-badge">' + escapeHtml(m.badge) + '</div>' +
          rackHtml +
          '<div class="ps-node-foot">' +
            '<span class="ps-node-pulse"><i></i>' + escapeHtml(m.metric) + '</span>' +
            '<span class="ps-node-go" aria-hidden="true">→</span>' +
          '</div>' +
        '</div>'
      );
    }

    var colsHtml = '';
    for (var col = 0; col < 4; col++) {
      var lt = layerTitles[col];
      var colModsHtml = '';
      for (var mi = 0; mi < MODULES.length; mi++) {
        if (MODULES[mi].layer === col) {
          colModsHtml += buildModuleCard(MODULES[mi]);
        }
      }
      colsHtml +=
        '<div class="ps-col" data-ps-layer="' + col + '" style="--layer-accent:' + lt.color + '">' +
          '<div class="ps-col-head">' +
            '<span class="ps-col-idx">L' + lt.idx + '</span>' +
            '<span class="ps-col-name">' + lt.name + '</span>' +
            '<span class="ps-col-en">' + lt.en + '</span>' +
          '</div>' +
          '<div class="ps-col-body">' + colModsHtml + '</div>' +
        '</div>';
    }

    var modeBtnsHtml = '';
    var modeKeys = ['all', 'batch', 'stream', 'failover'];
    for (var mk = 0; mk < modeKeys.length; mk++) {
      var k = modeKeys[mk];
      modeBtnsHtml +=
        '<button type="button" class="ps-mode-btn' + (k === currentMode ? ' is-active' : '') + '" data-ps-mode="' + k + '">' +
          escapeHtml(MODES[k].label) +
        '</button>';
    }

    containerEl.innerHTML =
      '<div class="ps-chassis" id="ps-chassis">' +
        '<div class="ps-topbar">' +
          '<div class="ps-tb-left">' +
            '<span class="ps-status-beacon" id="ps-status-beacon"></span>' +
            '<span class="ps-tb-title">BIGDATA CLUSTER ARCHITECTURE</span>' +
            '<span class="ps-tb-health" id="ps-tb-health">3/3 REPLICAS HEALTHY</span>' +
          '</div>' +
          '<div class="ps-mode-group" role="tablist" aria-label="切换集群运行模式">' + modeBtnsHtml + '</div>' +
          '<div class="ps-tb-metrics">' +
            '<div class="ps-tm-item"><span>吞吐</span><strong id="ps-tm-tp">1.28 GB/s</strong></div>' +
            '<div class="ps-tm-item"><span>延迟</span><strong id="ps-tm-lat">14 ms</strong></div>' +
          '</div>' +
        '</div>' +

        '<div class="ps-board" id="ps-board">' +
          '<svg class="ps-wires-svg" id="ps-wires-svg" aria-hidden="true"></svg>' +
          '<div class="ps-grid">' + colsHtml + '</div>' +
        '</div>' +

        '<div class="ps-telemetry-bar">' +
          '<div class="ps-tel-left">' +
            '<span class="ps-tel-pill" id="ps-tel-pill">LIVE PIPELINE</span>' +
            '<span class="ps-tel-text" id="ps-tel-text">' + escapeHtml(MODES.all.banner) + '</span>' +
          '</div>' +
          '<a href="#/chapter/ch3" class="ps-tel-cta" id="ps-tel-cta">进入 HDFS 章节 →</a>' +
        '</div>' +
      '</div>';

    var chassis = containerEl.querySelector('#ps-chassis');
    var board = containerEl.querySelector('#ps-board');
    var svg = containerEl.querySelector('#ps-wires-svg');
    var telPill = containerEl.querySelector('#ps-tel-pill');
    var telText = containerEl.querySelector('#ps-tel-text');
    var telCta = containerEl.querySelector('#ps-tel-cta');
    var healthEl = containerEl.querySelector('#ps-tb-health');
    var beaconEl = containerEl.querySelector('#ps-status-beacon');
    var tpEl = containerEl.querySelector('#ps-tm-tp');
    var latEl = containerEl.querySelector('#ps-tm-lat');

    // 计算 SVG 电路走线和实时数据封包坐标
    var renderedPaths = [];
    var packetEls = [];
    var packetStates = [];

    function buildCircuitWires() {
      if (!board || !svg) return;
      var boardRect = board.getBoundingClientRect();
      if (!boardRect.width || !boardRect.height) return;

      var bw = Math.round(boardRect.width);
      var bh = Math.round(boardRect.height);
      svg.setAttribute('viewBox', '0 0 ' + bw + ' ' + bh);
      svg.setAttribute('width', bw);
      svg.setAttribute('height', bh);

      var svgHtml =
        '<defs>' +
          '<filter id="psGlow" x="-40%" y="-40%" width="180%" height="180%">' +
            '<feGaussianBlur stdDeviation="2.5" result="blur"/>' +
            '<feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>' +
          '</filter>' +
        '</defs>' +
        '<g class="ps-wire-layer">';

      renderedPaths = [];
      for (var i = 0; i < LINKS.length; i++) {
        var lk = LINKS[i];
        var fromEl = board.querySelector('[data-ps-node="' + lk.from + '"]');
        var toEl = board.querySelector('[data-ps-node="' + lk.to + '"]');
        if (!fromEl || !toEl) continue;

        var fr = fromEl.getBoundingClientRect();
        var tr = toEl.getBoundingClientRect();

        // 从右侧端口出、左侧端口入（若同列则底部出顶部入）
        var sameCol = Math.abs(fr.left - tr.left) < 40;
        var x1, y1, x2, y2, d;
        if (sameCol) {
          x1 = fr.left - boardRect.left + fr.width * 0.5;
          y1 = fr.bottom - boardRect.top;
          x2 = tr.left - boardRect.left + tr.width * 0.5;
          y2 = tr.top - boardRect.top;
          d = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
        } else {
          x1 = fr.right - boardRect.left;
          y1 = fr.top - boardRect.top + fr.height * 0.5;
          x2 = tr.left - boardRect.left;
          y2 = tr.top - boardRect.top + tr.height * 0.5;
          var dx = (x2 - x1) * 0.52;
          d = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
            ' C ' + (x1 + dx).toFixed(1) + ' ' + y1.toFixed(1) +
            ', ' + (x2 - dx).toFixed(1) + ' ' + y2.toFixed(1) +
            ', ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
        }

        renderedPaths.push({
          idx: i,
          link: lk,
          d: d,
          x1: x1,
          y1: y1,
          x2: x2,
          y2: y2
        });

        svgHtml +=
          '<path class="ps-wire" data-wire-idx="' + i + '" d="' + d + '" stroke="' + lk.color + '" fill="none"/>' +
          '<circle class="ps-port" data-port-idx="' + i + '" cx="' + x1.toFixed(1) + '" cy="' + y1.toFixed(1) + '" r="2.8" fill="' + lk.color + '"/>' +
          '<circle class="ps-port" data-port-idx="' + i + '" cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="2.8" fill="' + lk.color + '"/>';
      }
      svgHtml += '</g><g class="ps-packet-layer">';

      for (var p = 0; p < renderedPaths.length; p++) {
        var rp = renderedPaths[p];
        svgHtml +=
          '<g class="ps-packet" data-pkt-idx="' + rp.idx + '" filter="url(#psGlow)">' +
            '<rect x="-7" y="-2.5" width="14" height="5" rx="2.5" fill="' + rp.link.color + '"/>' +
            '<rect x="-3" y="-1.2" width="6" height="2.4" rx="1.2" fill="#ffffff"/>' +
          '</g>';
      }
      svgHtml += '</g>';

      svg.innerHTML = svgHtml;

      // 绑定 DOM path 引用用于 getPointAtLength 精确走线
      packetEls = [];
      packetStates = [];
      for (var k = 0; k < renderedPaths.length; k++) {
        var idx = renderedPaths[k].idx;
        var pathEl = svg.querySelector('[data-wire-idx="' + idx + '"]');
        var pktEl = svg.querySelector('[data-pkt-idx="' + idx + '"]');
        if (pathEl && pktEl) {
          var totalLen = 0;
          try { totalLen = pathEl.getTotalLength(); } catch (e) { totalLen = 100; }
          packetEls.push({
            idx: idx,
            link: renderedPaths[k].link,
            pathEl: pathEl,
            pktEl: pktEl,
            totalLen: Math.max(10, totalLen)
          });
          packetStates.push({
            t: (k * 0.19) % 1,
            speed: 0.24 + ((k * 29) % 7) * 0.028
          });
        }
      }

      syncVisualStates();
      positionPackets(0);
    }

    function isLinkActive(lk) {
      if (hoveredId) {
        return lk.from === hoveredId || lk.to === hoveredId;
      }
      return lk.mode.indexOf(currentMode) !== -1;
    }

    function isNodeActive(id) {
      if (hoveredId) {
        return id === hoveredId || !!(neighbors[hoveredId] && neighbors[hoveredId][id]);
      }
      if (currentMode === 'all') return true;
      for (var i = 0; i < LINKS.length; i++) {
        if (LINKS[i].mode.indexOf(currentMode) !== -1 && (LINKS[i].from === id || LINKS[i].to === id)) {
          return true;
        }
      }
      return false;
    }

    function syncVisualStates() {
      var nodeEls = board.querySelectorAll('[data-ps-node]');
      for (var i = 0; i < nodeEls.length; i++) {
        var nid = nodeEls[i].getAttribute('data-ps-node');
        var act = isNodeActive(nid);
        nodeEls[i].classList.toggle('is-active', act);
        nodeEls[i].classList.toggle('is-dimmed', !act);
        nodeEls[i].classList.toggle('is-hovered', nid === hoveredId);
      }

      var wireEls = svg.querySelectorAll('[data-wire-idx]');
      for (var w = 0; w < wireEls.length; w++) {
        var wIdx = parseInt(wireEls[w].getAttribute('data-wire-idx'), 10);
        var wAct = isLinkActive(LINKS[wIdx]);
        wireEls[w].classList.toggle('is-active', wAct);
        wireEls[w].classList.toggle('is-dimmed', !wAct);
      }

      var portEls = svg.querySelectorAll('[data-port-idx]');
      for (var pt = 0; pt < portEls.length; pt++) {
        var pIdx = parseInt(portEls[pt].getAttribute('data-port-idx'), 10);
        portEls[pt].classList.toggle('is-dimmed', !isLinkActive(LINKS[pIdx]));
      }

      // 更新模式按钮状态
      var modeBtns = chassis.querySelectorAll('[data-ps-mode]');
      for (var mb = 0; mb < modeBtns.length; mb++) {
        modeBtns[mb].classList.toggle('is-active', modeBtns[mb].getAttribute('data-ps-mode') === currentMode);
      }

      // 更新遥测底栏
      if (failedRack !== null) return; // 容灾告警优先展示

      var modeInfo = MODES[currentMode] || MODES.all;
      if (tpEl) tpEl.textContent = modeInfo.throughput;
      if (latEl) latEl.textContent = modeInfo.latency;

      if (hoveredId && modById[hoveredId]) {
        var hm = modById[hoveredId];
        if (telPill) {
          telPill.textContent = hm.code + ' · ' + hm.tag;
          telPill.classList.remove('is-warn');
        }
        if (telText) telText.textContent = hm.name + ' — ' + hm.desc;
        if (telCta) {
          telCta.setAttribute('href', '#/chapter/' + hm.ch);
          telCta.textContent = '进入 ' + hm.code + ' 正文 →';
        }
      } else {
        if (telPill) {
          telPill.textContent = modeInfo.label;
          telPill.classList.remove('is-warn');
        }
        if (telText) telText.textContent = modeInfo.banner;
        if (telCta) {
          var targetCh = currentMode === 'stream' ? 'ch12' : (currentMode === 'batch' ? 'ch10' : 'ch3');
          telCta.setAttribute('href', '#/chapter/' + targetCh);
          telCta.textContent = currentMode === 'stream' ? '深入 Flink 流计算 →' : (currentMode === 'batch' ? '深入 Spark 内存计算 →' : '深入 HDFS 架构 →');
        }
      }
    }

    function positionPackets(dt) {
      for (var i = 0; i < packetEls.length; i++) {
        var pe = packetEls[i];
        var st = packetStates[i];
        var active = isLinkActive(pe.link);
        pe.pktEl.style.opacity = active ? '1' : '0.08';

        if (!reduced && dt > 0) {
          var speedMul = active ? (currentMode === 'stream' ? 1.6 : 1.15) : 0.4;
          st.t += st.speed * speedMul * dt;
          if (st.t > 1) st.t -= 1;
        }

        try {
          var p1 = pe.pathEl.getPointAtLength(st.t * pe.totalLen);
          var p2 = pe.pathEl.getPointAtLength(Math.min(pe.totalLen, st.t * pe.totalLen + 2));
          var angle = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);
          pe.pktEl.setAttribute('transform', 'translate(' + p1.x.toFixed(1) + ',' + p1.y.toFixed(1) + ') rotate(' + angle.toFixed(1) + ')');
        } catch (e) {}
      }
    }

    function triggerRackFailover(rackIdx) {
      if (recoveringTimer) {
        clearTimeout(recoveringTimer);
        recoveringTimer = null;
      }
      failedRack = rackIdx;
      currentMode = 'failover';

      var slots = board.querySelectorAll('[data-rack-idx]');
      for (var i = 0; i < slots.length; i++) {
        var idx = parseInt(slots[i].getAttribute('data-rack-idx'), 10);
        slots[i].classList.toggle('is-failed', idx === rackIdx);
        slots[i].classList.toggle('is-replicating', idx !== rackIdx);
        var btn = slots[i].querySelector('.ps-rack-kill');
        if (btn) btn.textContent = idx === rackIdx ? '已离线' : '复制中...';
      }

      if (beaconEl) beaconEl.classList.add('is-warn');
      if (healthEl) {
        healthEl.textContent = '⚠ DN-0' + (rackIdx + 1) + ' RE-REPLICATING';
        healthEl.classList.add('is-warn');
      }
      if (telPill) {
        telPill.textContent = 'FAILOVER ACTIVE';
        telPill.classList.add('is-warn');
      }
      if (telText) {
        telText.textContent = '检测到 DataNode DN-0' + (rackIdx + 1) + ' 心跳超时！NameNode 正在将丢失数据块跨机架自动补齐三副本...';
      }
      if (tpEl) tpEl.textContent = 'RECOVERING';
      if (latEl) latEl.textContent = '42 ms';

      syncVisualStates();

      recoveringTimer = setTimeout(function () {
        if (destroyed) return;
        failedRack = null;
        for (var j = 0; j < slots.length; j++) {
          slots[j].classList.remove('is-failed', 'is-replicating');
          var b = slots[j].querySelector('.ps-rack-kill');
          if (b) b.textContent = '模拟宕机';
        }
        if (beaconEl) beaconEl.classList.remove('is-warn');
        if (healthEl) {
          healthEl.textContent = '3/3 REPLICAS RECOVERED ✓';
          healthEl.classList.remove('is-warn');
        }
        if (telPill) telPill.classList.remove('is-warn');
        syncVisualStates();
        if (telText) {
          telText.textContent = '容灾完成：DN-0' + (rackIdx + 1) + ' 副本已重新分布并校验一致，集群恢复 3 副本健康状态。';
        }
      }, 3200);
    }

    function tick(now) {
      if (destroyed || !inView || document.hidden || reduced) {
        rafId = null;
        return;
      }
      var dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;
      positionPackets(dt);
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (destroyed || reduced || !inView || document.hidden || rafId !== null) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    // 交互事件
    function onChassisClick(e) {
      // 1. 模拟 DataNode 宕机按钮（不触发章节跳转）
      var killBtn = e.target.closest('[data-kill-rack]');
      if (killBtn) {
        e.preventDefault();
        e.stopPropagation();
        var rIdx = parseInt(killBtn.getAttribute('data-kill-rack'), 10);
        if (!isNaN(rIdx)) triggerRackFailover(rIdx);
        return;
      }

      // 2. 运行模式切换
      var modeBtn = e.target.closest('[data-ps-mode]');
      if (modeBtn) {
        currentMode = modeBtn.getAttribute('data-ps-mode') || 'all';
        if (currentMode === 'failover' && failedRack === null) {
          triggerRackFailover(1);
        } else {
          syncVisualStates();
        }
        return;
      }

      // 3. 点击硬件模块卡片直达章节
      var nodeEl = e.target.closest('[data-ps-node]');
      if (nodeEl && onSelectChapter) {
        var chId = nodeEl.getAttribute('data-ps-ch');
        if (chId) onSelectChapter(chId);
      }
    }

    function onBoardOver(e) {
      var nodeEl = e.target.closest('[data-ps-node]');
      var nextId = nodeEl ? nodeEl.getAttribute('data-ps-node') : null;
      if (nextId !== hoveredId) {
        hoveredId = nextId;
        syncVisualStates();
      }
    }

    function onBoardLeave() {
      if (hoveredId !== null) {
        hoveredId = null;
        syncVisualStates();
      }
    }

    function onBoardKeydown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var nodeEl = e.target.closest('[data-ps-node]');
        if (nodeEl && onSelectChapter) {
          e.preventDefault();
          onSelectChapter(nodeEl.getAttribute('data-ps-ch'));
        }
      }
    }

    function onVisibility() {
      if (document.hidden) stopLoop();
      else startLoop();
    }

    chassis.addEventListener('click', onChassisClick);
    board.addEventListener('mouseover', onBoardOver);
    board.addEventListener('mouseleave', onBoardLeave);
    board.addEventListener('keydown', onBoardKeydown);
    document.addEventListener('visibilitychange', onVisibility);

    var resizeTimer = null;
    function scheduleRebuild() {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (!destroyed) buildCircuitWires();
      }, 60);
    }

    var ro = null;
    if (typeof window.ResizeObserver === 'function') {
      ro = new ResizeObserver(scheduleRebuild);
      ro.observe(board);
    } else {
      window.addEventListener('resize', scheduleRebuild);
    }

    var io = null;
    if (typeof window.IntersectionObserver === 'function') {
      io = new IntersectionObserver(function (entries) {
        if (!entries.length) return;
        inView = entries[0].isIntersecting;
        if (inView) startLoop();
        else stopLoop();
      }, { threshold: 0.04 });
      io.observe(chassis);
    }

    // 下一帧等布局落位后绘制精密电路并启动流动
    window.requestAnimationFrame(function () {
      if (destroyed) return;
      buildCircuitWires();
      startLoop();
    });

    return {
      destroy: function () {
        destroyed = true;
        stopLoop();
        if (recoveringTimer) clearTimeout(recoveringTimer);
        if (resizeTimer) clearTimeout(resizeTimer);
        chassis.removeEventListener('click', onChassisClick);
        board.removeEventListener('mouseover', onBoardOver);
        board.removeEventListener('mouseleave', onBoardLeave);
        board.removeEventListener('keydown', onBoardKeydown);
        document.removeEventListener('visibilitychange', onVisibility);
        if (ro) {
          try { ro.disconnect(); } catch (e) {}
          ro = null;
        } else {
          window.removeEventListener('resize', scheduleRebuild);
        }
        if (io) {
          try { io.disconnect(); } catch (e) {}
          io = null;
        }
      }
    };
  }

  window.PipelineStage = {
    mount: mount
  };
})();
