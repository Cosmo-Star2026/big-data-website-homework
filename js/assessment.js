/* ==========================================================================
   《大数据技术原理与应用》交互式课程站 · 整体知识点检测体系 (js/assessment.js)
   - 纯原生 IIFE 脚本，零外部依赖，兼容 file:// 直开与 GitHub Pages 静态托管
   - 与章节随堂自测 / 资源页综合题库实时互通，统一持久化至 localStorage
   - 暴露全局接口：window.AssessmentSystem
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'bd_assessment_v1';
  var OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  var uiState = {
    tab: 'overview', // 'overview' | 'mock' | 'practice' | 'mistakes' | 'checklist'
    practiceScope: 'ch1', // 'P1'..'P4' | 'ch1'..'ch17' | 'ALL'
    practiceAnswers: {},
    practiceDiff: 'ALL',
    mistakeFilter: 'ALL',
    mistakeShowResolved: false,
    mistakeAnswers: {},
    checklistPart: 'ALL',
    checklistFilter: 'ALL', // 'ALL' | '0' | '1' | '2'
    mockConfig: {
      count: 20,
      difficulty: 'ALL',
      minutes: 0
    },
    mockSession: null, // { questions, answers, submitted, startedAt, endAt, elapsedSec, currentIdx }
    timerHandle: null,
    model: null,
    toastFn: null
  };

  /* -------------------- 存储与工具函数 -------------------- */

  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function defaultStore() {
    return {
      attempts: {},
      mistakes: {},
      mastery: {},
      readChapters: {},
      mockHistory: []
    };
  }

  function loadStore() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      var parsed = JSON.parse(raw);
      return {
        attempts: parsed && parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
        mistakes: parsed && parsed.mistakes && typeof parsed.mistakes === 'object' ? parsed.mistakes : {},
        mastery: parsed && parsed.mastery && typeof parsed.mastery === 'object' ? parsed.mastery : {},
        readChapters: parsed && parsed.readChapters && typeof parsed.readChapters === 'object' ? parsed.readChapters : {},
        mockHistory: Array.isArray(parsed && parsed.mockHistory) ? parsed.mockHistory : []
      };
    } catch (e) {
      return defaultStore();
    }
  }

  function saveStore(store) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {}
  }

  var store = loadStore();

  function toast(msg) {
    if (typeof uiState.toastFn === 'function') uiState.toastFn(msg);
  }

  function clearTimer() {
    if (uiState.timerHandle) {
      global.clearInterval(uiState.timerHandle);
      uiState.timerHandle = null;
    }
  }

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function fmtTime(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' + m : m) + ':' + (r < 10 ? '0' + r : r);
  }

  function fmtDate(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function findQuizByKey(model, qKey) {
    if (!model || !model.allQuizzes) return null;
    for (var i = 0; i < model.allQuizzes.length; i++) {
      if (model.allQuizzes[i].key === qKey) return model.allQuizzes[i];
    }
    return null;
  }

  /* -------------------- 外部同步接口 -------------------- */

  function recordAnswer(quizObj, chosenIdx, source) {
    if (!quizObj || typeof chosenIdx !== 'number') return;
    var isCorrect = chosenIdx === quizObj.answerIndex;
    var now = Date.now();
    store.attempts[quizObj.key] = {
      chosen: chosenIdx,
      correct: isCorrect,
      ts: now,
      chapterId: quizObj.chapterId,
      source: source || 'chapter'
    };
    if (!isCorrect) {
      var prev = store.mistakes[quizObj.key];
      store.mistakes[quizObj.key] = {
        count: (prev && prev.count ? prev.count : 0) + 1,
        lastWrongTs: now,
        resolved: false,
        chapterId: quizObj.chapterId
      };
    } else if (store.mistakes[quizObj.key]) {
      // 重做答对后标记已掌握，但仍保留历史记录可供查看
      store.mistakes[quizObj.key].resolved = true;
    }
    saveStore(store);
  }

  function isChapterRead(chId) {
    return !!store.readChapters[chId];
  }

  function toggleChapterRead(chId) {
    if (store.readChapters[chId]) {
      delete store.readChapters[chId];
    } else {
      store.readChapters[chId] = true;
    }
    saveStore(store);
    return !!store.readChapters[chId];
  }

  function getKpMastery(chId, kpIdx) {
    var v = store.mastery[chId + '::' + kpIdx];
    return typeof v === 'number' ? v : 0;
  }

  function setKpMastery(chId, kpIdx, level) {
    var k = chId + '::' + kpIdx;
    if (level <= 0) delete store.mastery[k];
    else store.mastery[k] = level;
    saveStore(store);
  }

  function getUnresolvedMistakeCount() {
    var cnt = 0;
    for (var k in store.mistakes) {
      if (store.mistakes.hasOwnProperty(k) && store.mistakes[k] && !store.mistakes[k].resolved) {
        cnt++;
      }
    }
    return cnt;
  }

  /* -------------------- 掌握度指标计算 -------------------- */

  function computeAnalytics(model) {
    var chMetrics = {};
    var partMetrics = [];
    var totalKps = 0;
    var masteredKps = 0;
    var fuzzyKps = 0;
    var totalQs = model.allQuizzes.length;
    var answeredQs = 0;
    var correctQs = 0;
    var activeMistakes = 0;
    var weakChapters = [];
    var readCount = 0;

    for (var p = 0; p < model.parts.length; p++) {
      var part = model.parts[p];
      var pm = {
        id: part.id,
        short: part.short,
        title: part.title,
        accent: part.accent,
        chCount: part.chapters.length,
        readCount: 0,
        kpTotal: 0,
        kpMastered: 0,
        kpFuzzy: 0,
        qTotal: 0,
        qAnswered: 0,
        qCorrect: 0,
        mistakes: 0,
        score: 0
      };

      for (var c = 0; c < part.chapters.length; c++) {
        var ch = part.chapters[c];
        var qTotal = ch.quizzes.length;
        var qAns = 0;
        var qCor = 0;
        var mCnt = 0;
        for (var qi = 0; qi < qTotal; qi++) {
          var q = ch.quizzes[qi];
          var att = store.attempts[q.key];
          if (att) {
            qAns++;
            if (att.correct) qCor++;
          }
          var mst = store.mistakes[q.key];
          if (mst && !mst.resolved) mCnt++;
        }

        var kpTotal = ch.keyPoints.length;
        var kpMas = 0;
        var kpFuz = 0;
        for (var ki = 0; ki < kpTotal; ki++) {
          var lv = getKpMastery(ch.id, ki);
          if (lv === 2) kpMas++;
          else if (lv === 1) kpFuz++;
        }

        var isRead = !!store.readChapters[ch.id];
        if (isRead) {
          readCount++;
          pm.readCount++;
        }

        var accPct = qAns > 0 ? Math.round((qCor / qTotal) * 100) : 0; // 覆盖权重
        var answeredAccPct = qAns > 0 ? Math.round((qCor / qAns) * 100) : null;
        var kpPct = kpTotal > 0 ? Math.round(((kpMas + kpFuz * 0.5) / kpTotal) * 100) : 0;

        // 综合掌握度：答题表现 70%（兼顾正确率与完成率） + 知识点自评 30%
        var qSignal = qTotal > 0 ? ((qCor / qTotal) * 100) : kpPct;
        var overall = Math.round(qSignal * 0.7 + kpPct * 0.3);

        var isWeak = (qAns > 0 && answeredAccPct < 70) || mCnt > 0;
        var cm = {
          ch: ch,
          isRead: isRead,
          kpTotal: kpTotal,
          kpMastered: kpMas,
          kpFuzzy: kpFuz,
          kpPct: kpPct,
          qTotal: qTotal,
          qAnswered: qAns,
          qCorrect: qCor,
          answeredAccPct: answeredAccPct,
          coverageAccPct: accPct,
          mistakes: mCnt,
          overall: overall,
          isWeak: isWeak
        };
        chMetrics[ch.id] = cm;
        if (isWeak) weakChapters.push(cm);

        pm.kpTotal += kpTotal;
        pm.kpMastered += kpMas;
        pm.kpFuzzy += kpFuz;
        pm.qTotal += qTotal;
        pm.qAnswered += qAns;
        pm.qCorrect += qCor;
        pm.mistakes += mCnt;

        totalKps += kpTotal;
        masteredKps += kpMas;
        fuzzyKps += kpFuz;
        answeredQs += qAns;
        correctQs += qCor;
        activeMistakes += mCnt;
      }

      var pKpPct = pm.kpTotal > 0 ? ((pm.kpMastered + pm.kpFuzzy * 0.5) / pm.kpTotal) * 100 : 0;
      var pQSignal = pm.qTotal > 0 ? (pm.qCorrect / pm.qTotal) * 100 : pKpPct;
      pm.score = Math.round(pQSignal * 0.7 + pKpPct * 0.3);
      pm.kpPct = Math.round(pKpPct);
      pm.qAccPct = pm.qAnswered > 0 ? Math.round((pm.qCorrect / pm.qAnswered) * 100) : null;
      partMetrics.push(pm);
    }

    weakChapters.sort(function (a, b) {
      if (b.mistakes !== a.mistakes) return b.mistakes - a.mistakes;
      return (a.answeredAccPct === null ? 0 : a.answeredAccPct) - (b.answeredAccPct === null ? 0 : b.answeredAccPct);
    });

    var overallKpPct = totalKps > 0 ? ((masteredKps + fuzzyKps * 0.5) / totalKps) * 100 : 0;
    var overallQSignal = totalQs > 0 ? (correctQs / totalQs) * 100 : 0;
    var overallMastery = Math.round(overallQSignal * 0.7 + overallKpPct * 0.3);

    return {
      chMetrics: chMetrics,
      partMetrics: partMetrics,
      totalKps: totalKps,
      masteredKps: masteredKps,
      fuzzyKps: fuzzyKps,
      overallKpPct: Math.round(overallKpPct),
      totalQs: totalQs,
      answeredQs: answeredQs,
      correctQs: correctQs,
      overallAccPct: answeredQs > 0 ? Math.round((correctQs / answeredQs) * 100) : null,
      activeMistakes: activeMistakes,
      weakChapters: weakChapters,
      readCount: readCount,
      overallMastery: overallMastery
    };
  }

  /* -------------------- 原生 SVG 四篇能力雷达图 -------------------- */

  function buildRadarSvg(partMetrics) {
    var cx = 160;
    var cy = 148;
    var R = 96;
    var angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
    var gridLevels = [0.25, 0.5, 0.75, 1.0];
    var svg = '<svg class="assess-radar-svg" viewBox="0 0 320 296" role="img" aria-label="四篇知识点掌握度雷达图">';

    // 同心菱形网格
    for (var g = 0; g < gridLevels.length; g++) {
      var r = R * gridLevels[g];
      var pts = [];
      for (var a = 0; a < 4; a++) {
        pts.push((cx + r * Math.cos(angles[a])).toFixed(1) + ',' + (cy + r * Math.sin(angles[a])).toFixed(1));
      }
      svg += '<polygon points="' + pts.join(' ') + '" class="radar-grid-ring" />';
      if (g === 1 || g === 3) {
        svg += '<text x="' + (cx + 4) + '" y="' + (cy - r + 11) + '" class="radar-tick">' + Math.round(gridLevels[g] * 100) + '%</text>';
      }
    }

    // 坐标轴
    for (var i = 0; i < 4; i++) {
      var ax = cx + R * Math.cos(angles[i]);
      var ay = cy + R * Math.sin(angles[i]);
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" class="radar-axis" />';
    }

    // 数据多边形（最小保留 6% 视觉半径便于空态识别）
    var dataPts = [];
    var dots = '';
    for (var k = 0; k < 4; k++) {
      var pm = partMetrics[k] || { score: 0, short: '第' + (k + 1) + '篇' };
      var ratio = Math.max(0.06, Math.min(1, (pm.score || 0) / 100));
      var px = cx + R * ratio * Math.cos(angles[k]);
      var py = cy + R * ratio * Math.sin(angles[k]);
      dataPts.push(px.toFixed(1) + ',' + py.toFixed(1));
      dots += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.5" class="radar-dot" />';
    }
    svg += '<polygon points="' + dataPts.join(' ') + '" class="radar-area" />';
    svg += dots;

    // 维度标签
    var labelMeta = [
      { x: cx, y: 24, anchor: 'middle', dy: 16 },
      { x: cx + R + 12, y: cy - 6, anchor: 'start', dy: 16 },
      { x: cx, y: cy + R + 22, anchor: 'middle', dy: 16 },
      { x: cx - R - 12, y: cy - 6, anchor: 'end', dy: 16 }
    ];
    for (var li = 0; li < 4; li++) {
      var lp = labelMeta[li];
      var item = partMetrics[li];
      if (!item) continue;
      svg += '<text x="' + lp.x + '" y="' + lp.y + '" text-anchor="' + lp.anchor + '" class="radar-label">' + esc(item.short) + '</text>';
      svg += '<text x="' + lp.x + '" y="' + (lp.y + lp.dy) + '" text-anchor="' + lp.anchor + '" class="radar-val">' + item.score + '%</text>';
    }

    svg += '</svg>';
    return svg;
  }

  /* -------------------- 导出诊断报告 -------------------- */

  function buildReportMarkdown(model, stats) {
    var lines = [];
    lines.push('# 《大数据技术原理与应用》知识点检测报告');
    lines.push('');
    lines.push('- 生成时间：' + fmtDate(Date.now()));
    lines.push('- 综合掌握度：' + stats.overallMastery + '%');
    lines.push('- 已答题目：' + stats.answeredQs + ' / ' + stats.totalQs + '（正确 ' + stats.correctQs + '，正确率 ' + (stats.overallAccPct === null ? '暂无' : stats.overallAccPct + '%') + '）');
    lines.push('- 知识点自评：已掌握 ' + stats.masteredKps + ' / 模糊 ' + stats.fuzzyKps + ' / 总计 ' + stats.totalKps + '（' + stats.overallKpPct + '%）');
    lines.push('- 待复习错题：' + stats.activeMistakes + ' 题');
    lines.push('- 已学章节：' + stats.readCount + ' / ' + model.chapters.length + ' 章');
    lines.push('');
    lines.push('## 各篇掌握情况');
    for (var p = 0; p < stats.partMetrics.length; p++) {
      var pm = stats.partMetrics[p];
      lines.push('- ' + pm.title + '：掌握度 ' + pm.score + '%｜答题 ' + pm.qAnswered + '/' + pm.qTotal + '（正确 ' + pm.qCorrect + '）｜知识点掌握 ' + pm.kpMastered + '/' + pm.kpTotal + '｜错题 ' + pm.mistakes);
    }
    lines.push('');
    lines.push('## 薄弱章节预警');
    if (stats.weakChapters.length === 0) {
      lines.push('- 暂无明显薄弱章节，继续保持！');
    } else {
      for (var w = 0; w < stats.weakChapters.length; w++) {
        var wc = stats.weakChapters[w];
        lines.push('- ' + wc.ch.rawName + '：正确率 ' + (wc.answeredAccPct === null ? '未测' : wc.answeredAccPct + '%') + '，未解决错题 ' + wc.mistakes + ' 题');
      }
    }
    lines.push('');
    lines.push('## 17 章明细');
    for (var i = 0; i < model.chapters.length; i++) {
      var cm = stats.chMetrics[model.chapters[i].id];
      lines.push('- 第 ' + cm.ch.numStr + ' 章 ' + cm.ch.cleanName + '｜综合 ' + cm.overall + '%｜答题 ' + cm.qAnswered + '/' + cm.qTotal + '｜自评掌握 ' + cm.kpMastered + '/' + cm.kpTotal);
    }
    return lines.join('\n');
  }

  function copyText(text, successMsg) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      global.navigator.clipboard.writeText(text).then(function () {
        toast(successMsg);
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast(successMsg); } catch (e) { toast('复制失败，请手动选择复制'); }
    document.body.removeChild(ta);
  }

  /* -------------------- 通用题卡渲染 -------------------- */

  function diffBadgeHtml(diff) {
    var d = diff || '基础';
    var cls = d === '综合' ? 'is-hard' : (d === '进阶' ? 'is-mid' : 'is-easy');
    return '<span class="q-diff-badge ' + cls + '">' + esc(d) + '</span>';
  }

  function renderQuizCard(q, chosen, mode, idxLabel, extraActionsHtml) {
    var hasAnswered = typeof chosen === 'number';
    var showResult = mode !== 'mock-active' && hasAnswered;
    var optsHtml = '';
    for (var o = 0; o < q.options.length; o++) {
      var cls = 'quiz-opt';
      if (showResult) {
        if (o === q.answerIndex) cls += ' is-correct';
        else if (o === chosen && chosen !== q.answerIndex) cls += ' is-wrong';
      } else if (mode === 'mock-active' && o === chosen) {
        cls += ' is-selected';
      }
      var disabled = (mode !== 'mock-active' && hasAnswered) ? ' disabled' : '';
      optsHtml +=
        '<button type="button" class="' + cls + '" data-assess-opt="1" data-assess-mode="' + esc(mode) + '" data-qkey="' + esc(q.key) + '" data-opt-idx="' + o + '"' + disabled + '>' +
          '<span class="quiz-opt-letter">' + (OPTION_LETTERS[o] || (o + 1)) + '</span>' +
          '<span>' + esc(q.options[o]) + '</span>' +
        '</button>';
    }

    var explainHtml = '';
    if (showResult) {
      var right = chosen === q.answerIndex;
      explainHtml =
        '<div class="quiz-explain' + (right ? ' is-ok' : ' is-err') + '">' +
          '<strong>' + (right ? '回答正确 · ' : '回答有误 · 正确答案：' + (OPTION_LETTERS[q.answerIndex] || (q.answerIndex + 1)) + ' · ') + '</strong>' +
          esc(q.explanation || '请结合对应章节核心要点复习巩固。') +
        '</div>';
    } else if (mode === 'mock-review' && !hasAnswered) {
      explainHtml =
        '<div class="quiz-explain is-err">' +
          '<strong>未作答 · 正确答案：' + (OPTION_LETTERS[q.answerIndex] || (q.answerIndex + 1)) + ' · </strong>' +
          esc(q.explanation || '请结合对应章节核心要点复习巩固。') +
        '</div>';
    }

    return (
      '<article class="quiz-card assess-q-card" data-assess-qcard="' + esc(q.key) + '">' +
        '<div class="assess-q-meta">' +
          '<div class="assess-q-tags">' +
            '<span class="assess-q-ch">' + esc(q.chapterName) + '</span>' +
            diffBadgeHtml(q.difficulty) +
          '</div>' +
          (extraActionsHtml || '') +
        '</div>' +
        '<p class="quiz-q">' + (idxLabel ? '<span class="assess-q-num">' + esc(idxLabel) + '</span> ' : '') + esc(q.question) + '</p>' +
        '<div class="quiz-options">' + optsHtml + '</div>' +
        explainHtml +
      '</article>'
    );
  }

  /* -------------------- 子视图 1：检测看板 -------------------- */

  function renderOverviewTab(model, stats) {
    var kpiHtml =
      '<div class="assess-kpi-grid">' +
        '<div class="assess-kpi">' +
          '<span class="assess-kpi-label">综合掌握度</span>' +
          '<strong class="assess-kpi-val is-brand">' + stats.overallMastery + '%</strong>' +
          '<span class="assess-kpi-sub">题库得分 70% + 自评 30%</span>' +
        '</div>' +
        '<div class="assess-kpi">' +
          '<span class="assess-kpi-label">累计答题 / 正确率</span>' +
          '<strong class="assess-kpi-val">' + stats.answeredQs + '<small>/' + stats.totalQs + '</small></strong>' +
          '<span class="assess-kpi-sub">' + (stats.overallAccPct === null ? '尚未作答，去测一测' : ('已答题正确率 ' + stats.overallAccPct + '%（对 ' + stats.correctQs + '）')) + '</span>' +
        '</div>' +
        '<div class="assess-kpi">' +
          '<span class="assess-kpi-label">知识点自评进度</span>' +
          '<strong class="assess-kpi-val">' + stats.masteredKps + '<small>/' + stats.totalKps + '</small></strong>' +
          '<span class="assess-kpi-sub">模糊待巩固 ' + stats.fuzzyKps + ' · 已学 ' + stats.readCount + '/17 章</span>' +
        '</div>' +
        '<div class="assess-kpi">' +
          '<span class="assess-kpi-label">待复习错题</span>' +
          '<strong class="assess-kpi-val' + (stats.activeMistakes > 0 ? ' is-warn' : ' is-ok') + '">' + stats.activeMistakes + '</strong>' +
          '<span class="assess-kpi-sub">' + (stats.weakChapters.length > 0 ? ('薄弱预警 ' + stats.weakChapters.length + ' 章') : '暂无薄弱章节') + '</span>' +
        '</div>' +
      '</div>';

    var partRows = stats.partMetrics.map(function (pm) {
      return (
        '<div class="assess-part-row">' +
          '<div class="assess-part-top">' +
            '<strong>' + esc(pm.title) + '</strong>' +
            '<span class="assess-part-score">' + pm.score + '%</span>' +
          '</div>' +
          '<div class="assess-bar"><span style="width:' + pm.score + '%;background:' + esc(pm.accent) + '"></span></div>' +
          '<div class="assess-part-meta">' +
            '<span>已答 ' + pm.qAnswered + '/' + pm.qTotal + ' 题' + (pm.qAccPct !== null ? ('（' + pm.qAccPct + '%）') : '') + '</span>' +
            '<span>自评 ' + pm.kpMastered + '/' + pm.kpTotal + '</span>' +
            '<span>错题 ' + pm.mistakes + '</span>' +
            '<button type="button" class="assess-mini-link" data-jump-practice="' + esc(pm.id) + '">专项检测 →</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var weakHtml = '';
    if (stats.weakChapters.length === 0) {
      weakHtml = '<div class="assess-empty-inline">目前没有触发薄弱预警的章节。建议发起一次「综合模考」全面摸底！</div>';
    } else {
      weakHtml = '<div class="assess-weak-list">' + stats.weakChapters.slice(0, 6).map(function (wc) {
        return (
          '<div class="assess-weak-item">' +
            '<div>' +
              '<strong>第 ' + esc(wc.ch.numStr) + ' 章 · ' + esc(wc.ch.cleanName) + '</strong>' +
              '<span>' + (wc.answeredAccPct !== null ? ('正确率 ' + wc.answeredAccPct + '% · ') : '') + '未解决错题 ' + wc.mistakes + ' 题</span>' +
            '</div>' +
            '<div class="assess-weak-actions">' +
              '<a class="btn btn-ghost btn-sm" href="#/chapter/' + esc(wc.ch.id) + '">复习章节</a>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-jump-practice="' + esc(wc.ch.id) + '">重测本章</button>' +
            '</div>' +
          '</div>'
        );
      }).join('') + '</div>';
    }

    var chRows = model.chapters.map(function (ch) {
      var cm = stats.chMetrics[ch.id];
      var statusCls = cm.isWeak ? 'is-weak' : (cm.overall >= 80 ? 'is-strong' : (cm.qAnswered > 0 || cm.kpMastered > 0 ? 'is-progress' : 'is-idle'));
      var statusTxt = cm.isWeak ? '待加强' : (cm.overall >= 80 ? '较扎实' : (cm.qAnswered > 0 || cm.kpMastered > 0 ? '进行中' : '未开始'));
      return (
        '<div class="assess-ch-card ' + statusCls + '">' +
          '<div class="assess-ch-head">' +
            '<span class="assess-ch-num">CH ' + esc(ch.numStr) + '</span>' +
            '<span class="assess-ch-badge ' + statusCls + '">' + statusTxt + '</span>' +
          '</div>' +
          '<a href="#/chapter/' + esc(ch.id) + '" class="assess-ch-title">' + esc(ch.cleanName) + '</a>' +
          '<div class="assess-bar is-thin"><span style="width:' + cm.overall + '%"></span></div>' +
          '<div class="assess-ch-stats">' +
            '<span>题 ' + cm.qAnswered + '/' + cm.qTotal + (cm.answeredAccPct !== null ? (' · ' + cm.answeredAccPct + '%') : '') + '</span>' +
            '<span>点 ' + cm.kpMastered + '/' + cm.kpTotal + '</span>' +
          '</div>' +
          '<div class="assess-ch-actions">' +
            '<a href="#/chapter/' + esc(ch.id) + '">精读</a>' +
            '<button type="button" data-jump-practice="' + esc(ch.id) + '">检测本章</button>' +
            '<button type="button" data-toggle-ch-read="' + esc(ch.id) + '" class="' + (cm.isRead ? 'is-done' : '') + '">' + (cm.isRead ? '已学 ✓' : '标为已学') + '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var historyHtml = '';
    if (store.mockHistory.length > 0) {
      historyHtml =
        '<section class="assess-panel">' +
          '<div class="assess-panel-head"><h3>最近模考记录</h3><span class="doc-count">保留最近 ' + store.mockHistory.length + ' 次</span></div>' +
          '<div class="table-scroll"><table class="clean-table"><thead><tr><th>时间</th><th>题量 / 难度</th><th>得分</th><th>正确率</th><th>用时</th></tr></thead><tbody>' +
          store.mockHistory.map(function (h) {
            return '<tr><td>' + esc(fmtDate(h.ts)) + '</td><td>' + h.count + ' 题 · ' + esc(h.difficulty === 'ALL' ? '全部难度' : h.difficulty) + '</td><td><strong>' + h.correct + ' / ' + h.count + '</strong></td><td>' + h.pct + '%</td><td>' + fmtTime(h.elapsedSec) + '</td></tr>';
          }).join('') +
          '</tbody></table></div>' +
        '</section>';
    }

    return (
      kpiHtml +
      '<div class="assess-two-col">' +
        '<section class="assess-panel assess-radar-panel">' +
          '<div class="assess-panel-head"><h3>四篇能力雷达图</h3><span class="doc-count">实时联动更新</span></div>' +
          '<div class="assess-radar-wrap">' + buildRadarSvg(stats.partMetrics) + '</div>' +
          '<div class="assess-quick-cta">' +
            '<button type="button" class="btn btn-primary btn-sm" data-assess-tab="mock">发起综合模考</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-assess-tab="checklist">知识点自评</button>' +
          '</div>' +
        '</section>' +
        '<section class="assess-panel">' +
          '<div class="assess-panel-head"><h3>分篇掌握度拆解</h3><button type="button" class="btn btn-ghost btn-sm" id="assess-export-btn">导出诊断报告</button></div>' +
          '<div class="assess-part-list">' + partRows + '</div>' +
        '</section>' +
      '</div>' +
      '<section class="assess-panel">' +
        '<div class="assess-panel-head"><h3>薄弱章节诊断与补强</h3>' + (stats.activeMistakes > 0 ? '<button type="button" class="btn btn-secondary btn-sm" data-assess-tab="mistakes">去刷错题本 (' + stats.activeMistakes + ')</button>' : '') + '</div>' +
        weakHtml +
      '</section>' +
      '<section class="assess-panel">' +
        '<div class="assess-panel-head"><h3>17 章掌握度全景热力图</h3><button type="button" class="btn btn-ghost btn-sm" id="assess-reset-all-btn">重置全部记录</button></div>' +
        '<div class="assess-ch-grid">' + chRows + '</div>' +
      '</section>' +
      historyHtml
    );
  }

  /* -------------------- 子视图 2：综合模考 -------------------- */

  function renderMockTab(model) {
    var ms = uiState.mockSession;
    if (!ms) {
      var counts = [10, 20, 30];
      var diffs = [
        { k: 'ALL', label: '全部难度（推荐）' },
        { k: '基础', label: '基础巩固' },
        { k: '进阶', label: '进阶理解' },
        { k: '综合', label: '综合应用' }
      ];
      var times = [
        { v: 0, label: '不限时' },
        { v: 10, label: '10 分钟' },
        { v: 20, label: '20 分钟' },
        { v: 30, label: '30 分钟' }
      ];

      var available = model.allQuizzes.filter(function (q) {
        return uiState.mockConfig.difficulty === 'ALL' || (q.difficulty || '基础') === uiState.mockConfig.difficulty;
      }).length;

      return (
        '<section class="assess-panel assess-mock-setup">' +
          '<div class="assess-panel-head"><h3>全书综合模考组卷</h3><span class="doc-count">当前题库可用 ' + available + ' 题</span></div>' +
          '<p class="assess-setup-desc">随机抽取跨 4 篇 17 章题目模拟考试；交卷后统一判分、生成分篇得分拆解，并将错题自动收入「错题本」。</p>' +
          '<div class="assess-config-grid">' +
            '<div class="assess-config-group">' +
              '<label class="assess-cfg-label">题量选择</label>' +
              '<div class="assess-pill-row">' +
                counts.map(function (n) {
                  return '<button type="button" class="assess-pill' + (uiState.mockConfig.count === n ? ' is-active' : '') + '" data-mock-count="' + n + '">' + n + ' 题</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="assess-config-group">' +
              '<label class="assess-cfg-label">难度筛选</label>' +
              '<div class="assess-pill-row">' +
                diffs.map(function (d) {
                  return '<button type="button" class="assess-pill' + (uiState.mockConfig.difficulty === d.k ? ' is-active' : '') + '" data-mock-diff="' + esc(d.k) + '">' + esc(d.label) + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="assess-config-group">' +
              '<label class="assess-cfg-label">考试时长</label>' +
              '<div class="assess-pill-row">' +
                times.map(function (t) {
                  return '<button type="button" class="assess-pill' + (uiState.mockConfig.minutes === t.v ? ' is-active' : '') + '" data-mock-min="' + t.v + '">' + esc(t.label) + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="assess-mock-start-row">' +
            '<button type="button" class="btn btn-primary" id="start-mock-btn"' + (available === 0 ? ' disabled' : '') + '>开始模考（实际抽取 ' + Math.min(uiState.mockConfig.count, available) + ' 题）</button>' +
          '</div>' +
        '</section>'
      );
    }

    var total = ms.questions.length;
    var ansCount = 0;
    for (var i = 0; i < total; i++) {
      if (typeof ms.answers[ms.questions[i].key] === 'number') ansCount++;
    }

    if (!ms.submitted) {
      var remainSec = ms.endAt ? Math.max(0, Math.ceil((ms.endAt - Date.now()) / 1000)) : null;
      var elapsed = Math.floor((Date.now() - ms.startedAt) / 1000);
      var navDots = ms.questions.map(function (q, idx) {
        var done = typeof ms.answers[q.key] === 'number';
        return '<button type="button" class="mock-dot' + (done ? ' is-answered' : '') + (idx === ms.currentIdx ? ' is-current' : '') + '" data-mock-jump="' + idx + '">' + (idx + 1) + '</button>';
      }).join('');

      var curQ = ms.questions[ms.currentIdx] || ms.questions[0];
      var curCard = renderQuizCard(curQ, ms.answers[curQ.key], 'mock-active', (ms.currentIdx + 1) + ' / ' + total);

      return (
        '<div class="mock-running-bar">' +
          '<div class="mock-bar-left">' +
            '<strong>已作答 ' + ansCount + ' / ' + total + '</strong>' +
            '<span class="mock-timer" id="mock-timer-el">' + (remainSec !== null ? ('剩余 ' + fmtTime(remainSec)) : ('已用时 ' + fmtTime(elapsed))) + '</span>' +
          '</div>' +
          '<div class="mock-bar-right">' +
            '<button type="button" class="btn btn-ghost btn-sm" id="cancel-mock-btn">放弃返回</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="submit-mock-btn">交卷评分</button>' +
          '</div>' +
        '</div>' +
        '<div class="mock-sheet">' + navDots + '</div>' +
        curCard +
        '<div class="mock-pager">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-mock-jump="' + (ms.currentIdx - 1) + '"' + (ms.currentIdx <= 0 ? ' disabled' : '') + '>← 上一题</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-mock-jump="' + (ms.currentIdx + 1) + '"' + (ms.currentIdx >= total - 1 ? ' disabled' : '') + '>下一题 →</button>' +
        '</div>'
      );
    }

    // 已交卷：展示成绩单与逐题解析
    var correct = 0;
    var byPart = {};
    for (var ri = 0; ri < total; ri++) {
      var rq = ms.questions[ri];
      var chosen = ms.answers[rq.key];
      var ok = chosen === rq.answerIndex;
      if (ok) correct++;
      var chObj = model.chapterById[rq.chapterId];
      var pTitle = chObj ? chObj.partTitle : '其他';
      if (!byPart[pTitle]) byPart[pTitle] = { total: 0, ok: 0 };
      byPart[pTitle].total++;
      if (ok) byPart[pTitle].ok++;
    }
    var pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    var grade = pct >= 90 ? '优秀（A）' : (pct >= 80 ? '良好（B）' : (pct >= 60 ? '及格（C）' : '待加强（D）'));
    var partBreak = Object.keys(byPart).map(function (pt) {
      var bp = byPart[pt];
      var bpPct = Math.round((bp.ok / bp.total) * 100);
      return '<div class="mock-break-item"><span>' + esc(pt) + '</span><strong>' + bp.ok + '/' + bp.total + '（' + bpPct + '%）</strong></div>';
    }).join('');

    var reviewCards = ms.questions.map(function (q, idx) {
      return renderQuizCard(q, ms.answers[q.key], 'mock-review', (idx + 1) + '.');
    }).join('');

    return (
      '<section class="assess-panel mock-result-card">' +
        '<div class="mock-result-top">' +
          '<div>' +
            '<span class="assess-kpi-label">本次综合模考成绩</span>' +
            '<div class="mock-score-big">' + pct + '<small>分</small></div>' +
            '<p class="mock-grade-line">等级：<strong>' + grade + '</strong> · 答对 ' + correct + ' / ' + total + ' 题 · 用时 ' + fmtTime(ms.elapsedSec) + '</p>' +
          '</div>' +
          '<div class="mock-result-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="restart-mock-btn">再来一组</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-assess-tab="mistakes">查看错题本</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-assess-tab="overview">返回看板</button>' +
          '</div>' +
        '</div>' +
        '<div class="mock-break-grid">' + partBreak + '</div>' +
      '</section>' +
      '<div class="quiz-list">' + reviewCards + '</div>'
    );
  }

  /* -------------------- 子视图 3：专项检测 -------------------- */

  function getPracticeQuestions(model) {
    var sc = uiState.practiceScope;
    var diff = uiState.practiceDiff;
    return model.allQuizzes.filter(function (q) {
      var matchScope = true;
      if (sc === 'ALL') matchScope = true;
      else if (sc.charAt(0) === 'P') {
        var ch = model.chapterById[q.chapterId];
        matchScope = ch && ch.partId === sc;
      } else {
        matchScope = q.chapterId === sc;
      }
      var matchDiff = diff === 'ALL' || (q.difficulty || '基础') === diff;
      return matchScope && matchDiff;
    });
  }

  function renderPracticeTab(model) {
    var scopeOpts = '<option value="ALL"' + (uiState.practiceScope === 'ALL' ? ' selected' : '') + '>全部 17 章（' + model.allQuizzes.length + ' 题）</option>';
    for (var p = 0; p < model.parts.length; p++) {
      var pt = model.parts[p];
      var pCount = pt.chapters.reduce(function (acc, c) { return acc + c.quizzes.length; }, 0);
      scopeOpts += '<option value="' + esc(pt.id) + '"' + (uiState.practiceScope === pt.id ? ' selected' : '') + '>' + esc(pt.title) + '（' + pCount + ' 题）</option>';
      for (var c = 0; c < pt.chapters.length; c++) {
        var ch = pt.chapters[c];
        scopeOpts += '<option value="' + esc(ch.id) + '"' + (uiState.practiceScope === ch.id ? ' selected' : '') + '>　第 ' + esc(ch.numStr) + ' 章 ' + esc(ch.cleanName) + '（' + ch.quizzes.length + ' 题）</option>';
      }
    }

    var qs = getPracticeQuestions(model);
    var ans = 0;
    var ok = 0;
    for (var i = 0; i < qs.length; i++) {
      var a = uiState.practiceAnswers[qs[i].key];
      if (typeof a === 'number') {
        ans++;
        if (a === qs[i].answerIndex) ok++;
      }
    }

    var cards = qs.length
      ? qs.map(function (q, idx) {
          return renderQuizCard(q, uiState.practiceAnswers[q.key], 'practice', (idx + 1) + '.');
        }).join('')
      : '<div class="assess-empty">当前筛选条件下暂无题目，请切换难度或章节范围。</div>';

    return (
      '<section class="assess-panel assess-toolbar">' +
        '<div class="assess-toolbar-left">' +
          '<select id="practice-scope-select" class="assess-select" aria-label="选择检测范围">' + scopeOpts + '</select>' +
          '<div class="assess-pill-row is-compact">' +
            ['ALL', '基础', '进阶', '综合'].map(function (d) {
              return '<button type="button" class="assess-pill' + (uiState.practiceDiff === d ? ' is-active' : '') + '" data-practice-diff="' + esc(d) + '">' + (d === 'ALL' ? '全部难度' : d) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="assess-toolbar-right">' +
          '<span class="assess-stat-inline">本组已答 <strong>' + ans + '/' + qs.length + '</strong> · 答对 <strong>' + ok + '</strong></span>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="reset-practice-btn">重刷本组</button>' +
        '</div>' +
      '</section>' +
      '<div class="quiz-list">' + cards + '</div>'
    );
  }

  /* -------------------- 子视图 4：错题本 -------------------- */

  function renderMistakesTab(model) {
    var list = [];
    for (var i = 0; i < model.allQuizzes.length; i++) {
      var q = model.allQuizzes[i];
      var m = store.mistakes[q.key];
      if (!m) continue;
      if (!uiState.mistakeShowResolved && m.resolved) continue;
      if (uiState.mistakeFilter !== 'ALL') {
        var ch = model.chapterById[q.chapterId];
        if (uiState.mistakeFilter.charAt(0) === 'P') {
          if (!ch || ch.partId !== uiState.mistakeFilter) continue;
        } else if (q.chapterId !== uiState.mistakeFilter) {
          continue;
        }
      }
      list.push({ q: q, meta: m });
    }
    list.sort(function (a, b) { return (b.meta.lastWrongTs || 0) - (a.meta.lastWrongTs || 0); });

    var filterOpts = '<option value="ALL"' + (uiState.mistakeFilter === 'ALL' ? ' selected' : '') + '>全部篇章与章节</option>';
    for (var p = 0; p < model.parts.length; p++) {
      var pt = model.parts[p];
      filterOpts += '<option value="' + esc(pt.id) + '"' + (uiState.mistakeFilter === pt.id ? ' selected' : '') + '>' + esc(pt.title) + '</option>';
    }

    var cards = list.length
      ? list.map(function (it, idx) {
          var actions =
            '<div class="mistake-card-actions">' +
              '<span class="mistake-count-tag">错 ' + (it.meta.count || 1) + ' 次</span>' +
              '<a href="#/chapter/' + esc(it.q.chapterId) + '" class="assess-mini-link">复习章节</a>' +
              '<button type="button" class="assess-mini-link" data-toggle-mistake-resolved="' + esc(it.q.key) + '">' + (it.meta.resolved ? '标为未掌握' : '移出错题本') + '</button>' +
            '</div>';
          return renderQuizCard(it.q, uiState.mistakeAnswers[it.q.key], 'mistake', (idx + 1) + '.', actions);
        }).join('')
      : '<div class="assess-empty">🎉 当前筛选条件下没有待复习的错题！在任意章节自测、综合模考或专项检测中答错的题目会自动收录到这里。</div>';

    return (
      '<section class="assess-panel assess-toolbar">' +
        '<div class="assess-toolbar-left">' +
          '<select id="mistake-filter-select" class="assess-select" aria-label="按篇章筛选错题">' + filterOpts + '</select>' +
          '<label class="assess-checkbox"><input type="checkbox" id="mistake-show-resolved"' + (uiState.mistakeShowResolved ? ' checked' : '') + ' /> 显示已掌握移出项</label>' +
        '</div>' +
        '<div class="assess-toolbar-right">' +
          '<span class="assess-stat-inline">当前显示 <strong>' + list.length + '</strong> 题</span>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="reset-mistake-redo-btn">清空重练状态</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="clear-mistakes-btn">清空错题本</button>' +
        '</div>' +
      '</section>' +
      '<div class="quiz-list">' + cards + '</div>'
    );
  }

  /* -------------------- 子视图 5：98 条知识点自评打卡 -------------------- */

  function renderChecklistTab(model) {
    var partsHtml = '';
    for (var p = 0; p < model.parts.length; p++) {
      var pt = model.parts[p];
      if (uiState.checklistPart !== 'ALL' && uiState.checklistPart !== pt.id) continue;

      var chBlocks = '';
      for (var c = 0; c < pt.chapters.length; c++) {
        var ch = pt.chapters[c];
        var items = '';
        for (var k = 0; k < ch.keyPoints.length; k++) {
          var kp = ch.keyPoints[k];
          var lv = getKpMastery(ch.id, k);
          if (uiState.checklistFilter !== 'ALL' && String(lv) !== uiState.checklistFilter) continue;
          items +=
            '<div class="chk-row is-lv-' + lv + '">' +
              '<div class="chk-info">' +
                '<a href="#/chapter/' + esc(ch.id) + '" class="chk-title">' + esc(kp.title) + '</a>' +
                '<p class="chk-sum">' + esc(kp.summary) + '</p>' +
              '</div>' +
              '<div class="chk-btns" role="group" aria-label="自评状态">' +
                '<button type="button" class="chk-btn' + (lv === 0 ? ' is-active is-lv0' : '') + '" data-kp-set="' + esc(ch.id) + '::' + k + '::0">未学</button>' +
                '<button type="button" class="chk-btn' + (lv === 1 ? ' is-active is-lv1' : '') + '" data-kp-set="' + esc(ch.id) + '::' + k + '::1">模糊</button>' +
                '<button type="button" class="chk-btn' + (lv === 2 ? ' is-active is-lv2' : '') + '" data-kp-set="' + esc(ch.id) + '::' + k + '::2">已掌握</button>' +
              '</div>' +
            '</div>';
        }
        if (!items) continue;
        chBlocks +=
          '<div class="chk-ch-group">' +
            '<div class="chk-ch-head"><strong>第 ' + esc(ch.numStr) + ' 章 · ' + esc(ch.cleanName) + '</strong><a href="#/chapter/' + esc(ch.id) + '" class="assess-mini-link">去复习详解 →</a></div>' +
            items +
          '</div>';
      }
      if (!chBlocks) continue;
      partsHtml += '<section class="assess-panel"><div class="assess-panel-head"><h3>' + esc(pt.title) + '</h3></div>' + chBlocks + '</section>';
    }

    if (!partsHtml) {
      partsHtml = '<div class="assess-empty">当前筛选条件下没有知识点记录。</div>';
    }

    var partPills = '<button type="button" class="assess-pill' + (uiState.checklistPart === 'ALL' ? ' is-active' : '') + '" data-chk-part="ALL">全部篇章</button>';
    for (var pp = 0; pp < model.parts.length; pp++) {
      var pItem = model.parts[pp];
      partPills += '<button type="button" class="assess-pill' + (uiState.checklistPart === pItem.id ? ' is-active' : '') + '" data-chk-part="' + esc(pItem.id) + '">' + esc(pItem.short) + '</button>';
    }

    return (
      '<section class="assess-panel assess-toolbar">' +
        '<div class="assess-toolbar-left">' +
          '<div class="assess-pill-row is-compact">' + partPills + '</div>' +
        '</div>' +
        '<div class="assess-toolbar-right">' +
          '<div class="assess-pill-row is-compact">' +
            [['ALL', '全部状态'], ['0', '未学'], ['1', '模糊'], ['2', '已掌握']].map(function (st) {
              return '<button type="button" class="assess-pill' + (uiState.checklistFilter === st[0] ? ' is-active' : '') + '" data-chk-filter="' + st[0] + '">' + st[1] + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +
      partsHtml
    );
  }

  /* -------------------- 主渲染与定时器 -------------------- */

  function syncMockTimer() {
    clearTimer();
    var ms = uiState.mockSession;
    if (!ms || ms.submitted || uiState.tab !== 'mock') return;
    uiState.timerHandle = global.setInterval(function () {
      var el = document.getElementById('mock-timer-el');
      if (!el || !uiState.mockSession || uiState.mockSession.submitted) {
        clearTimer();
        return;
      }
      if (uiState.mockSession.endAt) {
        var remain = Math.max(0, Math.ceil((uiState.mockSession.endAt - Date.now()) / 1000));
        el.textContent = '剩余 ' + fmtTime(remain);
        if (remain <= 0) {
          submitMock();
          render(uiState._root, uiState.model, { toast: uiState.toastFn });
          toast('考试时间到，已自动交卷评分');
        }
      } else {
        var elapsed = Math.floor((Date.now() - uiState.mockSession.startedAt) / 1000);
        el.textContent = '已用时 ' + fmtTime(elapsed);
      }
    }, 1000);
  }

  function submitMock() {
    var ms = uiState.mockSession;
    if (!ms || ms.submitted) return;
    ms.submitted = true;
    ms.elapsedSec = Math.max(1, Math.floor((Date.now() - ms.startedAt) / 1000));
    clearTimer();

    var correct = 0;
    for (var i = 0; i < ms.questions.length; i++) {
      var q = ms.questions[i];
      var chosen = ms.answers[q.key];
      if (typeof chosen === 'number') {
        recordAnswer(q, chosen, 'mock');
        if (chosen === q.answerIndex) correct++;
      } else {
        // 未作答也计入错题本以便查漏补缺
        var prev = store.mistakes[q.key];
        store.mistakes[q.key] = {
          count: (prev && prev.count ? prev.count : 0) + 1,
          lastWrongTs: Date.now(),
          resolved: false,
          chapterId: q.chapterId
        };
      }
    }
    store.mockHistory.unshift({
      ts: Date.now(),
      count: ms.questions.length,
      difficulty: uiState.mockConfig.difficulty,
      correct: correct,
      pct: Math.round((correct / Math.max(ms.questions.length, 1)) * 100),
      elapsedSec: ms.elapsedSec
    });
    if (store.mockHistory.length > 10) store.mockHistory.length = 10;
    saveStore(store);
  }

  function render(root, model, options) {
    if (!root || !model) return;
    uiState._root = root;
    uiState.model = model;
    if (options && typeof options.toast === 'function') uiState.toastFn = options.toast;

    var stats = computeAnalytics(model);
    var tab = uiState.tab;
    var bodyHtml = '';
    if (tab === 'overview') bodyHtml = renderOverviewTab(model, stats);
    else if (tab === 'mock') bodyHtml = renderMockTab(model);
    else if (tab === 'practice') bodyHtml = renderPracticeTab(model);
    else if (tab === 'mistakes') bodyHtml = renderMistakesTab(model);
    else if (tab === 'checklist') bodyHtml = renderChecklistTab(model);

    root.innerHTML =
      '<div class="assess-page view-stage">' +
        '<div class="page-intro-bar">' +
          '<div>' +
            '<span class="section-kicker">Knowledge Assessment</span>' +
            '<h1 class="section-heading">整体知识点检测体系</h1>' +
            '<p class="section-sub">覆盖 4 篇 17 章 · ' + stats.totalKps + ' 条核心知识点 · ' + stats.totalQs + ' 道分级题库，数据本地实时保存并与章节随堂自测互通</p>' +
          '</div>' +
          '<div class="segmented-tabs assess-tabs" role="tablist">' +
            '<button type="button" class="seg-btn' + (tab === 'overview' ? ' is-active' : '') + '" data-assess-tab="overview">检测看板</button>' +
            '<button type="button" class="seg-btn' + (tab === 'mock' ? ' is-active' : '') + '" data-assess-tab="mock">综合模考</button>' +
            '<button type="button" class="seg-btn' + (tab === 'practice' ? ' is-active' : '') + '" data-assess-tab="practice">专项检测</button>' +
            '<button type="button" class="seg-btn' + (tab === 'mistakes' ? ' is-active' : '') + '" data-assess-tab="mistakes">错题本 (' + stats.activeMistakes + ')</button>' +
            '<button type="button" class="seg-btn' + (tab === 'checklist' ? ' is-active' : '') + '" data-assess-tab="checklist">知识点自评</button>' +
          '</div>' +
        '</div>' +
        bodyHtml +
      '</div>';

    syncMockTimer();
  }

  function openTab(tabName, scope) {
    if (tabName) uiState.tab = tabName;
    if (scope) uiState.practiceScope = scope;
  }

  function handleClick(target) {
    if (!uiState.model || !uiState._root) return false;

    var tabBtn = target.closest('[data-assess-tab]');
    if (tabBtn) {
      uiState.tab = tabBtn.getAttribute('data-assess-tab') || 'overview';
      render(uiState._root, uiState.model);
      return true;
    }

    var jumpPrac = target.closest('[data-jump-practice]');
    if (jumpPrac) {
      uiState.practiceScope = jumpPrac.getAttribute('data-jump-practice') || 'ch1';
      uiState.tab = 'practice';
      render(uiState._root, uiState.model);
      global.scrollTo({ top: 0, behavior: 'auto' });
      return true;
    }

    var readBtn = target.closest('[data-toggle-ch-read]');
    if (readBtn) {
      var chId = readBtn.getAttribute('data-toggle-ch-read');
      var nowRead = toggleChapterRead(chId);
      if (uiState._root && uiState._root.querySelector('.assess-page')) {
        render(uiState._root, uiState.model);
      }
      toast(nowRead ? '已标记本章为已学' : '已取消已学标记');
      return true;
    }

    if (target.closest('#assess-export-btn')) {
      var md = buildReportMarkdown(uiState.model, computeAnalytics(uiState.model));
      copyText(md, '已复制 Markdown 知识点诊断报告');
      return true;
    }

    if (target.closest('#assess-reset-all-btn')) {
      if (global.confirm('确定清空所有检测记录、错题本、模考历史和知识点自评进度吗？')) {
        store = defaultStore();
        saveStore(store);
        uiState.practiceAnswers = {};
        uiState.mistakeAnswers = {};
        uiState.mockSession = null;
        clearTimer();
        render(uiState._root, uiState.model);
        toast('已重置全部检测记录');
      }
      return true;
    }

    // 模考配置与流程
    var mc = target.closest('[data-mock-count]');
    if (mc) { uiState.mockConfig.count = parseInt(mc.getAttribute('data-mock-count'), 10) || 20; render(uiState._root, uiState.model); return true; }
    var mdBtn = target.closest('[data-mock-diff]');
    if (mdBtn) { uiState.mockConfig.difficulty = mdBtn.getAttribute('data-mock-diff') || 'ALL'; render(uiState._root, uiState.model); return true; }
    var mmBtn = target.closest('[data-mock-min]');
    if (mmBtn) { uiState.mockConfig.minutes = parseInt(mmBtn.getAttribute('data-mock-min'), 10) || 0; render(uiState._root, uiState.model); return true; }

    if (target.closest('#start-mock-btn') || target.closest('#restart-mock-btn')) {
      var pool = uiState.model.allQuizzes.filter(function (q) {
        return uiState.mockConfig.difficulty === 'ALL' || (q.difficulty || '基础') === uiState.mockConfig.difficulty;
      });
      var picked = shuffle(pool).slice(0, uiState.mockConfig.count);
      if (!picked.length) return true;
      var now = Date.now();
      uiState.mockSession = {
        questions: picked,
        answers: {},
        submitted: false,
        startedAt: now,
        endAt: uiState.mockConfig.minutes > 0 ? (now + uiState.mockConfig.minutes * 60 * 1000) : 0,
        elapsedSec: 0,
        currentIdx: 0
      };
      uiState.tab = 'mock';
      render(uiState._root, uiState.model);
      return true;
    }

    var jumpDot = target.closest('[data-mock-jump]');
    if (jumpDot && uiState.mockSession && !uiState.mockSession.submitted) {
      var ni = parseInt(jumpDot.getAttribute('data-mock-jump'), 10);
      if (!isNaN(ni) && ni >= 0 && ni < uiState.mockSession.questions.length) {
        uiState.mockSession.currentIdx = ni;
        render(uiState._root, uiState.model);
      }
      return true;
    }

    if (target.closest('#cancel-mock-btn')) {
      clearTimer();
      uiState.mockSession = null;
      render(uiState._root, uiState.model);
      return true;
    }

    if (target.closest('#submit-mock-btn')) {
      submitMock();
      render(uiState._root, uiState.model);
      global.scrollTo({ top: 0, behavior: 'auto' });
      toast('已交卷并更新掌握度看板');
      return true;
    }

    // 专项检测
    var pDiff = target.closest('[data-practice-diff]');
    if (pDiff) { uiState.practiceDiff = pDiff.getAttribute('data-practice-diff') || 'ALL'; render(uiState._root, uiState.model); return true; }
    if (target.closest('#reset-practice-btn')) {
      var pqs = getPracticeQuestions(uiState.model);
      for (var pi = 0; pi < pqs.length; pi++) delete uiState.practiceAnswers[pqs[pi].key];
      render(uiState._root, uiState.model);
      toast('已重置本组专项练习');
      return true;
    }

    // 错题本
    var togRes = target.closest('[data-toggle-mistake-resolved]');
    if (togRes) {
      var mk = togRes.getAttribute('data-toggle-mistake-resolved');
      if (store.mistakes[mk]) {
        store.mistakes[mk].resolved = !store.mistakes[mk].resolved;
        saveStore(store);
        render(uiState._root, uiState.model);
        toast(store.mistakes[mk].resolved ? '已移出错题本' : '已重新加入待复习');
      }
      return true;
    }
    if (target.closest('#reset-mistake-redo-btn')) {
      uiState.mistakeAnswers = {};
      render(uiState._root, uiState.model);
      toast('已清空重练选项');
      return true;
    }
    if (target.closest('#clear-mistakes-btn')) {
      if (global.confirm('确定清空全部错题记录吗？')) {
        store.mistakes = {};
        saveStore(store);
        uiState.mistakeAnswers = {};
        render(uiState._root, uiState.model);
        toast('错题本已清空');
      }
      return true;
    }

    // 知识点自评
    var chkPart = target.closest('[data-chk-part]');
    if (chkPart) { uiState.checklistPart = chkPart.getAttribute('data-chk-part') || 'ALL'; render(uiState._root, uiState.model); return true; }
    var chkFilter = target.closest('[data-chk-filter]');
    if (chkFilter) { uiState.checklistFilter = chkFilter.getAttribute('data-chk-filter') || 'ALL'; render(uiState._root, uiState.model); return true; }
    var kpBtn = target.closest('[data-kp-set]');
    if (kpBtn) {
      var parts = kpBtn.getAttribute('data-kp-set').split('::');
      if (parts.length === 3) {
        setKpMastery(parts[0], parseInt(parts[1], 10), parseInt(parts[2], 10));
        render(uiState._root, uiState.model);
      }
      return true;
    }

    // 答题点击
    var optBtn = target.closest('[data-assess-opt]');
    if (optBtn) {
      var mode = optBtn.getAttribute('data-assess-mode');
      var qKey = optBtn.getAttribute('data-qkey');
      var optIdx = parseInt(optBtn.getAttribute('data-opt-idx'), 10);
      var qObj = findQuizByKey(uiState.model, qKey);
      if (!qObj || isNaN(optIdx)) return true;

      if (mode === 'mock-active' && uiState.mockSession && !uiState.mockSession.submitted) {
        uiState.mockSession.answers[qKey] = optIdx;
        render(uiState._root, uiState.model);
      } else if (mode === 'practice') {
        uiState.practiceAnswers[qKey] = optIdx;
        recordAnswer(qObj, optIdx, 'practice');
        render(uiState._root, uiState.model);
      } else if (mode === 'mistake') {
        uiState.mistakeAnswers[qKey] = optIdx;
        recordAnswer(qObj, optIdx, 'mistake');
        var actions = '';
        var m = store.mistakes[qKey];
        if (m) {
          actions =
            '<div class="mistake-card-actions">' +
              '<span class="mistake-count-tag">错 ' + (m.count || 1) + ' 次</span>' +
              '<a href="#/chapter/' + esc(qObj.chapterId) + '" class="assess-mini-link">复习章节</a>' +
              '<button type="button" class="assess-mini-link" data-toggle-mistake-resolved="' + esc(qKey) + '">' + (m.resolved ? '标为未掌握' : '移出错题本') + '</button>' +
            '</div>';
        }
        var card = optBtn.closest('.quiz-card');
        if (card) {
          card.outerHTML = renderQuizCard(qObj, optIdx, 'mistake', '', actions);
        } else {
          render(uiState._root, uiState.model);
        }
        if (optIdx === qObj.answerIndex) toast('答对了！已自动标记该错题为已掌握');
      }
      return true;
    }

    return false;
  }

  function handleChange(target) {
    if (!uiState.model || !uiState._root) return false;
    if (target.id === 'practice-scope-select') {
      uiState.practiceScope = target.value;
      render(uiState._root, uiState.model);
      return true;
    }
    if (target.id === 'mistake-filter-select') {
      uiState.mistakeFilter = target.value;
      render(uiState._root, uiState.model);
      return true;
    }
    if (target.id === 'mistake-show-resolved') {
      uiState.mistakeShowResolved = !!target.checked;
      render(uiState._root, uiState.model);
      return true;
    }
    return false;
  }

  global.AssessmentSystem = {
    render: render,
    cleanup: clearTimer,
    openTab: openTab,
    handleClick: handleClick,
    handleChange: handleChange,
    recordAnswer: recordAnswer,
    isChapterRead: isChapterRead,
    toggleChapterRead: toggleChapterRead,
    getUnresolvedMistakeCount: getUnresolvedMistakeCount,
    computeAnalytics: computeAnalytics
  };
})(window);
