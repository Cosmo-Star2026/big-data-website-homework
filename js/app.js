/* ==========================================================================
   《大数据技术原理与应用》交互式课程站 · 章节驱动前端应用 (js/app.js)
   - 传统 IIFE 脚本，100% 兼容本地 file:// 直开与静态托管部署
   - 将底层模块数据自动重组为教材「4 篇 · 17 章」视角，零分工/工程痕迹
   - 路由：#/home | #/chapter/ch1..ch17 | #/graph | #/resources
   ========================================================================== */
(function () {
  'use strict';

  var OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  var PART_META = {
    P1: {
      code: '01',
      short: '第一篇',
      range: 'Ch 01 – 02',
      stackTags: '4V 特征 · 第四范式 · Hadoop 开源生态',
      firstChapter: 'ch1',
      accent: '#2563eb',
      soft: '#eff6ff',
      border: '#bfdbfe'
    },
    P2: {
      code: '02',
      short: '第二篇',
      range: 'Ch 03 – 06',
      stackTags: 'HDFS · HBase · NoSQL / CAP · 云数据库',
      firstChapter: 'ch3',
      accent: '#0284c7',
      soft: '#f0f9ff',
      border: '#bae6fd'
    },
    P3: {
      code: '03',
      short: '第三篇',
      range: 'Ch 07 – 14',
      stackTags: 'MapReduce · Hive · Spark · Flink · 图计算 · 可视化',
      firstChapter: 'ch7',
      accent: '#4f46e5',
      soft: '#eef2ff',
      border: '#c7d2fe'
    },
    P4: {
      code: '04',
      short: '第四篇',
      range: 'Ch 15 – 17',
      stackTags: '协同过滤推荐 · 生物医学 · 12 大行业应用',
      firstChapter: 'ch15',
      accent: '#0d9488',
      soft: '#f0fdfa',
      border: '#99f6e4'
    }
  };

  var LAB_CHAPTER_MAP = {
    '实验1': 'ch2',
    '实验 1': 'ch2',
    '实验2': 'ch3',
    '实验 2': 'ch3',
    '实验3': 'ch4',
    '实验 3': 'ch4',
    '实验4': 'ch5',
    '实验 4': 'ch5',
    '实验5': 'ch7',
    '实验 5': 'ch7',
    '实验6': 'ch9',
    '实验 6': 'ch9',
    '实验7': 'ch10',
    '实验 7': 'ch10',
    '实验8': 'ch12',
    '实验 8': 'ch12'
  };

  var KEYWORD_CHAPTER_RULES = [
    { ch: 'ch3', re: /HDFS|数据块|NameNode|DataNode|三副本/i },
    { ch: 'ch4', re: /HBase|列族|Region|LSM/i },
    { ch: 'ch5', re: /NoSQL|CAP|BASE|MongoDB|Redis|键值|文档/i },
    { ch: 'ch6', re: /云数据库|RDS|多租户/i },
    { ch: 'ch7', re: /MapReduce|WordCount|Shuffle/i },
    { ch: 'ch8', re: /YARN|Kafka|HA|联邦|Zookeeper/i },
    { ch: 'ch9', re: /Hive|Impala|HQL|数据仓库/i },
    { ch: 'ch10', re: /Spark|RDD|DAG|内存/i },
    { ch: 'ch11', re: /Storm|Spark Streaming|DStream|流计算/i },
    { ch: 'ch12', re: /Flink|Checkpoint|Watermark|事件流/i },
    { ch: 'ch13', re: /Pregel|PageRank|图计算|GraphX/i },
    { ch: 'ch14', re: /可视化|图表|仪表盘/i },
    { ch: 'ch15', re: /推荐|协同过滤|UserCF|ItemCF/i },
    { ch: 'ch16', re: /生物|医学|基因/i },
    { ch: 'ch17', re: /行业|金融|交通|智慧城市/i },
    { ch: 'ch2', re: /Hadoop|生态|Linux/i },
    { ch: 'ch1', re: /4V|第四范式|云计算|物联网|概述/i }
  ];

  var state = {
    model: null,
    currentView: 'home',
    currentChapterId: 'ch1',
    homePartFilter: 'ALL',
    homeCollapsedParts: {},
    railCollapsedParts: null,
    homeDemoIdx: 1,
    resourcesTab: 'slides', // 'slides' | 'labs' | 'quizzes'
    activeDemoIdxByCh: {},
    chapterQuizAnswers: {},
    arenaQuizAnswers: {},
    stepPlayerInstance: null,
    homeStepPlayerInstance: null,
    knowledgeGraphInstance: null,
    revealObserver: null,
    stageCleanup: null,
    scrollTicking: false
  };

  /* -------------------- 基础工具函数 -------------------- */

  function escapeHtml(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url) return '';
    var s = String(url).trim();
    if (/^(javascript|vbscript):/i.test(s)) return '#';
    return escapeHtml(s);
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function stripChapterPrefix(name) {
    return String(name || '').replace(/^第\s*\d+\s*章\s*/, '').trim() || String(name || '');
  }

  function cleanDisplayTitle(title) {
    return String(title || '')
      .replace(/（[^）]*占位[^）]*）/g, '')
      .replace(/\([^)]*占位[^)]*\)/g, '')
      .replace(/^模块[一二三四五1-5][：:]\s*/, '')
      .trim();
  }

  function inferChapterId(text, allowedIds, fallbackId) {
    var s = String(text || '');
    for (var i = 0; i < KEYWORD_CHAPTER_RULES.length; i++) {
      var rule = KEYWORD_CHAPTER_RULES[i];
      if (allowedIds.indexOf(rule.ch) !== -1 && rule.re.test(s)) {
        return rule.ch;
      }
    }
    return fallbackId;
  }

  /* -------------------- 将底层模块数据重组为「4 篇 · 17 章」视图模型 -------------------- */

  function buildCourseModel(courseData) {
    if (!courseData || !Array.isArray(courseData.modules) || !courseData.modules.length) {
      return null;
    }

    var modById = {};
    var chapterById = {};
    var chapters = [];
    var allLabs = [];
    var allQuizzes = [];
    var allSlides = [];
    var allDemos = [];
    var totalKeyPoints = 0;
    var totalDemos = 0;

    var rawParts = Array.isArray(courseData.parts) && courseData.parts.length
      ? courseData.parts
      : [
          { id: 'P1', title: '第一篇 大数据基础', chapters: ['ch1', 'ch2'], modules: ['M1'] },
          { id: 'P2', title: '第二篇 大数据存储与管理', chapters: ['ch3', 'ch4', 'ch5', 'ch6'], modules: ['M2'] },
          { id: 'P3', title: '第三篇 大数据处理与分析', chapters: ['ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'ch12', 'ch13', 'ch14'], modules: ['M3', 'M4'] },
          { id: 'P4', title: '第四篇 大数据应用', chapters: ['ch15', 'ch16', 'ch17'], modules: ['M5'] }
        ];

    var partByChapterId = {};
    for (var p = 0; p < rawParts.length; p++) {
      var rp = rawParts[p];
      var rpChs = Array.isArray(rp.chapters) ? rp.chapters : [];
      for (var rc = 0; rc < rpChs.length; rc++) {
        partByChapterId[rpChs[rc]] = rp;
      }
    }

    // 1. 收集所有章节基础对象
    for (var m = 0; m < courseData.modules.length; m++) {
      var mod = courseData.modules[m];
      modById[mod.id] = mod;
      var mChs = Array.isArray(mod.chapters) ? mod.chapters : [];
      for (var c = 0; c < mChs.length; c++) {
        var ch = mChs[c];
        var numMatch = String(ch.id || '').match(/\d+/);
        var num = numMatch ? parseInt(numMatch[0], 10) : (chapters.length + 1);
        var parentPart = partByChapterId[ch.id] || { id: 'P1', title: mod.partTitle || '课程章节' };
        var kps = Array.isArray(ch.keyPoints) ? ch.keyPoints : [];
        totalKeyPoints += kps.length;

        var chObj = {
          id: ch.id,
          num: num,
          numStr: pad2(num),
          rawName: ch.name || ('第' + num + '章'),
          cleanName: stripChapterPrefix(ch.name),
          overview: ch.overview || '',
          keyPoints: kps,
          partId: parentPart.id,
          partTitle: parentPart.title,
          moduleId: mod.id,
          demos: [],
          comparisons: [],
          labs: [],
          quizzes: [],
          slides: Array.isArray(mod.slides) ? mod.slides : [],
          infographic: mod.infographic || '',
          gallery: Array.isArray(mod.gallery) ? mod.gallery : [],
          aiMedia: Array.isArray(mod.aiMedia) ? mod.aiMedia : []
        };
        chapterById[ch.id] = chObj;
        chapters.push(chObj);
      }
    }

    chapters.sort(function (a, b) { return a.num - b.num; });

    // 2. 将 demos / comparisons / labs / quizzes 精准映射归属到对应章节
    for (var mi = 0; mi < courseData.modules.length; mi++) {
      var modItem = courseData.modules[mi];
      var allowed = (modItem.chapters || []).map(function (x) { return x.id; });
      var fallback = allowed[0] || (chapters[0] && chapters[0].id);

      // 课件与总览图归档（按篇章整理）
      var modPart = partByChapterId[fallback] || { id: 'P1', title: modItem.partTitle || '' };
      var modSlides = Array.isArray(modItem.slides) ? modItem.slides : [];
      var chRangeLabel = allowed.length > 1
        ? ('第 ' + allowed[0].replace('ch', '') + ' – ' + allowed[allowed.length - 1].replace('ch', '') + ' 章')
        : ('第 ' + (fallback || 'ch1').replace('ch', '') + ' 章');

      for (var si = 0; si < modSlides.length; si++) {
        allSlides.push({
          partId: modPart.id,
          partTitle: modPart.title,
          chapterRange: chRangeLabel,
          firstChapterId: fallback,
          title: cleanDisplayTitle(modSlides[si].title) || modItem.title,
          pdf: modSlides[si].pdf,
          pptx: modSlides[si].pptx,
          infographic: modItem.infographic || ''
        });
      }

      // 点动演示映射
      var demos = Array.isArray(modItem.stepDemos) ? modItem.stepDemos : [];
      totalDemos += demos.length;
      for (var di = 0; di < demos.length; di++) {
        var demo = demos[di];
        var dTarget = (demo.chapterId && chapterById[demo.chapterId])
          ? demo.chapterId
          : inferChapterId(demo.demoTitle, allowed, fallback);
        if (chapterById[dTarget]) {
          chapterById[dTarget].demos.push(demo);
          var dCh = chapterById[dTarget];
          var dPartMeta = PART_META[dCh.partId] || PART_META.P1;
          allDemos.push({
            demo: demo,
            chapterId: dCh.id,
            chapterNum: dCh.num,
            chapterNumStr: dCh.numStr,
            chapterName: dCh.cleanName,
            partId: dCh.partId,
            partShort: dPartMeta.short,
            partCode: dPartMeta.code,
            accent: dPartMeta.accent,
            soft: dPartMeta.soft,
            border: dPartMeta.border,
            stepCount: Array.isArray(demo.steps) ? demo.steps.length : 0
          });
        }
      }

      // 概念对比映射
      var comps = Array.isArray(modItem.comparisons) ? modItem.comparisons : [];
      for (var ci = 0; ci < comps.length; ci++) {
        var comp = comps[ci];
        var cTarget = (comp.chapterId && chapterById[comp.chapterId])
          ? comp.chapterId
          : inferChapterId(comp.title, allowed, fallback);
        if (chapterById[cTarget]) {
          chapterById[cTarget].comparisons.push(comp);
        }
      }

      // 实验映射
      var labs = Array.isArray(modItem.labs) ? modItem.labs : [];
      for (var li = 0; li < labs.length; li++) {
        var lab = labs[li];
        var lTarget = (lab.chapterId && chapterById[lab.chapterId])
          ? lab.chapterId
          : (LAB_CHAPTER_MAP[lab.labId] || inferChapterId((lab.labId || '') + ' ' + (lab.title || ''), allowed, fallback));
        var labEntry = {
          labId: lab.labId,
          title: lab.title,
          goal: lab.goal,
          commands: lab.commands,
          chapterId: lTarget,
          chapterName: chapterById[lTarget] ? ('第 ' + chapterById[lTarget].numStr + ' 章 ' + chapterById[lTarget].cleanName) : '',
          partTitle: chapterById[lTarget] ? chapterById[lTarget].partTitle : modPart.title
        };
        if (chapterById[lTarget]) {
          chapterById[lTarget].labs.push(labEntry);
        }
        allLabs.push(labEntry);
      }

      // 题库映射
      var quizzes = Array.isArray(modItem.quizzes) ? modItem.quizzes : [];
      for (var qi = 0; qi < quizzes.length; qi++) {
        var q = quizzes[qi];
        var qTarget = (q.chapterId && chapterById[q.chapterId])
          ? q.chapterId
          : inferChapterId((q.question || '') + ' ' + (q.explanation || ''), allowed, fallback);
        var qKey = qTarget + '::' + qi + '::' + mi;
        var qEntry = {
          key: qKey,
          chapterId: qTarget,
          chapterName: chapterById[qTarget] ? ('第 ' + chapterById[qTarget].numStr + ' 章 ' + chapterById[qTarget].cleanName) : '',
          question: q.question,
          options: Array.isArray(q.options) ? q.options : [],
          answerIndex: typeof q.answerIndex === 'number' ? q.answerIndex : 0,
          difficulty: q.difficulty || '基础',
          explanation: q.explanation || ''
        };
        if (chapterById[qTarget]) {
          chapterById[qTarget].quizzes.push(qEntry);
        }
        allQuizzes.push(qEntry);
      }
    }

    // 3. 组织四篇结构
    var parts = rawParts.map(function (rp, idx) {
      var meta = PART_META[rp.id] || {
        code: pad2(idx + 1),
        short: '第' + (idx + 1) + '篇',
        range: '',
        stackTags: '',
        firstChapter: (rp.chapters && rp.chapters[0]) || 'ch1',
        accent: '#2563eb',
        soft: '#eff6ff',
        border: '#bfdbfe'
      };
      var pChapters = (rp.chapters || []).map(function (cid) { return chapterById[cid]; }).filter(Boolean);
      return {
        id: rp.id,
        code: meta.code,
        short: meta.short,
        title: rp.title,
        range: meta.range,
        stackTags: meta.stackTags,
        accent: meta.accent,
        soft: meta.soft,
        border: meta.border,
        firstChapter: pChapters[0] ? pChapters[0].id : meta.firstChapter,
        chapters: pChapters
      };
    });

    allDemos.sort(function (a, b) { return a.chapterNum - b.chapterNum; });

    return {
      raw: courseData,
      courseTitle: courseData.courseTitle || '大数据技术原理与应用',
      bookTitle: courseData.bookTitle || '大数据技术原理与应用—概念、存储、处理、分析与应用（第 3 版）',
      parts: parts,
      chapters: chapters,
      chapterById: chapterById,
      modById: modById,
      allDemos: allDemos,
      allLabs: allLabs,
      allQuizzes: allQuizzes,
      allSlides: allSlides,
      stats: {
        partCount: parts.length,
        chapterCount: chapters.length,
        keyPointCount: totalKeyPoints,
        demoCount: totalDemos,
        labCount: allLabs.length,
        quizCount: allQuizzes.length
      }
    };
  }

  /* -------------------- 引擎清理、动效编排、Toast 与剪贴板 -------------------- */

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function cleanupMotion() {
    if (state.revealObserver) {
      try { state.revealObserver.disconnect(); } catch (e) {}
      state.revealObserver = null;
    }
    if (typeof state.stageCleanup === 'function') {
      try { state.stageCleanup(); } catch (e) {}
      state.stageCleanup = null;
    }
  }

  function cleanupEngines() {
    cleanupMotion();

    if (state.stepPlayerInstance && typeof state.stepPlayerInstance.destroy === 'function') {
      try { state.stepPlayerInstance.destroy(); } catch (e) {}
    }
    state.stepPlayerInstance = null;

    if (state.homeStepPlayerInstance && typeof state.homeStepPlayerInstance.destroy === 'function') {
      try { state.homeStepPlayerInstance.destroy(); } catch (e) {}
    }
    state.homeStepPlayerInstance = null;

    if (window.AssessmentSystem && typeof window.AssessmentSystem.cleanup === 'function') {
      try { window.AssessmentSystem.cleanup(); } catch (e) {}
    }

    if (state.knowledgeGraphInstance && typeof state.knowledgeGraphInstance.destroy === 'function') {
      try { state.knowledgeGraphInstance.destroy(); } catch (e) {}
    }
    state.knowledgeGraphInstance = null;
  }

  function markRevealed(el) {
    if (!el || el.classList.contains('is-revealed')) return;
    el.classList.add('is-revealed');
    var delayStr = el.style && el.style.getPropertyValue('--reveal-delay');
    var delayMs = parseInt(delayStr, 10) || 0;
    setTimeout(function () {
      if (el && el.style) {
        el.style.setProperty('--reveal-delay', '0ms');
      }
    }, delayMs + 900);
  }

  function revealImmediately(container) {
    var scope = container || document;
    var nodes = scope.querySelectorAll('[data-reveal]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].classList.add('is-revealed');
      if (nodes[i].style) nodes[i].style.setProperty('--reveal-delay', '0ms');
    }
  }

  function initScrollChoreography(container) {
    var scope = container || document;
    var immediateNodes = scope.querySelectorAll('[data-reveal="immediate"]');
    var scrollNodes = scope.querySelectorAll('[data-reveal="scroll"]');

    if (prefersReducedMotion() || typeof window.IntersectionObserver !== 'function') {
      revealImmediately(scope);
      return;
    }

    // 首屏元素采用双帧 RAF 激活，保证初始态先落帧再丝滑揭示
    if (immediateNodes.length) {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          for (var i = 0; i < immediateNodes.length; i++) {
            markRevealed(immediateNodes[i]);
          }
        });
      });
    }

    if (!scrollNodes.length) return;

    if (!state.revealObserver) {
      state.revealObserver = new IntersectionObserver(function (entries, observer) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            markRevealed(entries[j].target);
            observer.unobserve(entries[j].target);
          }
        }
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -48px 0px'
      });
    }

    for (var k = 0; k < scrollNodes.length; k++) {
      state.revealObserver.observe(scrollNodes[k]);
    }
  }

  function updateScrollChrome() {
    var y = window.scrollY || window.pageYOffset || 0;
    var header = document.getElementById('site-header');
    if (header) {
      header.classList.toggle('is-scrolled', y > 12);
    }

    var bar = document.getElementById('scroll-progress-bar');
    if (bar) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 60) {
        var ratio = Math.max(0, Math.min(1, y / docH));
        bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        bar.classList.toggle('is-visible', y > 10);
      } else {
        bar.style.transform = 'scaleX(0)';
        bar.classList.remove('is-visible');
      }
    }

    // 首页首屏轻量滚动视差（桌面端且未开启减少动态效果，离开首屏即停止）
    if (state.currentView === 'home' && !prefersReducedMotion() && window.innerWidth > 1024) {
      var heroBand = document.querySelector('.portal-hero-band');
      if (heroBand && y < window.innerHeight * 1.15) {
        var progress = Math.max(0, Math.min(1, y / Math.max(420, window.innerHeight)));
        heroBand.style.setProperty('--hero-parallax-bg', (progress * 20).toFixed(2) + 'px');
        heroBand.style.setProperty('--hero-parallax-stage', (-progress * 10).toFixed(2) + 'px');
      }
    }
  }

  function animateHeroMetrics(container) {
    var scope = container || document;
    var nums = scope.querySelectorAll('[data-count-to]');
    if (!nums.length) return;
    if (prefersReducedMotion()) {
      for (var r = 0; r < nums.length; r++) {
        nums[r].textContent = pad2(parseInt(nums[r].getAttribute('data-count-to'), 10) || 0);
      }
      return;
    }

    var rafIds = [];
    var duration = 860;
    var startAt = (window.performance && window.performance.now) ? window.performance.now() : Date.now();

    function step(now) {
      var t = Math.min(1, Math.max(0, (now - startAt) / duration));
      // easeOutExpo 定格
      var eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      for (var i = 0; i < nums.length; i++) {
        var target = parseInt(nums[i].getAttribute('data-count-to'), 10) || 0;
        var val = t === 1 ? target : Math.round(target * eased);
        nums[i].textContent = pad2(val);
      }
      if (t < 1) {
        rafIds.push(window.requestAnimationFrame(step));
      }
    }

    rafIds.push(window.requestAnimationFrame(step));
    return function () {
      for (var k = 0; k < rafIds.length; k++) {
        window.cancelAnimationFrame(rafIds[k]);
      }
    };
  }

  function initHeroStage(model) {
    var stageHost = document.getElementById('hero-pipeline-host');
    var pipeInstance = null;

    if (stageHost && window.PipelineStage && typeof window.PipelineStage.mount === 'function') {
      pipeInstance = window.PipelineStage.mount(stageHost, model, {
        onSelectChapter: function (chapterId) {
          if (chapterId) {
            window.location.hash = '#/chapter/' + chapterId;
          }
        }
      });
    }

    var cancelMetrics = animateHeroMetrics(document.getElementById('hero-metrics'));

    state.stageCleanup = function () {
      if (typeof cancelMetrics === 'function') {
        try { cancelMetrics(); } catch (e) {}
      }
      if (pipeInstance && typeof pipeInstance.destroy === 'function') {
        try { pipeInstance.destroy(); } catch (e) {}
      }
      pipeInstance = null;
    };
  }

  function showToast(msg) {
    var box = document.getElementById('toast-container');
    if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2000);
  }

  function copyCommands(text, btnEl) {
    var onOk = function () {
      showToast('命令已复制到剪贴板');
      if (btnEl) {
        var orig = btnEl.getAttribute('data-orig') || '复制命令';
        btnEl.setAttribute('data-orig', orig);
        btnEl.textContent = '已复制 ✓';
        btnEl.classList.add('is-copied');
        setTimeout(function () {
          btnEl.textContent = orig;
          btnEl.classList.remove('is-copied');
        }, 1600);
      }
    };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', 'readonly');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); onOk(); } catch (e) { showToast('请手动选中复制'); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onOk, fallback);
    } else {
      fallback();
    }
  }

  function formatCommandsText(commands) {
    if (Array.isArray(commands)) {
      return commands.map(function (c) {
        if (typeof c === 'string') return c;
        if (c && typeof c === 'object') {
          var prefix = c.comment ? ('# ' + c.comment + '\n') : '';
          return prefix + (c.cmd || c.command || '');
        }
        return '';
      }).filter(Boolean).join('\n');
    }
    return String(commands || '');
  }

  /* -------------------- 弹窗（高清图 Lightbox & 16:9 PDF 预览） -------------------- */

  function openImageModal(title, src) {
    var modal = document.getElementById('app-modal');
    if (!modal) return;
    document.getElementById('modal-badge').textContent = '全景总览图';
    document.getElementById('modal-title').textContent = title || '总览图预览';
    document.getElementById('modal-header-actions').innerHTML =
      '<a class="btn btn-secondary btn-sm" href="' + safeUrl(src) + '" target="_blank" rel="noopener">新窗口打开</a>';
    document.getElementById('modal-body').innerHTML =
      '<img src="' + safeUrl(src) + '" alt="' + escapeHtml(title || '总览图') + '" />';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openPdfModal(title, pdfSrc, pptxSrc) {
    var modal = document.getElementById('app-modal');
    if (!modal) return;
    document.getElementById('modal-badge').textContent = '16:9 课件预览';
    document.getElementById('modal-title').textContent = title || '课件预览';
    var actions = '';
    if (pdfSrc) {
      actions += '<a class="btn btn-secondary btn-sm" href="' + safeUrl(pdfSrc) + '" download>下载 PDF</a>';
    }
    if (pptxSrc) {
      actions += '<a class="btn btn-primary btn-sm" href="' + safeUrl(pptxSrc) + '" download>下载 PPTX</a>';
    }
    document.getElementById('modal-header-actions').innerHTML = actions;
    document.getElementById('modal-body').innerHTML =
      '<div class="pdf-frame-wrap">' +
        '<object data="' + safeUrl(pdfSrc) + '" type="application/pdf">' +
          '<iframe src="' + safeUrl(pdfSrc) + '" title="' + escapeHtml(title) + '"></iframe>' +
        '</object>' +
      '</div>';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var modal = document.getElementById('app-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.getElementById('modal-body').innerHTML = '';
    document.body.style.overflow = '';
  }

  /* -------------------- 快速检索命令面板 (Ctrl + K) -------------------- */

  function openCmdPalette() {
    var overlay = document.getElementById('cmd-overlay');
    var input = document.getElementById('cmd-input');
    if (!overlay || !input) return;
    overlay.hidden = false;
    input.value = '';
    renderCmdResults('');
    setTimeout(function () { input.focus(); }, 20);
  }

  function closeCmdPalette() {
    var overlay = document.getElementById('cmd-overlay');
    if (overlay) overlay.hidden = true;
  }

  function renderCmdResults(query) {
    var box = document.getElementById('cmd-results');
    if (!box || !state.model) return;
    var q = String(query || '').trim().toLowerCase();
    var hits = [];

    if (!q || /检测|模考|考试|错题|自评|掌握|雷达|测验/.test(q)) {
      hits.push({
        title: '整体知识点检测体系（模考 · 专项 · 错题本 · 自评）',
        sub: '覆盖 4 篇 17 章 · ' + state.model.stats.keyPointCount + ' 知识点 · ' + state.model.stats.quizCount + ' 题',
        type: '检测',
        href: '#/assessment'
      });
    }

    for (var i = 0; i < state.model.chapters.length; i++) {
      var ch = state.model.chapters[i];
      var matchCh = !q ||
        ch.rawName.toLowerCase().indexOf(q) !== -1 ||
        ch.cleanName.toLowerCase().indexOf(q) !== -1 ||
        ch.overview.toLowerCase().indexOf(q) !== -1 ||
        ch.partTitle.toLowerCase().indexOf(q) !== -1 ||
        ch.id.toLowerCase().indexOf(q) !== -1;

      if (matchCh) {
        hits.push({
          title: '第 ' + ch.numStr + ' 章 · ' + ch.cleanName,
          sub: ch.partTitle,
          type: '章节',
          href: '#/chapter/' + ch.id
        });
      }

      if (q) {
        for (var k = 0; k < ch.keyPoints.length; k++) {
          var kp = ch.keyPoints[k];
          var kpHay = [kp.title, kp.summary, kp.detail || '', kp.example || '', kp.pitfall || ''].join(' ').toLowerCase();
          if (kpHay.indexOf(q) !== -1) {
            hits.push({
              title: kp.title,
              sub: '第 ' + ch.numStr + ' 章 ' + ch.cleanName,
              type: '要点',
              href: '#/chapter/' + ch.id
            });
          }
        }
        for (var d = 0; d < ch.demos.length; d++) {
          if (ch.demos[d].demoTitle.toLowerCase().indexOf(q) !== -1) {
            hits.push({
              title: ch.demos[d].demoTitle,
              sub: '第 ' + ch.numStr + ' 章交互原理演示',
              type: '演示',
              href: '#/chapter/' + ch.id
            });
          }
        }
        for (var l = 0; l < ch.labs.length; l++) {
          if ((ch.labs[l].labId + ' ' + ch.labs[l].title).toLowerCase().indexOf(q) !== -1) {
            hits.push({
              title: ch.labs[l].labId + ' · ' + ch.labs[l].title,
              sub: '第 ' + ch.numStr + ' 章配套实验',
              type: '实验',
              href: '#/chapter/' + ch.id
            });
          }
        }
      }
    }

    if (!hits.length) {
      box.innerHTML = '<div class="cmd-empty">未找到与「' + escapeHtml(query) + '」匹配的章节或知识点</div>';
      return;
    }

    var shown = hits.slice(0, 12);
    var html = '';
    for (var h = 0; h < shown.length; h++) {
      html +=
        '<button type="button" class="cmd-item" data-cmd-href="' + escapeHtml(shown[h].href) + '">' +
          '<div>' +
            '<div class="cmd-item-title">' + escapeHtml(shown[h].title) + '</div>' +
            '<div class="cmd-item-sub">' + escapeHtml(shown[h].sub) + '</div>' +
          '</div>' +
          '<span class="cmd-item-type">' + escapeHtml(shown[h].type) + '</span>' +
        '</button>';
    }
    box.innerHTML = html;
  }

  /* -------------------- 视图 1：首页 (#/home) — 现代学术精装课程门户 -------------------- */

  function mountHomeDemoPlayer(model, idx) {
    if (!model || !model.allDemos || !model.allDemos.length) return;
    var safeIdx = (idx >= 0 && idx < model.allDemos.length) ? idx : 0;
    state.homeDemoIdx = safeIdx;
    var item = model.allDemos[safeIdx];

    // 更新左侧切换列表高亮
    var items = document.querySelectorAll('[data-home-demo-idx]');
    for (var i = 0; i < items.length; i++) {
      var cur = parseInt(items[i].getAttribute('data-home-demo-idx'), 10);
      items[i].classList.toggle('is-active', cur === safeIdx);
    }

    // 更新右侧上下文头部
    var chLink = document.getElementById('home-demo-chapter-link');
    if (chLink) {
      chLink.setAttribute('href', '#/chapter/' + item.chapterId);
      chLink.textContent = '前往第 ' + item.chapterNumStr + ' 章深读 →';
    }
    var ctxLabel = document.getElementById('home-demo-context');
    if (ctxLabel) {
      ctxLabel.textContent = item.partShort + ' · 第 ' + item.chapterNumStr + ' 章 ' + item.chapterName;
    }

    // 销毁旧实例并挂载真实 StepPlayer
    if (state.homeStepPlayerInstance && typeof state.homeStepPlayerInstance.destroy === 'function') {
      try { state.homeStepPlayerInstance.destroy(); } catch (e) {}
      state.homeStepPlayerInstance = null;
    }

    var host = document.getElementById('home-step-player-host');
    if (!host) return;
    host.innerHTML = '';
    if (window.StepPlayer && typeof window.StepPlayer.mount === 'function') {
      state.homeStepPlayerInstance = window.StepPlayer.mount(host, item.demo, {
        initialStep: 0
      });
    }
  }

  function buildHomeBentoSvgGraph() {
    return (
      '<svg class="bento-graph-svg" viewBox="0 0 560 256" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="obGlow1" cx="0.22" cy="0.30" r="0.55"><stop offset="0%" stop-color="#3b82f6" stop-opacity="0.32"/><stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/></radialGradient>' +
          '<radialGradient id="obGlow2" cx="0.78" cy="0.68" r="0.54"><stop offset="0%" stop-color="#6366f1" stop-opacity="0.28"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0"/></radialGradient>' +
          '<linearGradient id="obEdge1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#60a5fa" stop-opacity="0.85"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.95"/></linearGradient>' +
          '<linearGradient id="obEdge2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.85"/><stop offset="100%" stop-color="#818cf8" stop-opacity="0.95"/></linearGradient>' +
          '<linearGradient id="obEdge3" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#a78bfa" stop-opacity="0.85"/><stop offset="100%" stop-color="#34d399" stop-opacity="0.95"/></linearGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="560" height="256" rx="12" fill="#070c17"/>' +
        '<rect x="0" y="0" width="560" height="256" rx="12" fill="url(#obGlow1)"/>' +
        '<rect x="0" y="0" width="560" height="256" rx="12" fill="url(#obGlow2)"/>' +
        '<g stroke="rgba(148,163,184,0.12)" stroke-width="1" stroke-dasharray="2 6">' +
          '<line x1="24" y1="54" x2="536" y2="54"/>' +
          '<line x1="24" y1="128" x2="536" y2="128"/>' +
          '<line x1="24" y1="202" x2="536" y2="202"/>' +
        '</g>' +
        '<g stroke-linecap="round">' +
          '<path d="M88 78 C132 78, 142 62, 186 62" stroke="url(#obEdge1)" stroke-width="2"/>' +
          '<path d="M88 78 C134 96, 144 136, 190 138" stroke="url(#obEdge1)" stroke-width="1.7"/>' +
          '<path d="M88 176 C134 176, 148 140, 190 138" stroke="url(#obEdge1)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<path d="M186 62 C238 62, 254 84, 306 84" stroke="url(#obEdge2)" stroke-width="2.2"/>' +
          '<path d="M190 138 C242 138, 256 160, 314 160" stroke="url(#obEdge2)" stroke-width="2"/>' +
          '<path d="M186 62 C240 94, 260 158, 314 160" stroke="url(#obEdge2)" stroke-width="1.3" opacity="0.65"/>' +
          '<path d="M306 84 C356 84, 370 108, 412 108" stroke="url(#obEdge3)" stroke-width="2"/>' +
          '<path d="M314 160 C362 160, 372 110, 412 108" stroke="url(#obEdge3)" stroke-width="2"/>' +
          '<path d="M314 160 C374 174, 410 186, 474 182" stroke="url(#obEdge3)" stroke-width="1.8"/>' +
          '<path d="M412 108 C444 108, 450 78, 482 78" stroke="url(#obEdge3)" stroke-width="1.9"/>' +
        '</g>' +
        '<g>' +
          '<circle cx="88" cy="78" r="14" fill="rgba(59,130,246,0.18)" stroke="#60a5fa" stroke-width="1.8"/>' +
          '<circle cx="88" cy="78" r="4.5" fill="#93c5fd"/>' +
          '<text x="88" y="109" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">Hadoop 生态</text>' +
          '<circle cx="88" cy="176" r="11" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>' +
          '<circle cx="88" cy="176" r="3.8" fill="#60a5fa"/>' +
          '<text x="88" y="203" text-anchor="middle" fill="#94a3b8" font-size="10.5">4V 与范式</text>' +
          '<circle cx="186" cy="62" r="16" fill="rgba(14,165,233,0.2)" stroke="#38bdf8" stroke-width="2"/>' +
          '<circle cx="186" cy="62" r="5.5" fill="#e0f2fe"/>' +
          '<text x="186" y="93" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">HDFS 存储</text>' +
          '<circle cx="190" cy="138" r="13" fill="rgba(14,165,233,0.16)" stroke="#0ea5e9" stroke-width="1.6"/>' +
          '<circle cx="190" cy="138" r="4.2" fill="#7dd3fc"/>' +
          '<text x="190" y="167" text-anchor="middle" fill="#cbd5e1" font-size="10.5">HBase / NoSQL</text>' +
          '<circle cx="306" cy="84" r="16" fill="rgba(99,102,241,0.22)" stroke="#818cf8" stroke-width="2"/>' +
          '<circle cx="306" cy="84" r="5.5" fill="#e0e7ff"/>' +
          '<text x="306" y="115" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Spark DAG</text>' +
          '<circle cx="314" cy="160" r="15" fill="rgba(139,92,246,0.22)" stroke="#a78bfa" stroke-width="1.8"/>' +
          '<circle cx="314" cy="160" r="5" fill="#ede9fe"/>' +
          '<text x="314" y="190" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700">Flink 流计算</text>' +
          '<circle cx="412" cy="108" r="12" fill="rgba(167,139,250,0.16)" stroke="#c084fc" stroke-width="1.6"/>' +
          '<circle cx="412" cy="108" r="4.2" fill="#e9d5ff"/>' +
          '<text x="412" y="136" text-anchor="middle" fill="#cbd5e1" font-size="10.5">图与可视化</text>' +
          '<circle cx="482" cy="78" r="15" fill="rgba(16,185,129,0.22)" stroke="#34d399" stroke-width="2"/>' +
          '<circle cx="482" cy="78" r="5" fill="#d1fae5"/>' +
          '<text x="482" y="109" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">协同过滤推荐</text>' +
          '<circle cx="474" cy="182" r="12" fill="rgba(20,184,166,0.18)" stroke="#2dd4bf" stroke-width="1.6"/>' +
          '<circle cx="474" cy="182" r="4.2" fill="#ccfbf1"/>' +
          '<text x="474" y="210" text-anchor="middle" fill="#cbd5e1" font-size="10.5">行业与医学</text>' +
        '</g>' +
      '</svg>'
    );
  }

  function buildHomeCatalogHtml(model, activeFilter, revealMode) {
    var mode = revealMode || 'scroll';
    var catalogHtml = '';
    for (var p = 0; p < model.parts.length; p++) {
      var part = model.parts[p];
      if (activeFilter !== 'ALL' && activeFilter !== part.id) continue;

      var cleanPartTitle = String(part.title || '').replace(/^第[一二三四1-4]篇\s*/, '').trim() || part.title;
      var partKps = 0;
      var partDemos = 0;
      var partLabs = 0;
      var cardsHtml = '';

      for (var c = 0; c < part.chapters.length; c++) {
        var ch = part.chapters[c];
        partKps += ch.keyPoints.length;
        partDemos += ch.demos.length;
        partLabs += ch.labs.length;

        var badgesHtml = '';
        if (ch.demos.length > 0) {
          badgesHtml += '<span class="portal-ch-pill is-demo"><i class="pill-dot"></i>原理演示</span>';
        }
        if (ch.labs.length > 0) {
          badgesHtml += '<span class="portal-ch-pill is-lab">' + escapeHtml(ch.labs[0].labId) + '</span>';
        }

        // 本章真实前 2 个核心要点短标题，直接展示知识厚度
        var kpChipsHtml = '';
        var maxChips = Math.min(2, ch.keyPoints.length);
        for (var k = 0; k < maxChips; k++) {
          kpChipsHtml += '<span class="portal-kp-chip">' + escapeHtml(ch.keyPoints[k].title) + '</span>';
        }
        if (ch.keyPoints.length > 2) {
          kpChipsHtml += '<span class="portal-kp-more">+' + (ch.keyPoints.length - 2) + ' 要点</span>';
        }

        var cardDelay = Math.min(c, 5) * 45;
        cardsHtml +=
          '<a href="#/chapter/' + escapeHtml(ch.id) + '" class="portal-ch-card reveal-up" data-reveal="' + mode + '" style="--reveal-delay:' + cardDelay + 'ms;--part-accent:' + part.accent + ';--part-soft:' + part.soft + ';--part-border:' + part.border + '">' +
            '<div class="portal-ch-top">' +
              '<span class="portal-ch-num">CH ' + escapeHtml(ch.numStr) + '</span>' +
              '<div class="portal-ch-pills">' + badgesHtml + '</div>' +
            '</div>' +
            '<h3 class="portal-ch-title">' + escapeHtml(ch.cleanName) + '</h3>' +
            '<p class="portal-ch-overview">' + escapeHtml(ch.overview) + '</p>' +
            '<div class="portal-ch-kps">' + kpChipsHtml + '</div>' +
          '</a>';
      }

      var partStatsHtml =
        '<span>' + part.chapters.length + ' 章</span>' +
        '<span>' + partKps + ' 要点</span>';
      if (partDemos > 0) partStatsHtml += '<span class="is-accent">' + partDemos + ' 组演示</span>';
      if (partLabs > 0) partStatsHtml += '<span>' + partLabs + ' 实验</span>';

      var isPartCollapsed = (activeFilter === 'ALL') && !!(state.homeCollapsedParts && state.homeCollapsedParts[part.id]);

      catalogHtml +=
        '<div class="portal-part-group' + (isPartCollapsed ? ' is-collapsed' : '') + '" data-home-part-group="' + escapeHtml(part.id) + '" style="--part-accent:' + part.accent + ';--part-soft:' + part.soft + ';--part-border:' + part.border + '">' +
          '<div class="portal-part-banner reveal-up" data-reveal="' + mode + '">' +
            '<div class="portal-part-banner-left" data-home-toggle-part="' + escapeHtml(part.id) + '" title="点击展开或收起本篇章节">' +
              '<span class="portal-part-badge">' + escapeHtml(part.code) + '</span>' +
              '<div>' +
                '<div class="portal-part-subrow">' +
                  '<span class="portal-part-short">' + escapeHtml(part.short) + '</span>' +
                  '<span class="portal-part-range">' + escapeHtml(part.range) + '</span>' +
                '</div>' +
                '<h3 class="portal-part-title">' + escapeHtml(cleanPartTitle) + '</h3>' +
              '</div>' +
            '</div>' +
            '<div class="portal-part-banner-right">' +
              '<div class="portal-part-stats">' + partStatsHtml + '</div>' +
              '<button type="button" class="portal-part-toggle" data-home-toggle-part="' + escapeHtml(part.id) + '" aria-expanded="' + (isPartCollapsed ? 'false' : 'true') + '">' +
                '<span class="portal-part-toggle-label">' + (isPartCollapsed ? ('展开 ' + part.chapters.length + ' 章') : '收起章节') + '</span>' +
                '<svg class="part-chevron" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>' +
              '</button>' +
              '<a href="#/chapter/' + escapeHtml(part.firstChapter) + '" class="portal-part-go">进入本篇 →</a>' +
            '</div>' +
          '</div>' +
          '<div class="portal-ch-grid">' + cardsHtml + '</div>' +
        '</div>';
    }
    return catalogHtml;
  }

  function renderMiniTerminalLines(labObj) {
    var lines = labObj ? formatCommandsText(labObj.commands).split('\n').slice(0, 6) : [
      '# 启动 Hadoop 并上传本地文件到 HDFS',
      'start-dfs.sh',
      'hdfs dfs -mkdir -p /user/hadoop/input',
      'hdfs dfs -put local.txt /user/hadoop/input'
    ];
    var html = '';
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      var isComment = /^\s*#/.test(ln);
      html +=
        '<div class="mini-term-line' + (isComment ? ' is-comment' : '') + '">' +
          (isComment ? '' : '<span class="mini-term-prompt">$</span>') +
          '<span>' + escapeHtml(ln) + '</span>' +
        '</div>';
    }
    return html;
  }

  function renderHomeView(root, model) {
    var st = model.stats;
    var activeFilter = state.homePartFilter || 'ALL';

    // 第二幕：6 组真实演示切换列表
    var demosList = model.allDemos || [];
    var defaultDemoIdx = state.homeDemoIdx;
    if (defaultDemoIdx < 0 || defaultDemoIdx >= demosList.length) {
      defaultDemoIdx = demosList.length > 1 ? 1 : 0;
    }
    var demoSidebarHtml = '';
    for (var d = 0; d < demosList.length; d++) {
      var dm = demosList[d];
      var isAct = d === defaultDemoIdx;
      demoSidebarHtml +=
        '<button type="button" class="demo-picker-item' + (isAct ? ' is-active' : '') + '" data-home-demo-idx="' + d + '" style="--part-accent:' + dm.accent + '">' +
          '<div class="dpi-top">' +
            '<span class="dpi-ch">CH ' + escapeHtml(dm.chapterNumStr) + '</span>' +
            '<span class="dpi-steps">' + dm.stepCount + ' 步动画</span>' +
          '</div>' +
          '<div class="dpi-title">' + escapeHtml(dm.demo.demoTitle) + '</div>' +
        '</button>';
    }

    // 第三幕右上 Bento：精选 4 个高人气实验供终端原地切换
    var featuredLabIds = ['ch3', 'ch7', 'ch10', 'ch12'];
    var featuredLabs = [];
    for (var fl = 0; fl < featuredLabIds.length; fl++) {
      for (var al = 0; al < model.allLabs.length; al++) {
        if (model.allLabs[al].chapterId === featuredLabIds[fl]) {
          featuredLabs.push(model.allLabs[al]);
          break;
        }
      }
    }
    if (!featuredLabs.length && model.allLabs.length) {
      featuredLabs = model.allLabs.slice(0, 4);
    }
    var activeLab = featuredLabs[0] || null;
    var labTabLabels = ['HDFS', 'MapReduce', 'Spark', 'Flink'];
    var labTabsHtml = '';
    for (var lt = 0; lt < featuredLabs.length; lt++) {
      labTabsHtml +=
        '<button type="button" class="mini-term-tab' + (lt === 0 ? ' is-active' : '') + '" data-bento-lab-ch="' + escapeHtml(featuredLabs[lt].chapterId) + '">' +
          escapeHtml(labTabLabels[lt] || featuredLabs[lt].labId) +
        '</button>';
    }

    // 第四幕篇章筛选栏
    var filterHtml = '<button type="button" class="portal-filter-btn' + (activeFilter === 'ALL' ? ' is-active' : '') + '" data-home-part="ALL">全部四篇 <em>' + st.chapterCount + '</em></button>';
    for (var f = 0; f < model.parts.length; f++) {
      var fp = model.parts[f];
      filterHtml +=
        '<button type="button" class="portal-filter-btn' + (activeFilter === fp.id ? ' is-active' : '') + '" data-home-part="' + escapeHtml(fp.id) + '" style="--part-accent:' + fp.accent + '">' +
          '<i class="pf-dot"></i>' + escapeHtml(fp.short) + ' <em>' + fp.chapters.length + '</em>' +
        '</button>';
    }

    var catalogHtml = buildHomeCatalogHtml(model, activeFilter, 'scroll');

    root.innerHTML =
      '<div class="view-stage obsidian-home">' +
        /* ==================== 第一幕：电影级黑曜石首屏 + 全幅 2.5D 分布式管线大舞台 ==================== */
        '<section class="ob-hero">' +
          '<div class="ob-hero-aurora" aria-hidden="true"></div>' +
          '<div class="ob-hero-grid-bg" aria-hidden="true"></div>' +
          '<div class="home-container">' +
            '<div class="ob-hero-header">' +
              '<div class="ob-eyebrow reveal-up" data-reveal="immediate" style="--reveal-delay:20ms">' +
                '<span class="ob-eyebrow-pulse"></span>' +
                '<span class="ob-eyebrow-badge">3RD EDITION</span>' +
                '<span class="ob-eyebrow-text">《大数据技术原理与应用》交互式架构全景课程站</span>' +
              '</div>' +
              '<h1 class="ob-hero-title">' +
                '<span class="reveal-mask"><span class="reveal-line ob-metal-text" data-reveal="immediate" style="--reveal-delay:90ms">大数据技术原理与应用</span></span>' +
              '</h1>' +
              '<p class="ob-hero-sub reveal-up" data-reveal="immediate" style="--reveal-delay:170ms">从 HDFS 三副本机架存储到 Spark 内存 DAG 与 Flink 毫秒流计算——告别死记硬背，在真实可交互的分布式架构台上亲手拆解每一层底层机制。</p>' +
              '<div class="ob-hero-actions reveal-up" data-reveal="immediate" style="--reveal-delay:240ms">' +
                '<a href="#/chapter/ch1" class="ob-btn-primary">开始第 01 章学习 <span aria-hidden="true">→</span></a>' +
                '<a href="#/graph" class="ob-btn-glass">打开全景知识图谱</a>' +
                '<button type="button" class="ob-btn-ghost" data-scroll-target="sec-home-playground">直接体验原理沙盒 ↓</button>' +
              '</div>' +
            '</div>' +

            '<div class="ob-stage-shell reveal-up" data-reveal="immediate" style="--reveal-delay:300ms">' +
              '<div id="hero-pipeline-host"></div>' +
            '</div>' +

            '<div class="ob-metrics-strip reveal-up" id="hero-metrics" data-reveal="immediate" style="--reveal-delay:380ms">' +
              '<div class="ob-m-item"><span class="ob-m-num" data-count-to="' + st.partCount + '">00</span><span class="ob-m-label">教材篇章</span></div>' +
              '<div class="ob-m-item"><span class="ob-m-num" data-count-to="' + st.chapterCount + '">00</span><span class="ob-m-label">核心章节</span></div>' +
              '<div class="ob-m-item"><span class="ob-m-num" data-count-to="' + st.keyPointCount + '">00</span><span class="ob-m-label">精炼知识点</span></div>' +
              '<div class="ob-m-item"><span class="ob-m-num" data-count-to="' + st.demoCount + '">00</span><span class="ob-m-label">交互演示</span></div>' +
              '<div class="ob-m-item"><span class="ob-m-num" data-count-to="' + st.labCount + '">00</span><span class="ob-m-label">集群实验</span></div>' +
              '<div class="ob-m-item"><span class="ob-m-num" data-count-to="' + st.quizCount + '">00</span><span class="ob-m-label">随堂自测</span></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* ==================== 第二幕：暗曜核心原理交互体验沙盒 ==================== */
        '<section class="ob-band ob-band-divider" id="sec-home-playground">' +
          '<div class="home-container">' +
            '<div class="portal-sec-head">' +
              '<div>' +
                '<span class="ob-kicker reveal-up" data-reveal="scroll">01 / INTERACTIVE MECHANISM LAB</span>' +
                '<h2 class="ob-heading"><span class="reveal-mask" data-reveal="scroll"><span class="reveal-line" style="--reveal-delay:60ms">核心原理 · 沉浸式分步演示沙盒</span></span></h2>' +
                '<p class="ob-sub reveal-up" data-reveal="scroll" style="--reveal-delay:110ms">直接在这里切换全书 ' + demosList.length + ' 组核心分布式机理动画，逐步观察节点通信、三副本写入、资源调度与异步快照全过程。</p>' +
              '</div>' +
              '<div class="playground-head-right reveal-up" data-reveal="scroll" style="--reveal-delay:140ms">' +
                '<span class="ob-ctx-pill" id="home-demo-context"></span>' +
                '<a href="#/chapter/ch3" class="ob-btn-glass ob-btn-sm" id="home-demo-chapter-link">前往对应章节深读 →</a>' +
              '</div>' +
            '</div>' +

            '<div class="playground-shell reveal-up" data-reveal="scroll" style="--reveal-delay:120ms">' +
              '<div class="playground-sidebar" role="tablist" aria-label="选择原理分步演示">' +
                '<div class="playground-side-head">ALL ' + pad2(demosList.length) + ' SIMULATIONS</div>' +
                '<div class="playground-picker-list">' + demoSidebarHtml + '</div>' +
              '</div>' +
              '<div class="playground-stage">' +
                '<div id="home-step-player-host" class="home-step-player-host"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* ==================== 第三幕：暗曜精密 Bento 能力展区 ==================== */
        '<section class="ob-band ob-band-divider">' +
          '<div class="home-container">' +
            '<div class="portal-sec-head">' +
              '<div>' +
                '<span class="ob-kicker reveal-up" data-reveal="scroll">02 / ENGINEERING WORKSPACE</span>' +
                '<h2 class="ob-heading"><span class="reveal-mask" data-reveal="scroll"><span class="reveal-line" style="--reveal-delay:60ms">知识星图、实验终端与课程资产</span></span></h2>' +
                '<p class="ob-sub reveal-up" data-reveal="scroll" style="--reveal-delay:110ms">首页即可预览交互拓扑、切换四大集群实验命令，顶栏支持全站一键切换暗曜与亮色主题。</p>' +
              '</div>' +
            '</div>' +

            '<div class="bento-showcase">' +
              '<a href="#/graph" class="bento-tile bento-tile-large reveal-up" data-reveal="scroll" style="--reveal-delay:50ms">' +
                '<div class="bento-tile-head">' +
                  '<span class="bento-tag is-blue">全景知识星图</span>' +
                  '<span class="bento-arrow" aria-hidden="true">↗</span>' +
                '</div>' +
                '<h3 class="bento-title">四篇十七章技术演进关系网</h3>' +
                '<p class="bento-desc">以四色架构层串起全书 17 章节点与 14 条跨章演进脉络，支持拖拽平移、滚轮缩放、搜索定位与一键进入正文。</p>' +
                '<div class="bento-visual-box">' + buildHomeBentoSvgGraph() + '</div>' +
                '<div class="bento-foot">' +
                  '<span>17 章节节点 · 14 演进边</span>' +
                  '<span class="bento-cta">进入全屏知识图谱 →</span>' +
                '</div>' +
              '</a>' +

              '<div class="bento-tile reveal-up" data-reveal="scroll" style="--reveal-delay:120ms">' +
                '<div class="bento-tile-head">' +
                  '<span class="bento-tag is-teal">集群实验工坊</span>' +
                  '<a href="#/resources" class="bento-arrow" data-jump-res-tab="labs" aria-label="前往全部实验">↗</a>' +
                '</div>' +
                '<h3 class="bento-title">8 个经典大数据集群上机实验</h3>' +
                '<p class="bento-desc">原地切换查看 HDFS、MapReduce、Spark 与 Flink 核心终端命令，全部命令卡支持一键复制。</p>' +
                '<div class="mini-terminal">' +
                  '<div class="mini-term-bar">' +
                    '<div class="mini-term-dots"><i></i><i></i><i></i></div>' +
                    '<div class="mini-term-tabs" role="tablist" aria-label="切换预览实验命令">' + labTabsHtml + '</div>' +
                  '</div>' +
                  '<div class="mini-term-body" id="bento-term-body">' + renderMiniTerminalLines(activeLab) + '</div>' +
                '</div>' +
                '<div class="bento-foot">' +
                  '<span id="bento-term-meta">' + escapeHtml(activeLab ? (activeLab.labId + ' · ' + activeLab.title) : '实验 1 – 实验 8 全收录') + '</span>' +
                  '<a href="#/resources" class="bento-cta" data-jump-res-tab="labs">全部 8 个实验 →</a>' +
                '</div>' +
              '</div>' +

              '<a href="#/resources" class="bento-tile reveal-up" data-reveal="scroll" style="--reveal-delay:180ms" data-jump-res-tab="slides">' +
                '<div class="bento-tile-head">' +
                  '<span class="bento-tag is-indigo">课件与自测中心</span>' +
                  '<span class="bento-arrow" aria-hidden="true">↗</span>' +
                '</div>' +
                '<h3 class="bento-title">16:9 宽屏课件与即时解析自测</h3>' +
                '<p class="bento-desc">集中提供 16:9 课件弹窗预览与下载、架构总览图以及 ' + st.quizCount + ' 道覆盖全书考点的交互自测题。</p>' +
                '<div class="mini-deck-preview" aria-hidden="true">' +
                  '<div class="mini-slide-card">' +
                    '<span class="msc-badge">16:9 SLIDES</span>' +
                    '<div class="msc-bars"><i></i><i></i><i></i></div>' +
                    '<div class="msc-num">' + pad2(model.allSlides.length) + ' 套课程课件</div>' +
                  '</div>' +
                  '<div class="mini-quiz-card">' +
                    '<span class="mqc-badge">INSTANT QUIZ</span>' +
                    '<div class="mqc-opts"><span class="is-ok">A · 正确答案解析</span><span>B · 常见误区辨析</span></div>' +
                    '<div class="mqc-num">' + pad2(st.quizCount) + ' 道随堂自测</div>' +
                  '</div>' +
                '</div>' +
                '<div class="bento-foot">' +
                  '<span>在线弹窗预览 · 离线直开</span>' +
                  '<span class="bento-cta">进入资源中心 →</span>' +
                '</div>' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* ==================== 第四幕：暗曜四篇十七章星舰课程索引 ==================== */
        '<section class="ob-band ob-band-divider" id="sec-catalog">' +
          '<div class="home-container">' +
            '<div class="portal-sec-head">' +
              '<div>' +
                '<span class="ob-kicker reveal-up" data-reveal="scroll">03 / TEXTBOOK CURRICULUM</span>' +
                '<h2 class="ob-heading"><span class="reveal-mask" data-reveal="scroll"><span class="reveal-line" style="--reveal-delay:60ms">四篇 · 十七章完整课程索引</span></span></h2>' +
                '<p class="ob-sub reveal-up" data-reveal="scroll" style="--reveal-delay:110ms">点击任意章节直达沉浸式学习视图，配齐要点精讲、交互演示动画、概念对比表与随堂自测。</p>' +
              '</div>' +
              '<div class="portal-filter-bar reveal-up" data-reveal="scroll" style="--reveal-delay:130ms" role="tablist" aria-label="按篇章筛选">' + filterHtml + '</div>' +
            '</div>' +
            '<div class="portal-catalog" id="home-parts-catalog">' + catalogHtml + '</div>' +
          '</div>' +
        '</section>' +
      '</div>';

    initScrollChoreography(root);
    initHeroStage(model);
    mountHomeDemoPlayer(model, defaultDemoIdx);
  }

  /* -------------------- 视图 2：课程章节页 (#/chapter/ch1..ch17) -------------------- */

  function renderQuizCardHtml(q, answerMap, scopeAttr) {
    var chosen = answerMap[q.key];
    var hasAnswered = typeof chosen === 'number';
    var optsHtml = '';
    for (var o = 0; o < q.options.length; o++) {
      var cls = 'quiz-opt';
      if (hasAnswered) {
        if (o === q.answerIndex) cls += ' is-correct';
        else if (o === chosen && chosen !== q.answerIndex) cls += ' is-wrong';
      }
      optsHtml +=
        '<button type="button" class="' + cls + '" data-quiz-scope="' + scopeAttr + '" data-quiz-key="' + escapeHtml(q.key) + '" data-opt-idx="' + o + '"' + (hasAnswered ? ' disabled' : '') + '>' +
          '<span class="quiz-opt-letter">' + (OPTION_LETTERS[o] || (o + 1)) + '</span>' +
          '<span>' + escapeHtml(q.options[o]) + '</span>' +
        '</button>';
    }

    var explainHtml = '';
    if (hasAnswered) {
      var isRight = chosen === q.answerIndex;
      explainHtml =
        '<div class="quiz-explain">' +
          '<strong>' + (isRight ? '回答正确 · ' : '正确答案：' + (OPTION_LETTERS[q.answerIndex] || (q.answerIndex + 1)) + ' · ') + '</strong>' +
          escapeHtml(q.explanation || '请结合本章核心知识点复习巩固。') +
        '</div>';
    }

    return (
      '<article class="quiz-card" data-quiz-card-key="' + escapeHtml(q.key) + '">' +
        '<p class="quiz-q">' + escapeHtml(q.question) + '</p>' +
        '<div class="quiz-options">' + optsHtml + '</div>' +
        explainHtml +
      '</article>'
    );
  }

  function renderChapterView(root, model, chapterId) {
    var ch = model.chapterById[chapterId] || model.chapters[0];
    if (!ch) return;
    state.currentChapterId = ch.id;

    // 1. 左侧完整 4 篇 17 章可折叠书本目录树（默认仅展开当前所在篇）
    if (!state.railCollapsedParts) {
      state.railCollapsedParts = {};
      for (var rp0 = 0; rp0 < model.parts.length; rp0++) {
        state.railCollapsedParts[model.parts[rp0].id] = (model.parts[rp0].id !== ch.partId);
      }
    } else {
      state.railCollapsedParts[ch.partId] = false;
    }

    var anyRailCollapsed = false;
    var railHtml = '';
    for (var p = 0; p < model.parts.length; p++) {
      var part = model.parts[p];
      var isCollapsedPart = !!state.railCollapsedParts[part.id];
      if (isCollapsedPart) anyRailCollapsed = true;
      var itemsHtml = '';
      for (var c = 0; c < part.chapters.length; c++) {
        var item = part.chapters[c];
        var activeCls = item.id === ch.id ? ' is-active' : '';
        var dotHtml = (item.demos.length > 0 || item.labs.length > 0)
          ? '<span class="rail-badges" title="' + (item.demos.length ? '含原理演示 ' : '') + (item.labs.length ? '含配套实验' : '') + '"><i class="rail-dot"></i></span>'
          : '';
        itemsHtml +=
          '<li>' +
            '<a href="#/chapter/' + escapeHtml(item.id) + '" class="rail-link' + activeCls + '">' +
              '<span class="rail-link-left">' +
                '<span class="rail-num">' + escapeHtml(item.numStr) + '</span>' +
                '<span class="rail-name">' + escapeHtml(item.cleanName) + '</span>' +
              '</span>' +
              dotHtml +
            '</a>' +
          '</li>';
      }
      railHtml +=
        '<div class="rail-part' + (isCollapsedPart ? ' is-collapsed' : '') + '" data-rail-part-id="' + escapeHtml(part.id) + '">' +
          '<button type="button" class="rail-part-toggle" data-rail-toggle-part="' + escapeHtml(part.id) + '" aria-expanded="' + (isCollapsedPart ? 'false' : 'true') + '">' +
            '<span class="rail-part-toggle-left">' +
              '<svg class="part-chevron" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>' +
              '<span class="rail-part-name">' + escapeHtml(part.title) + '</span>' +
            '</span>' +
            '<span class="rail-part-count">' + part.chapters.length + '</span>' +
          '</button>' +
          '<ul class="rail-list">' + itemsHtml + '</ul>' +
        '</div>';
    }

    // 2. 核心要点网格（保留精简卡片外观，支持点击展开深入解析/示例/代码/易错点）
    var hasAnyDeep = false;
    var kpHtml = '';
    for (var k = 0; k < ch.keyPoints.length; k++) {
      var kp = ch.keyPoints[k];
      var deepInner = '';
      if (kp.detail || kp.example || kp.pitfall || kp.code) {
        hasAnyDeep = true;
        deepInner =
          '<details class="kp-deep">' +
            '<summary class="kp-deep-toggle"><span>展开深入解析 · 示例与考点</span><svg class="kp-deep-chev" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></summary>' +
            '<div class="kp-deep-body">' +
              (kp.detail ? '<div class="kp-deep-block"><span class="kp-deep-label">原理解析</span><p>' + escapeHtml(kp.detail) + '</p></div>' : '') +
              (kp.example ? '<div class="kp-deep-block is-example"><span class="kp-deep-label">典型示例</span><p>' + escapeHtml(kp.example) + '</p></div>' : '') +
              (kp.code ? '<div class="kp-deep-code-wrap"><pre class="kp-deep-code">' + escapeHtml(kp.code) + '</pre></div>' : '') +
              (kp.pitfall ? '<div class="kp-deep-block is-pitfall"><span class="kp-deep-label">易错提醒</span><p>' + escapeHtml(kp.pitfall) + '</p></div>' : '') +
            '</div>' +
          '</details>';
      }
      kpHtml +=
        '<div class="kp-card">' +
          '<div class="kp-card-head">' +
            '<span class="kp-index">' + pad2(k + 1) + '</span>' +
            '<h3 class="kp-title">' + escapeHtml(kp.title) + '</h3>' +
          '</div>' +
          '<p class="kp-summary">' + escapeHtml(kp.summary) + '</p>' +
          deepInner +
        '</div>';
    }

    // 3. 点动原理演示（仅本章存在时渲染）
    var demoSectionHtml = '';
    if (ch.demos.length > 0) {
      var activeDemoIdx = state.activeDemoIdxByCh[ch.id] || 0;
      if (activeDemoIdx >= ch.demos.length) activeDemoIdx = 0;
      var demoTabs = '';
      if (ch.demos.length > 1) {
        demoTabs = '<div class="demo-tabs">';
        for (var d = 0; d < ch.demos.length; d++) {
          demoTabs += '<button type="button" class="demo-tab-btn' + (d === activeDemoIdx ? ' is-active' : '') + '" data-demo-idx="' + d + '">' + escapeHtml(ch.demos[d].demoTitle) + '</button>';
        }
        demoTabs += '</div>';
      }
      demoSectionHtml =
        '<section class="doc-section" id="sec-ch-demo">' +
          '<div class="doc-section-head">' +
            '<h2 class="doc-h2">核心原理分步演示</h2>' +
            '<span class="doc-count">' + ch.demos.length + ' 组交互演示</span>' +
          '</div>' +
          demoTabs +
          '<div id="chapter-step-player-host" class="step-player-wrap"></div>' +
        '</section>';
    }

    // 4. 概念对比（仅本章存在时渲染）
    var compSectionHtml = '';
    if (ch.comparisons.length > 0) {
      var compBlocks = '';
      for (var ci = 0; ci < ch.comparisons.length; ci++) {
        var comp = ch.comparisons[ci];
        var dims = Array.isArray(comp.dimensions) ? comp.dimensions : [];
        var ths = '<th>对比对象</th>' + dims.map(function (dm) { return '<th>' + escapeHtml(dm) + '</th>'; }).join('');
        var trs = (comp.items || []).map(function (it) {
          var tds = (it.values || []).map(function (v) { return '<td>' + escapeHtml(v) + '</td>'; }).join('');
          return '<tr><td class="row-name">' + escapeHtml(it.name) + '</td>' + tds + '</tr>';
        }).join('');
        compBlocks +=
          '<div class="comp-block">' +
            '<h3 class="comp-title">' + escapeHtml(comp.title) + '</h3>' +
            '<div class="table-scroll"><table class="clean-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table></div>' +
          '</div>';
      }
      compSectionHtml =
        '<section class="doc-section" id="sec-ch-comp">' +
          '<div class="doc-section-head">' +
            '<h2 class="doc-h2">核心概念对比</h2>' +
          '</div>' +
          compBlocks +
        '</section>';
    }

    // 5. 配套实验（仅本章存在时渲染）
    var labSectionHtml = '';
    if (ch.labs.length > 0) {
      var labCards = '';
      for (var li = 0; li < ch.labs.length; li++) {
        var lab = ch.labs[li];
        var cmdText = formatCommandsText(lab.commands);
        labCards +=
          '<article class="lab-card">' +
            '<div class="lab-head">' +
              '<div>' +
                '<span class="lab-id-badge">' + escapeHtml(lab.labId) + '</span>' +
                '<h3 class="lab-title">' + escapeHtml(lab.title) + '</h3>' +
                '<p class="lab-goal">' + escapeHtml(lab.goal) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="cmd-box">' +
              '<div class="cmd-bar">' +
                '<span>核心命令与操作步骤</span>' +
                '<button type="button" class="cmd-copy-btn" data-copy-text="' + escapeHtml(cmdText) + '">复制命令</button>' +
              '</div>' +
              '<pre class="cmd-code">' + escapeHtml(cmdText) + '</pre>' +
            '</div>' +
          '</article>';
      }
      labSectionHtml =
        '<section class="doc-section" id="sec-ch-lab">' +
          '<div class="doc-section-head">' +
            '<h2 class="doc-h2">配套实验实践</h2>' +
          '</div>' +
          labCards +
        '</section>';
    }

    // 6. 随堂自测（仅本章存在时渲染）
    var quizSectionHtml = '';
    if (ch.quizzes.length > 0) {
      var qCards = ch.quizzes.map(function (q) {
        return renderQuizCardHtml(q, state.chapterQuizAnswers, 'chapter');
      }).join('');
      quizSectionHtml =
        '<section class="doc-section" id="sec-ch-quiz">' +
          '<div class="doc-section-head">' +
            '<h2 class="doc-h2">本章随堂自测</h2>' +
            '<span class="doc-count">' + ch.quizzes.length + ' 题</span>' +
          '</div>' +
          '<div class="quiz-list">' + qCards + '</div>' +
        '</section>';
    }

    // 7. 课件与总览图紧凑资源条（有则展示，无空占位）
    var resRows = '';
    for (var s = 0; s < ch.slides.length; s++) {
      var sl = ch.slides[s];
      var slTitle = cleanDisplayTitle(sl.title) || (ch.partTitle + ' 配套课件');
      resRows +=
        '<div class="resource-row">' +
          '<div class="resource-row-info">' +
            '<span class="resource-row-icon"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="14" height="10" rx="1.8"/><path d="M7 17h6M10 14v3"/></svg></span>' +
            '<div>' +
              '<div class="resource-row-title">' + escapeHtml(slTitle) + '</div>' +
              '<div class="resource-row-sub">16:9 教学课件（支持在线预览与原件下载）</div>' +
            '</div>' +
          '</div>' +
          '<div class="resource-row-actions">' +
            (sl.pdf ? '<button type="button" class="btn btn-secondary btn-sm" data-pdf-src="' + safeUrl(sl.pdf) + '" data-pptx-src="' + safeUrl(sl.pptx || '') + '" data-pdf-title="' + escapeHtml(slTitle) + '">在线预览</button>' : '') +
            (sl.pptx ? '<a class="btn btn-ghost btn-sm" href="' + safeUrl(sl.pptx) + '" download>下载 PPTX</a>' : '') +
          '</div>' +
        '</div>';
    }
    if (ch.infographic) {
      resRows +=
        '<div class="resource-row">' +
          '<div class="resource-row-info">' +
            '<span class="resource-row-icon"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="14" height="12" rx="1.8"/><circle cx="7.5" cy="8.5" r="1.2"/><path d="M17 13l-3.5-3.5L7 16"/></svg></span>' +
            '<div>' +
              '<div class="resource-row-title">' + escapeHtml(ch.partTitle) + ' · 知识全景总览图</div>' +
              '<div class="resource-row-sub">高清矢量结构图，点击弹窗放大检视</div>' +
            '</div>' +
          '</div>' +
          '<div class="resource-row-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-img-src="' + safeUrl(ch.infographic) + '" data-img-title="' + escapeHtml(ch.partTitle + ' · 知识全景总览图') + '">放大查看</button>' +
          '</div>' +
        '</div>';
    }

    var mediaHtml = '';
    if (ch.aiMedia && ch.aiMedia.length > 0) {
      var mCards = ch.aiMedia.map(function (am) {
        var player = am.type === 'video'
          ? '<video controls preload="metadata" src="' + safeUrl(am.src) + '"></video>'
          : am.type === 'audio'
            ? '<audio controls preload="metadata" src="' + safeUrl(am.src) + '"></audio>'
            : '<a class="btn btn-secondary btn-sm" href="' + safeUrl(am.src) + '" target="_blank" rel="noopener">打开扩展资源 →</a>';
        return '<div class="media-card"><strong>' + escapeHtml(am.title || '音视频导学') + '</strong>' + player + '</div>';
      }).join('');
      mediaHtml = '<div class="media-grid">' + mCards + '</div>';
    }

    var resourceSectionHtml = (resRows || mediaHtml)
      ? '<section class="doc-section" id="sec-ch-resources">' +
          '<div class="doc-section-head"><h2 class="doc-h2">课件与全景资料</h2></div>' +
          '<div class="resource-strip">' + resRows + '</div>' +
          mediaHtml +
        '</section>'
      : '';

    // 8. 上一章 / 下一章翻页
    var curIdx = model.chapters.indexOf(ch);
    var prevCh = curIdx > 0 ? model.chapters[curIdx - 1] : null;
    var nextCh = curIdx < model.chapters.length - 1 ? model.chapters[curIdx + 1] : null;
    var pagerHtml =
      '<nav class="chapter-pager" aria-label="章节翻页">' +
        (prevCh
          ? '<a href="#/chapter/' + escapeHtml(prevCh.id) + '" class="pager-link"><span class="pager-dir">← 上一章</span><span class="pager-title">第 ' + escapeHtml(prevCh.numStr) + ' 章 · ' + escapeHtml(prevCh.cleanName) + '</span></a>'
          : '<div></div>') +
        (nextCh
          ? '<a href="#/chapter/' + escapeHtml(nextCh.id) + '" class="pager-link is-next"><span class="pager-dir">下一章 →</span><span class="pager-title">第 ' + escapeHtml(nextCh.numStr) + ' 章 · ' + escapeHtml(nextCh.cleanName) + '</span></a>'
          : '<div></div>') +
      '</nav>';

    // 组装双栏视图
    var isChRead = window.AssessmentSystem && typeof window.AssessmentSystem.isChapterRead === 'function'
      ? window.AssessmentSystem.isChapterRead(ch.id)
      : false;
    var metaChips = '<span class="meta-chip">' + ch.keyPoints.length + ' 核心要点</span>';
    if (ch.demos.length > 0) metaChips += '<span class="meta-chip">' + ch.demos.length + ' 原理演示</span>';
    if (ch.comparisons.length > 0) metaChips += '<span class="meta-chip">' + ch.comparisons.length + ' 对比表</span>';
    if (ch.labs.length > 0) metaChips += '<span class="meta-chip">配套 ' + escapeHtml(ch.labs[0].labId) + '</span>';
    metaChips += '<span class="meta-chip">' + ch.quizzes.length + ' 自测题</span>';
    metaChips += '<a href="#/graph" class="meta-chip is-link">在知识图谱中定位 →</a>';
    metaChips += '<a href="#/assessment/practice/' + escapeHtml(ch.id) + '" class="meta-chip is-link">检测本章 →</a>';
    metaChips += '<button type="button" class="meta-chip meta-chip-btn' + (isChRead ? ' is-done' : '') + '" data-ch-mark-read="' + escapeHtml(ch.id) + '">' + (isChRead ? '本章已学 ✓' : '标记本章已学') + '</button>';

    root.innerHTML =
      '<div class="chapter-shell view-stage">' +
        '<aside class="book-rail" id="book-rail" aria-label="全书章节目录">' +
          '<div class="rail-head">' +
            '<span class="rail-label">教材目录 · 4 篇 17 章</span>' +
            '<div class="rail-head-actions">' +
              '<button type="button" class="rail-toggle-all" id="rail-toggle-all-btn" data-rail-toggle-all="1">' + (anyRailCollapsed ? '展开全部' : '收起其它') + '</button>' +
              '<button type="button" class="rail-close" id="rail-close-btn" aria-label="收起目录">✕</button>' +
            '</div>' +
          '</div>' +
          railHtml +
        '</aside>' +

        '<main class="chapter-main">' +
          '<article class="chapter-article">' +
            '<header class="chapter-header">' +
              '<div class="breadcrumb">' +
                '<a href="#/home">首页</a>' +
                '<span class="breadcrumb-sep">/</span>' +
                '<span>' + escapeHtml(ch.partTitle) + '</span>' +
                '<span class="breadcrumb-sep">/</span>' +
                '<span>第 ' + escapeHtml(ch.numStr) + ' 章</span>' +
              '</div>' +
              '<h1 class="chapter-h1">' +
                '<span class="chapter-h1-num">CH ' + escapeHtml(ch.numStr) + '</span>' +
                '<span>' + escapeHtml(ch.cleanName) + '</span>' +
              '</h1>' +
              '<p class="chapter-lead">' + escapeHtml(ch.overview) + '</p>' +
              '<div class="chapter-meta-pills">' + metaChips + '</div>' +
            '</header>' +

            '<section class="doc-section" id="sec-ch-kp">' +
              '<div class="doc-section-head">' +
                '<h2 class="doc-h2">核心知识点</h2>' +
                '<div class="doc-head-right">' +
                  '<span class="doc-count">' + ch.keyPoints.length + ' 项 · 含深度解析</span>' +
                  (hasAnyDeep ? '<button type="button" class="kp-expand-all-btn" id="kp-expand-all-btn" data-kp-expand-all="1">展开全部详解</button>' : '') +
                '</div>' +
              '</div>' +
              '<div class="kp-grid">' + kpHtml + '</div>' +
            '</section>' +

            demoSectionHtml +
            compSectionHtml +
            labSectionHtml +
            quizSectionHtml +
            resourceSectionHtml +
            pagerHtml +
          '</article>' +
        '</main>' +
      '</div>';

    // 挂载点动播放器
    mountChapterStepPlayer(ch);
  }

  function mountChapterStepPlayer(ch) {
    if (state.stepPlayerInstance && typeof state.stepPlayerInstance.destroy === 'function') {
      try { state.stepPlayerInstance.destroy(); } catch (e) {}
      state.stepPlayerInstance = null;
    }
    if (!ch || !ch.demos.length) return;
    var host = document.getElementById('chapter-step-player-host');
    if (!host || !window.StepPlayer || typeof window.StepPlayer.mount !== 'function') return;
    var idx = state.activeDemoIdxByCh[ch.id] || 0;
    if (idx >= ch.demos.length) idx = 0;
    state.stepPlayerInstance = window.StepPlayer.mount(host, ch.demos[idx], {});
  }

  /* -------------------- 视图 3：知识图谱页 (#/graph) -------------------- */

  function renderGraphView(root, model) {
    root.innerHTML =
      '<div class="graph-page view-stage">' +
        '<div class="page-intro-bar">' +
          '<div>' +
            '<span class="section-kicker">Knowledge Graph</span>' +
            '<h1 class="section-heading">全书知识关联图谱</h1>' +
            '<p class="section-sub">支持拖拽平移、滚轮缩放与关键词定位，点击节点查看详情并直达对应章节</p>' +
          '</div>' +
          '<a href="#/chapter/' + escapeHtml(state.currentChapterId || 'ch1') + '" class="btn btn-secondary btn-sm">返回章节阅读</a>' +
        '</div>' +
        '<div id="knowledge-graph-host" class="graph-host"></div>' +
      '</div>';

    var host = document.getElementById('knowledge-graph-host');
    if (host && window.KnowledgeGraph && typeof window.KnowledgeGraph.mount === 'function') {
      state.knowledgeGraphInstance = window.KnowledgeGraph.mount(
        host,
        model.raw,
        window.CROSS_MODULE_LINKS || [],
        {
          onNavigate: function (modId, chapterId) {
            var targetCh = chapterId;
            if (!targetCh && modId && model.modById[modId] && model.modById[modId].chapters && model.modById[modId].chapters[0]) {
              targetCh = model.modById[modId].chapters[0].id;
            }
            window.location.hash = '#/chapter/' + (targetCh || 'ch1');
          }
        }
      );
    }
  }

  /* -------------------- 视图 4：资源与实验中心 (#/resources) -------------------- */

  function renderResourcesView(root, model) {
    var tab = state.resourcesTab || 'slides';
    var bodyHtml = '';

    if (tab === 'slides') {
      var cards = model.allSlides.map(function (sl) {
        return (
          '<article class="asset-card">' +
            (sl.infographic
              ? '<div class="asset-thumb" data-img-src="' + safeUrl(sl.infographic) + '" data-img-title="' + escapeHtml(sl.title) + '"><img src="' + safeUrl(sl.infographic) + '" alt="' + escapeHtml(sl.title) + '" /></div>'
              : '') +
            '<div class="asset-body">' +
              '<span class="asset-part-label">' + escapeHtml(sl.partTitle) + ' · ' + escapeHtml(sl.chapterRange) + '</span>' +
              '<h3 class="asset-title">' + escapeHtml(sl.title) + '</h3>' +
              '<div class="asset-actions">' +
                (sl.pdf ? '<button type="button" class="btn btn-primary btn-sm" data-pdf-src="' + safeUrl(sl.pdf) + '" data-pptx-src="' + safeUrl(sl.pptx || '') + '" data-pdf-title="' + escapeHtml(sl.title) + '">预览课件</button>' : '') +
                (sl.pptx ? '<a class="btn btn-secondary btn-sm" href="' + safeUrl(sl.pptx) + '" download>下载原件</a>' : '') +
                '<a class="btn btn-ghost btn-sm" href="#/chapter/' + escapeHtml(sl.firstChapterId) + '">对应章节 →</a>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');
      bodyHtml = '<div class="assets-grid">' + cards + '</div>';
    } else if (tab === 'labs') {
      var labsHtml = model.allLabs.map(function (lab) {
        var cmdText = formatCommandsText(lab.commands);
        return (
          '<article class="lab-card">' +
            '<div class="lab-head">' +
              '<div>' +
                '<span class="lab-id-badge">' + escapeHtml(lab.labId) + ' · ' + escapeHtml(lab.chapterName) + '</span>' +
                '<h3 class="lab-title">' + escapeHtml(lab.title) + '</h3>' +
                '<p class="lab-goal">' + escapeHtml(lab.goal) + '</p>' +
              '</div>' +
              '<a href="#/chapter/' + escapeHtml(lab.chapterId) + '" class="btn btn-secondary btn-sm">查看对应章节 →</a>' +
            '</div>' +
            '<div class="cmd-box">' +
              '<div class="cmd-bar">' +
                '<span>实验关键命令</span>' +
                '<button type="button" class="cmd-copy-btn" data-copy-text="' + escapeHtml(cmdText) + '">复制命令</button>' +
              '</div>' +
              '<pre class="cmd-code">' + escapeHtml(cmdText) + '</pre>' +
            '</div>' +
          '</article>'
        );
      }).join('');
      bodyHtml = '<div>' + labsHtml + '</div>';
    } else {
      var answered = 0;
      var correct = 0;
      for (var i = 0; i < model.allQuizzes.length; i++) {
        var q = model.allQuizzes[i];
        var ans = state.arenaQuizAnswers[q.key];
        if (typeof ans === 'number') {
          answered++;
          if (ans === q.answerIndex) correct++;
        }
      }
      var qHtml = model.allQuizzes.map(function (q, idx) {
        var copy = {
          key: q.key,
          question: (idx + 1) + '. [' + q.chapterName + '] ' + q.question,
          options: q.options,
          answerIndex: q.answerIndex,
          explanation: q.explanation
        };
        return renderQuizCardHtml(copy, state.arenaQuizAnswers, 'arena');
      }).join('');

      bodyHtml =
        '<div class="quiz-arena-bar">' +
          '<div>已答 <strong>' + answered + ' / ' + model.allQuizzes.length + '</strong> 题 · 正确 <strong>' + correct + '</strong> 题</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="reset-arena-btn">重置全部自测</button>' +
        '</div>' +
        '<div class="quiz-list">' + qHtml + '</div>';
    }

    root.innerHTML =
      '<div class="resources-page view-stage">' +
        '<div class="page-intro-bar">' +
          '<div>' +
            '<span class="section-kicker">Resources &amp; Practice</span>' +
            '<h1 class="section-heading">课件、实验与综合题库</h1>' +
            '<p class="section-sub">一站查阅全书 16:9 教学课件、' + model.allLabs.length + ' 个配套实验命令卡与 ' + model.allQuizzes.length + ' 道分级随堂练习 · <a href="#/assessment" class="assess-mini-link">前往知识检测体系（模考 / 错题本）→</a></p>' +
          '</div>' +
          '<div class="segmented-tabs" role="tablist">' +
            '<button type="button" class="seg-btn' + (tab === 'slides' ? ' is-active' : '') + '" data-res-tab="slides">课件与总览图 (' + model.allSlides.length + ')</button>' +
            '<button type="button" class="seg-btn' + (tab === 'labs' ? ' is-active' : '') + '" data-res-tab="labs">配套实验 (' + model.allLabs.length + ')</button>' +
            '<button type="button" class="seg-btn' + (tab === 'quizzes' ? ' is-active' : '') + '" data-res-tab="quizzes">综合自测 (' + model.allQuizzes.length + ')</button>' +
          '</div>' +
        '</div>' +
        bodyHtml +
      '</div>';
  }

  /* -------------------- 路由分发与导航状态 -------------------- */

  function setDrawerOpen(open) {
    var rail = document.getElementById('book-rail');
    var backdrop = document.getElementById('drawer-backdrop');
    var btn = document.getElementById('mobile-drawer-btn');
    if (!rail) return;
    if (open) {
      rail.classList.add('is-open');
      if (backdrop) backdrop.hidden = false;
      if (btn) btn.setAttribute('aria-expanded', 'true');
    } else {
      rail.classList.remove('is-open');
      if (backdrop) backdrop.hidden = true;
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  }

  function updateHeaderNav(view) {
    var links = document.querySelectorAll('.main-nav .nav-link');
    for (var i = 0; i < links.length; i++) {
      var target = links[i].getAttribute('data-nav');
      links[i].classList.toggle('is-active', target === view);
    }
    var chapterLink = document.getElementById('nav-chapter-link');
    if (chapterLink) {
      chapterLink.setAttribute('href', '#/chapter/' + (state.currentChapterId || 'ch1'));
    }
    var mobileBtn = document.getElementById('mobile-drawer-btn');
    if (mobileBtn) {
      mobileBtn.hidden = (view !== 'chapter') || (window.innerWidth > 1024);
    }
  }

  function parseRoute() {
    var hash = (window.location.hash || '#/home').replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    var head = (parts[0] || 'home').toLowerCase();

    if (head === 'home' || head === 'overview') {
      return { view: 'home' };
    }
    if (head === 'chapter') {
      return { view: 'chapter', chapterId: parts[1] || state.currentChapterId || 'ch1' };
    }
    if (head === 'module') {
      var mid = (parts[1] || 'M1').toUpperCase();
      var mod = state.model && state.model.modById[mid];
      var firstCh = (mod && mod.chapters && mod.chapters[0] && mod.chapters[0].id) || 'ch1';
      return { view: 'chapter', chapterId: firstCh };
    }
    if (head === 'graph') {
      return { view: 'graph' };
    }
    if (head === 'resources') {
      return { view: 'resources' };
    }
    if (head === 'assessment' || head === 'quiz' || head === 'exam') {
      return { view: 'assessment', tab: parts[1] || '', scope: parts[2] || '' };
    }
    if (head === 'labs') {
      state.resourcesTab = 'labs';
      return { view: 'resources' };
    }
    return { view: 'home' };
  }

  function renderCurrentRoute() {
    var root = document.getElementById('app-root');
    if (!root) return;
    cleanupEngines();
    setDrawerOpen(false);

    if (!state.model) {
      root.innerHTML =
        '<div class="noscript-box">' +
          '<h2>课程数据尚未载入</h2>' +
          '<p>未检测到 <code>data/site_data.js</code>，请在项目根目录运行 <code>python tools/build_site.py</code> 后刷新页面。</p>' +
        '</div>';
      return;
    }

    var route = parseRoute();
    state.currentView = route.view;
    updateHeaderNav(route.view);

    if (route.view === 'home') {
      renderHomeView(root, state.model);
    } else if (route.view === 'chapter') {
      renderChapterView(root, state.model, route.chapterId);
    } else if (route.view === 'graph') {
      renderGraphView(root, state.model);
    } else if (route.view === 'resources') {
      renderResourcesView(root, state.model);
    } else if (route.view === 'assessment') {
      if (window.AssessmentSystem) {
        if (route.tab || route.scope) {
          window.AssessmentSystem.openTab(route.tab || 'overview', route.scope || '');
        }
        window.AssessmentSystem.render(root, state.model, { toast: showToast });
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    updateScrollChrome();
  }

  /* -------------------- 全局事件委托 -------------------- */

  function bindEvents() {
    window.addEventListener('hashchange', renderCurrentRoute);
    window.addEventListener('resize', function () {
      updateHeaderNav(state.currentView);
      updateScrollChrome();
    });
    window.addEventListener('scroll', function () {
      if (!state.scrollTicking) {
        state.scrollTicking = true;
        window.requestAnimationFrame(function () {
          state.scrollTicking = false;
          updateScrollChrome();
        });
      }
    }, { passive: true });

    // Ctrl+K / Cmd+K 快捷检索
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCmdPalette();
      } else if (e.key === 'Escape') {
        closeCmdPalette();
        closeModal();
        setDrawerOpen(false);
      }
    });

    var searchBtn = document.getElementById('search-trigger');
    if (searchBtn) searchBtn.addEventListener('click', openCmdPalette);

    var themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      var initDark = document.body.classList.contains('theme-obsidian');
      themeBtn.setAttribute('title', initDark ? '切换为亮色阅读主题' : '切换为黑曜石暗色主题');
      themeBtn.addEventListener('click', function () {
        var isNowDark = document.body.classList.toggle('theme-obsidian');
        try {
          localStorage.setItem('bd_site_theme', isNowDark ? 'dark' : 'light');
        } catch (e) {}
        themeBtn.setAttribute('title', isNowDark ? '切换为亮色阅读主题' : '切换为黑曜石暗色主题');
        showToast(isNowDark ? '已切换至黑曜石科技主题' : '已切换至亮色阅读主题');
      });
    }

    var cmdClose = document.getElementById('cmd-close-btn');
    if (cmdClose) cmdClose.addEventListener('click', closeCmdPalette);

    var cmdOverlay = document.getElementById('cmd-overlay');
    if (cmdOverlay) {
      cmdOverlay.addEventListener('click', function (e) {
        if (e.target === cmdOverlay) closeCmdPalette();
      });
    }

    var cmdInput = document.getElementById('cmd-input');
    if (cmdInput) {
      cmdInput.addEventListener('input', function () {
        renderCmdResults(cmdInput.value);
      });
    }

    var modalClose = document.getElementById('modal-close-btn');
    if (modalClose) modalClose.addEventListener('click', closeModal);

    var modalOverlay = document.getElementById('app-modal');
    if (modalOverlay) {
      modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) closeModal();
      });
    }

    var mobileBtn = document.getElementById('mobile-drawer-btn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', function () {
        var rail = document.getElementById('book-rail');
        setDrawerOpen(!(rail && rail.classList.contains('is-open')));
      });
    }

    var backdrop = document.getElementById('drawer-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function () { setDrawerOpen(false); });
    }

    // 统一点击事件委托
    document.addEventListener('click', function (e) {
      var target = e.target;

      // 移动端收起目录
      if (target.closest('#rail-close-btn')) {
        setDrawerOpen(false);
        return;
      }

      // 左侧目录栏单篇展开/收起
      var railPartBtn = target.closest('[data-rail-toggle-part]');
      if (railPartBtn) {
        var rPid = railPartBtn.getAttribute('data-rail-toggle-part');
        if (!state.railCollapsedParts) state.railCollapsedParts = {};
        var nextCollapsed = !state.railCollapsedParts[rPid];
        state.railCollapsedParts[rPid] = nextCollapsed;
        var partWrap = railPartBtn.closest('.rail-part');
        if (partWrap) partWrap.classList.toggle('is-collapsed', nextCollapsed);
        railPartBtn.setAttribute('aria-expanded', nextCollapsed ? 'false' : 'true');
        var allBtn = document.getElementById('rail-toggle-all-btn');
        if (allBtn && state.model) {
          var stillCollapsed = state.model.parts.some(function (pt) { return !!state.railCollapsedParts[pt.id]; });
          allBtn.textContent = stillCollapsed ? '展开全部' : '收起其它';
        }
        return;
      }

      // 左侧目录栏一键全部展开 / 收起其它篇
      var railAllBtn = target.closest('[data-rail-toggle-all]');
      if (railAllBtn && state.model) {
        if (!state.railCollapsedParts) state.railCollapsedParts = {};
        var curCh = state.model.chapterById[state.currentChapterId];
        var curPartId = curCh ? curCh.partId : 'P1';
        var hasAnyCollapsed = state.model.parts.some(function (pt) { return !!state.railCollapsedParts[pt.id]; });
        var partNodes = document.querySelectorAll('.book-rail .rail-part[data-rail-part-id]');
        for (var pn = 0; pn < partNodes.length; pn++) {
          var pIdAttr = partNodes[pn].getAttribute('data-rail-part-id');
          var shouldCollapse = hasAnyCollapsed ? false : (pIdAttr !== curPartId);
          state.railCollapsedParts[pIdAttr] = shouldCollapse;
          partNodes[pn].classList.toggle('is-collapsed', shouldCollapse);
          var tBtn = partNodes[pn].querySelector('[data-rail-toggle-part]');
          if (tBtn) tBtn.setAttribute('aria-expanded', shouldCollapse ? 'false' : 'true');
        }
        railAllBtn.textContent = hasAnyCollapsed ? '收起其它' : '展开全部';
        return;
      }

      // 首页四篇索引展开/收起
      var homePartToggle = target.closest('[data-home-toggle-part]');
      if (homePartToggle && !target.closest('a')) {
        var hPid = homePartToggle.getAttribute('data-home-toggle-part');
        if (!state.homeCollapsedParts) state.homeCollapsedParts = {};
        var nextHomeCollapsed = !state.homeCollapsedParts[hPid];
        state.homeCollapsedParts[hPid] = nextHomeCollapsed;
        var hGroup = homePartToggle.closest('.portal-part-group');
        if (hGroup) {
          hGroup.classList.toggle('is-collapsed', nextHomeCollapsed);
          var btnInGroup = hGroup.querySelector('.portal-part-toggle');
          if (btnInGroup) {
            btnInGroup.setAttribute('aria-expanded', nextHomeCollapsed ? 'false' : 'true');
            var lbl = btnInGroup.querySelector('.portal-part-toggle-label');
            if (lbl) {
              var chLen = 0;
              if (state.model) {
                for (var mp = 0; mp < state.model.parts.length; mp++) {
                  if (state.model.parts[mp].id === hPid) {
                    chLen = state.model.parts[mp].chapters.length;
                    break;
                  }
                }
              }
              lbl.textContent = nextHomeCollapsed ? ('展开 ' + chLen + ' 章') : '收起章节';
            }
          }
          if (!nextHomeCollapsed) revealImmediately(hGroup);
        }
        return;
      }

      // 命令面板跳转
      var cmdBtn = target.closest('[data-cmd-href]');
      if (cmdBtn) {
        var href = cmdBtn.getAttribute('data-cmd-href');
        closeCmdPalette();
        if (href) window.location.hash = href;
        return;
      }

      // 首页平滑滚动到站内区块（不改 hash）
      var scrollTargetBtn = target.closest('[data-scroll-target]');
      if (scrollTargetBtn) {
        var tid = scrollTargetBtn.getAttribute('data-scroll-target');
        var sec = tid ? document.getElementById(tid) : null;
        if (sec && typeof sec.scrollIntoView === 'function') {
          sec.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        }
        return;
      }

      // 首页 Bento 微缩终端原地切换实验命令
      var bentoLabBtn = target.closest('[data-bento-lab-ch]');
      if (bentoLabBtn && state.model) {
        e.preventDefault();
        e.stopPropagation();
        var chTarget = bentoLabBtn.getAttribute('data-bento-lab-ch');
        var allLabTabs = document.querySelectorAll('[data-bento-lab-ch]');
        for (var lb = 0; lb < allLabTabs.length; lb++) {
          allLabTabs[lb].classList.toggle('is-active', allLabTabs[lb].getAttribute('data-bento-lab-ch') === chTarget);
        }
        var foundLab = null;
        for (var ai = 0; ai < state.model.allLabs.length; ai++) {
          if (state.model.allLabs[ai].chapterId === chTarget) {
            foundLab = state.model.allLabs[ai];
            break;
          }
        }
        var termBody = document.getElementById('bento-term-body');
        if (termBody && foundLab) termBody.innerHTML = renderMiniTerminalLines(foundLab);
        var termMeta = document.getElementById('bento-term-meta');
        if (termMeta && foundLab) termMeta.textContent = foundLab.labId + ' · ' + foundLab.title;
        return;
      }

      // 首页即刻体验台切换演示
      var homeDemoBtn = target.closest('[data-home-demo-idx]');
      if (homeDemoBtn) {
        var hIdx = parseInt(homeDemoBtn.getAttribute('data-home-demo-idx'), 10);
        if (!isNaN(hIdx) && state.model) {
          mountHomeDemoPlayer(state.model, hIdx);
        }
        return;
      }

      // 首页篇章筛选（局部无闪烁切换，保持首屏稳定）
      var partBtn = target.closest('[data-home-part]');
      if (partBtn) {
        var nextPart = partBtn.getAttribute('data-home-part') || 'ALL';
        state.homePartFilter = nextPart;
        var tabBtns = document.querySelectorAll('[data-home-part]');
        for (var tb = 0; tb < tabBtns.length; tb++) {
          tabBtns[tb].classList.toggle('is-active', tabBtns[tb].getAttribute('data-home-part') === nextPart);
        }
        var catalogHost = document.getElementById('home-parts-catalog');
        if (catalogHost) {
          catalogHost.innerHTML = buildHomeCatalogHtml(state.model, nextPart, 'immediate');
          revealImmediately(catalogHost);
        } else {
          renderHomeView(document.getElementById('app-root'), state.model);
        }
        return;
      }

      // 首页跳转到指定资源 Tab
      var jumpRes = target.closest('[data-jump-res-tab]');
      if (jumpRes) {
        state.resourcesTab = jumpRes.getAttribute('data-jump-res-tab') || 'slides';
        return;
      }

      // 资源中心分段 Tab
      var resTabBtn = target.closest('[data-res-tab]');
      if (resTabBtn) {
        state.resourcesTab = resTabBtn.getAttribute('data-res-tab') || 'slides';
        renderResourcesView(document.getElementById('app-root'), state.model);
        return;
      }

      // 章节内切换多个点动演示
      var demoTab = target.closest('[data-demo-idx]');
      if (demoTab) {
        var idx = parseInt(demoTab.getAttribute('data-demo-idx'), 10) || 0;
        state.activeDemoIdxByCh[state.currentChapterId] = idx;
        var allTabs = document.querySelectorAll('.demo-tab-btn');
        for (var t = 0; t < allTabs.length; t++) {
          allTabs[t].classList.toggle('is-active', t === idx);
        }
        mountChapterStepPlayer(state.model.chapterById[state.currentChapterId]);
        return;
      }

      // 复制命令
      var copyBtn = target.closest('[data-copy-text]');
      if (copyBtn) {
        copyCommands(copyBtn.getAttribute('data-copy-text') || '', copyBtn);
        return;
      }

      // 预览 PDF
      var pdfBtn = target.closest('[data-pdf-src]');
      if (pdfBtn) {
        openPdfModal(
          pdfBtn.getAttribute('data-pdf-title'),
          pdfBtn.getAttribute('data-pdf-src'),
          pdfBtn.getAttribute('data-pptx-src')
        );
        return;
      }

      // 放大总览图
      var imgBtn = target.closest('[data-img-src]');
      if (imgBtn) {
        openImageModal(
          imgBtn.getAttribute('data-img-title'),
          imgBtn.getAttribute('data-img-src')
        );
        return;
      }

      // 知识检测系统事件转发
      if (state.currentView === 'assessment' && window.AssessmentSystem && window.AssessmentSystem.handleClick(target)) {
        return;
      }

      // 章节内一键展开/收起全部知识点详解
      var kpAllBtn = target.closest('[data-kp-expand-all]');
      if (kpAllBtn) {
        var detailsList = document.querySelectorAll('#sec-ch-kp details.kp-deep');
        var anyClosed = false;
        for (var dl = 0; dl < detailsList.length; dl++) {
          if (!detailsList[dl].open) { anyClosed = true; break; }
        }
        for (var dl2 = 0; dl2 < detailsList.length; dl2++) {
          detailsList[dl2].open = anyClosed;
        }
        kpAllBtn.textContent = anyClosed ? '收起全部详解' : '展开全部详解';
        return;
      }

      // 章节页顶部标记已学
      var chReadBtn = target.closest('[data-ch-mark-read]');
      if (chReadBtn && window.AssessmentSystem) {
        var cidMark = chReadBtn.getAttribute('data-ch-mark-read');
        var nowMarked = window.AssessmentSystem.toggleChapterRead(cidMark);
        chReadBtn.classList.toggle('is-done', nowMarked);
        chReadBtn.textContent = nowMarked ? '本章已学 ✓' : '标记本章已学';
        showToast(nowMarked ? '已标记本章为已学，进度已同步至「知识检测」' : '已取消本章已学标记');
        return;
      }

      // 自测答题（章节页局部更新，保留滚动位置与演示状态，并同步至知识检测体系）
      var quizOpt = target.closest('[data-quiz-key]');
      if (quizOpt) {
        var scope = quizOpt.getAttribute('data-quiz-scope');
        var qKey = quizOpt.getAttribute('data-quiz-key');
        var optIdx = parseInt(quizOpt.getAttribute('data-opt-idx'), 10);
        var syncQuizObj = null;
        if (state.model && state.model.allQuizzes) {
          for (var sq = 0; sq < state.model.allQuizzes.length; sq++) {
            if (state.model.allQuizzes[sq].key === qKey) {
              syncQuizObj = state.model.allQuizzes[sq];
              break;
            }
          }
        }
        if (syncQuizObj && window.AssessmentSystem && typeof window.AssessmentSystem.recordAnswer === 'function') {
          window.AssessmentSystem.recordAnswer(syncQuizObj, optIdx, scope === 'arena' ? 'arena' : 'chapter');
        }
        if (scope === 'arena') {
          state.arenaQuizAnswers[qKey] = optIdx;
          renderResourcesView(document.getElementById('app-root'), state.model);
        } else {
          state.chapterQuizAnswers[qKey] = optIdx;
          var chObj = state.model && state.model.chapterById[state.currentChapterId];
          var cardEl = quizOpt.closest('.quiz-card');
          var matchedQ = null;
          if (chObj && chObj.quizzes) {
            for (var qi = 0; qi < chObj.quizzes.length; qi++) {
              if (chObj.quizzes[qi].key === qKey) {
                matchedQ = chObj.quizzes[qi];
                break;
              }
            }
          }
          if (cardEl && matchedQ) {
            cardEl.outerHTML = renderQuizCardHtml(matchedQ, state.chapterQuizAnswers, 'chapter');
          } else {
            renderChapterView(document.getElementById('app-root'), state.model, state.currentChapterId);
          }
        }
        return;
      }

      // 重置综合题库
      if (target.closest('#reset-arena-btn')) {
        state.arenaQuizAnswers = {};
        renderResourcesView(document.getElementById('app-root'), state.model);
        showToast('已重置综合自测进度');
      }
    });

    document.addEventListener('change', function (e) {
      if (state.currentView === 'assessment' && window.AssessmentSystem) {
        window.AssessmentSystem.handleChange(e.target);
      }
    });
  }

  /* -------------------- 初始化启动 -------------------- */

  function init() {
    state.model = buildCourseModel(window.COURSE_DATA);
    if (state.model) {
      var footerBook = document.getElementById('footer-book-title');
      if (footerBook) footerBook.textContent = '《' + state.model.bookTitle.replace(/^《|》$/g, '') + '》';
    }
    bindEvents();
    renderCurrentRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
