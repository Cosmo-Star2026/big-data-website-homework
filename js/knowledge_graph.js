/**
 * 《大数据技术原理与应用》全书交互式知识图谱引擎 (KnowledgeGraph)
 * 纯原生 SVG + Scoped CSS，支持拖拽平移、滚轮缩放、模块筛选、关键词检索、跨模块技术关联与节点详情检视
 * 100% 离线支持 file:// 直开，无任何外部依赖
 *
 * 暴露全局接口：
 *   window.KnowledgeGraph.mount(containerEl, courseData, crossLinks, options = {}) -> { destroy() }
 */
(function (global) {
  'use strict';

  var STYLE_ID = 'knowledge-graph-styles';
  var instanceSeq = 0;

  var MODULE_THEMES = {
    M1: { accent: '#2563eb', soft: '#eff6ff', border: '#93c5fd', dark: '#1e3a8a', badgeBg: '#dbeafe' },
    M2: { accent: '#0891b2', soft: '#ecfeff', border: '#67e8f9', dark: '#164e63', badgeBg: '#cffafe' },
    M3: { accent: '#4f46e5', soft: '#eef2ff', border: '#a5b4fc', dark: '#312e81', badgeBg: '#e0e7ff' },
    M4: { accent: '#0d9488', soft: '#f0fdfa', border: '#5eead4', dark: '#134e4a', badgeBg: '#ccfbf1' },
    M5: { accent: '#7c3aed', soft: '#f5f3ff', border: '#c4b5fd', dark: '#4c1d95', badgeBg: '#ede9fe' }
  };

  var FALLBACK_PALETTE = [
    MODULE_THEMES.M1,
    MODULE_THEMES.M2,
    MODULE_THEMES.M3,
    MODULE_THEMES.M4,
    MODULE_THEMES.M5
  ];

  function getModuleTheme(modId, index) {
    if (modId && MODULE_THEMES[modId]) return MODULE_THEMES[modId];
    return FALLBACK_PALETTE[(index || 0) % FALLBACK_PALETTE.length];
  }

  function injectStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.kg-root {',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;',
      '  background: #ffffff;',
      '  border: 1px solid #e2e8f0;',
      '  border-radius: 18px;',
      '  box-shadow: 0 6px 24px -4px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04);',
      '  color: #0f172a;',
      '  overflow: hidden;',
      '  box-sizing: border-box;',
      '}',
      '.kg-root *, .kg-root *::before, .kg-root *::after {',
      '  box-sizing: border-box;',
      '}',
      '.kg-toolbar {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 10px;',
      '  padding: 14px 18px;',
      '  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);',
      '  border-bottom: 1px solid #e2e8f0;',
      '}',
      '.kg-toolbar-row {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 12px;',
      '  flex-wrap: wrap;',
      '}',
      '.kg-filter-pills {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 7px;',
      '  flex-wrap: wrap;',
      '}',
      '.kg-pill {',
      '  appearance: none;',
      '  border: 1px solid #cbd5e1;',
      '  background: #ffffff;',
      '  color: #334155;',
      '  font-size: 12.5px;',
      '  font-weight: 600;',
      '  padding: 5px 12px;',
      '  border-radius: 999px;',
      '  cursor: pointer;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  transition: all 0.18s ease;',
      '  font-family: inherit;',
      '}',
      '.kg-pill:hover {',
      '  background: #f8fafc;',
      '  border-color: #94a3b8;',
      '}',
      '.kg-pill.is-active {',
      '  background: #0f172a;',
      '  border-color: #0f172a;',
      '  color: #ffffff;',
      '  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.18);',
      '}',
      '.kg-pill-dot {',
      '  width: 8px;',
      '  height: 8px;',
      '  border-radius: 50%;',
      '  display: inline-block;',
      '  flex-shrink: 0;',
      '}',
      '.kg-controls-right {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 12px;',
      '  flex-wrap: wrap;',
      '}',
      '.kg-switch {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 7px;',
      '  font-size: 12.5px;',
      '  font-weight: 600;',
      '  color: #334155;',
      '  cursor: pointer;',
      '  user-select: none;',
      '  background: #ffffff;',
      '  border: 1px solid #e2e8f0;',
      '  padding: 4px 10px;',
      '  border-radius: 999px;',
      '}',
      '.kg-switch input {',
      '  accent-color: #2563eb;',
      '  width: 14px;',
      '  height: 14px;',
      '  margin: 0;',
      '  cursor: pointer;',
      '}',
      '.kg-search-wrap {',
      '  position: relative;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  min-width: 220px;',
      '  flex: 1 1 220px;',
      '  max-width: 320px;',
      '}',
      '.kg-search-icon {',
      '  position: absolute;',
      '  left: 10px;',
      '  font-size: 13px;',
      '  color: #64748b;',
      '  pointer-events: none;',
      '}',
      '.kg-search-input {',
      '  width: 100%;',
      '  border: 1px solid #cbd5e1;',
      '  background: #ffffff;',
      '  color: #0f172a;',
      '  font-size: 12.5px;',
      '  padding: 6px 56px 6px 30px;',
      '  border-radius: 9px;',
      '  outline: none;',
      '  transition: border-color 0.16s ease, box-shadow 0.16s ease;',
      '  font-family: inherit;',
      '}',
      '.kg-search-input:focus {',
      '  border-color: #2563eb;',
      '  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);',
      '}',
      '.kg-search-meta {',
      '  position: absolute;',
      '  right: 7px;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '}',
      '.kg-search-count {',
      '  font-size: 11px;',
      '  font-weight: 700;',
      '  color: #1d4ed8;',
      '  background: #dbeafe;',
      '  padding: 1px 6px;',
      '  border-radius: 999px;',
      '  display: none;',
      '}',
      '.kg-search-count.is-visible {',
      '  display: inline-block;',
      '}',
      '.kg-search-clear {',
      '  appearance: none;',
      '  border: none;',
      '  background: #f1f5f9;',
      '  color: #64748b;',
      '  width: 18px;',
      '  height: 18px;',
      '  border-radius: 50%;',
      '  font-size: 12px;',
      '  line-height: 1;',
      '  cursor: pointer;',
      '  display: none;',
      '  align-items: center;',
      '  justify-content: center;',
      '}',
      '.kg-search-clear.is-visible {',
      '  display: inline-flex;',
      '}',
      '.kg-zoom-group {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '  background: #ffffff;',
      '  border: 1px solid #cbd5e1;',
      '  border-radius: 9px;',
      '  padding: 2px;',
      '}',
      '.kg-zoom-btn {',
      '  appearance: none;',
      '  border: none;',
      '  background: transparent;',
      '  color: #334155;',
      '  font-size: 12.5px;',
      '  font-weight: 700;',
      '  padding: 4px 9px;',
      '  border-radius: 6px;',
      '  cursor: pointer;',
      '  font-family: inherit;',
      '  transition: background 0.15s ease, color 0.15s ease;',
      '}',
      '.kg-zoom-btn:hover {',
      '  background: #f1f5f9;',
      '  color: #0f172a;',
      '}',
      '.kg-zoom-readout {',
      '  font-size: 11.5px;',
      '  font-weight: 700;',
      '  color: #475569;',
      '  min-width: 44px;',
      '  text-align: center;',
      '}',
      '.kg-workspace {',
      '  display: grid;',
      '  grid-template-columns: minmax(0, 1fr) 340px;',
      '  min-height: 580px;',
      '}',
      '@media (max-width: 1024px) {',
      '  .kg-workspace {',
      '    grid-template-columns: 1fr;',
      '  }',
      '}',
      '.kg-stage {',
      '  position: relative;',
      '  background-color: #f8fafc;',
      '  background-image: radial-gradient(#cbd5e1 1.1px, transparent 1.1px);',
      '  background-size: 22px 22px;',
      '  overflow: hidden;',
      '  min-height: 520px;',
      '  cursor: grab;',
      '}',
      '.kg-stage.is-panning {',
      '  cursor: grabbing;',
      '}',
      '.kg-svg {',
      '  display: block;',
      '  width: 100%;',
      '  height: 100%;',
      '  min-height: 540px;',
      '  user-select: none;',
      '}',
      '.kg-stage-hint {',
      '  position: absolute;',
      '  left: 14px;',
      '  bottom: 12px;',
      '  background: rgba(255, 255, 255, 0.92);',
      '  backdrop-filter: blur(6px);',
      '  border: 1px solid #e2e8f0;',
      '  border-radius: 999px;',
      '  padding: 5px 12px;',
      '  font-size: 11.5px;',
      '  color: #64748b;',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 10px;',
      '  pointer-events: none;',
      '  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);',
      '}',
      '.kg-tree-edge {',
      '  fill: none;',
      '  stroke: #cbd5e1;',
      '  stroke-width: 1.7;',
      '  transition: opacity 0.22s ease, stroke 0.22s ease;',
      '}',
      '.kg-tree-edge.is-kp-branch {',
      '  stroke-width: 1.3;',
      '  stroke-dasharray: 3 2;',
      '}',
      '.kg-tree-edge.is-dimmed {',
      '  opacity: 0.16;',
      '}',
      '.kg-cross-group {',
      '  cursor: pointer;',
      '  transition: opacity 0.22s ease;',
      '}',
      '.kg-cross-group.is-hidden {',
      '  display: none;',
      '}',
      '.kg-cross-group.is-dimmed {',
      '  opacity: 0.12;',
      '}',
      '.kg-cross-hit {',
      '  fill: none;',
      '  stroke: transparent;',
      '  stroke-width: 14;',
      '}',
      '.kg-cross-path {',
      '  fill: none;',
      '  stroke: #64748b;',
      '  stroke-width: 1.75;',
      '  stroke-dasharray: 6 4;',
      '  opacity: 0.58;',
      '  transition: stroke 0.2s ease, stroke-width 0.2s ease, opacity 0.2s ease;',
      '}',
      '.kg-cross-group:hover .kg-cross-path,',
      '.kg-cross-group.is-highlighted .kg-cross-path {',
      '  stroke: #2563eb;',
      '  stroke-width: 2.6;',
      '  opacity: 1;',
      '  animation: kg-flow 0.9s linear infinite;',
      '}',
      '.kg-cross-label {',
      '  opacity: 0;',
      '  pointer-events: none;',
      '  transition: opacity 0.18s ease;',
      '}',
      '.kg-cross-group:hover .kg-cross-label,',
      '.kg-cross-group.is-highlighted .kg-cross-label,',
      '.kg-cross-label.is-always-on {',
      '  opacity: 1;',
      '}',
      '.kg-node {',
      '  cursor: pointer;',
      '  transition: opacity 0.22s ease;',
      '}',
      '.kg-node.is-dimmed {',
      '  opacity: 0.2;',
      '}',
      '.kg-node-card {',
      '  transition: stroke-width 0.18s ease, filter 0.18s ease;',
      '}',
      '.kg-node:hover .kg-node-card {',
      '  filter: drop-shadow(0 4px 10px rgba(37, 99, 235, 0.14));',
      '}',
      '.kg-node.is-selected .kg-node-card {',
      '  stroke-width: 2.8 !important;',
      '  filter: drop-shadow(0 6px 14px rgba(37, 99, 235, 0.22));',
      '}',
      '.kg-search-ring {',
      '  fill: none;',
      '  stroke: #f59e0b;',
      '  stroke-width: 2.6;',
      '  stroke-dasharray: 5 3;',
      '  display: none;',
      '  pointer-events: none;',
      '}',
      '.kg-node.is-search-match .kg-search-ring {',
      '  display: block;',
      '}',
      '.kg-inspector {',
      '  border-left: 1px solid #e2e8f0;',
      '  background: #ffffff;',
      '  padding: 18px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 14px;',
      '  max-height: 680px;',
      '  overflow-y: auto;',
      '}',
      '@media (max-width: 1024px) {',
      '  .kg-inspector {',
      '    border-left: none;',
      '    border-top: 1px solid #e2e8f0;',
      '    max-height: none;',
      '  }',
      '}',
      '.kg-insp-badges {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 7px;',
      '  flex-wrap: wrap;',
      '}',
      '.kg-badge {',
      '  font-size: 11.5px;',
      '  font-weight: 700;',
      '  padding: 3px 9px;',
      '  border-radius: 999px;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '}',
      '.kg-insp-title {',
      '  margin: 0;',
      '  font-size: 17px;',
      '  font-weight: 800;',
      '  color: #0f172a;',
      '  line-height: 1.35;',
      '}',
      '.kg-insp-desc {',
      '  margin: 0;',
      '  font-size: 13px;',
      '  color: #475569;',
      '  line-height: 1.65;',
      '  background: #f8fafc;',
      '  border: 1px solid #e2e8f0;',
      '  border-radius: 10px;',
      '  padding: 10px 12px;',
      '}',
      '.kg-insp-section {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 8px;',
      '}',
      '.kg-insp-sec-title {',
      '  margin: 0;',
      '  font-size: 12px;',
      '  font-weight: 700;',
      '  color: #64748b;',
      '  text-transform: uppercase;',
      '  letter-spacing: 0.04em;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '}',
      '.kg-kp-list {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 7px;',
      '  margin: 0;',
      '  padding: 0;',
      '  list-style: none;',
      '}',
      '.kg-kp-card {',
      '  border: 1px solid #e2e8f0;',
      '  background: #ffffff;',
      '  border-radius: 10px;',
      '  padding: 9px 11px;',
      '  cursor: pointer;',
      '  transition: all 0.16s ease;',
      '}',
      '.kg-kp-card:hover {',
      '  border-color: #93c5fd;',
      '  background: #f8fbff;',
      '}',
      '.kg-kp-card.is-active {',
      '  border-color: #2563eb;',
      '  background: #eff6ff;',
      '}',
      '.kg-kp-card-title {',
      '  font-size: 13px;',
      '  font-weight: 700;',
      '  color: #1e293b;',
      '  margin-bottom: 3px;',
      '}',
      '.kg-kp-card-sum {',
      '  font-size: 12px;',
      '  color: #64748b;',
      '  line-height: 1.5;',
      '}',
      '.kg-rel-list {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 6px;',
      '}',
      '.kg-rel-chip {',
      '  appearance: none;',
      '  width: 100%;',
      '  text-align: left;',
      '  border: 1px solid #e2e8f0;',
      '  background: #f8fafc;',
      '  border-radius: 9px;',
      '  padding: 7px 10px;',
      '  font-size: 12px;',
      '  color: #334155;',
      '  cursor: pointer;',
      '  transition: all 0.15s ease;',
      '  font-family: inherit;',
      '  line-height: 1.45;',
      '}',
      '.kg-rel-chip:hover {',
      '  border-color: #60a5fa;',
      '  background: #eff6ff;',
      '  color: #1e3a8a;',
      '}',
      '.kg-rel-dir {',
      '  display: inline-block;',
      '  font-size: 11px;',
      '  font-weight: 700;',
      '  padding: 1px 6px;',
      '  border-radius: 4px;',
      '  margin-right: 6px;',
      '}',
      '.kg-rel-dir.is-up {',
      '  background: #e0f2fe;',
      '  color: #0369a1;',
      '}',
      '.kg-rel-dir.is-down {',
      '  background: #dbeafe;',
      '  color: #1d4ed8;',
      '}',
      '.kg-nav-btn {',
      '  margin-top: auto;',
      '  appearance: none;',
      '  width: 100%;',
      '  border: none;',
      '  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);',
      '  color: #ffffff;',
      '  font-size: 13.5px;',
      '  font-weight: 700;',
      '  padding: 11px 16px;',
      '  border-radius: 11px;',
      '  cursor: pointer;',
      '  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);',
      '  transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;',
      '  font-family: inherit;',
      '}',
      '.kg-nav-btn:hover {',
      '  filter: brightness(1.05);',
      '  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.32);',
      '}',
      '.kg-nav-btn:active {',
      '  transform: translateY(1px);',
      '}',
      '.kg-empty-note {',
      '  font-size: 12px;',
      '  color: #94a3b8;',
      '  padding: 6px 2px;',
      '}',
      '@keyframes kg-flow {',
      '  from { stroke-dashoffset: 20; }',
      '  to { stroke-dashoffset: 0; }',
      '}'
    ].join('\n');

    (document.head || document.documentElement).appendChild(style);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function truncateText(str, maxChars) {
    var s = String(str == null ? '' : str);
    if (s.length <= maxChars) return s;
    return s.slice(0, maxChars - 1) + '…';
  }

  function measureTextWidth(text, fontSize) {
    var s = String(text == null ? '' : text);
    var w = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      w += c > 255 ? fontSize * 1.02 : fontSize * 0.58;
    }
    return w;
  }

  function createSvgEl(tag, attrs) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) && attrs[k] != null) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    return el;
  }

  /**
   * 挂载交互式全书知识图谱
   * @param {HTMLElement|string} containerEl 容器元素或选择器
   * @param {Object} courseData window.COURSE_DATA
   * @param {Array} crossLinks window.CROSS_MODULE_LINKS
   * @param {Object} [options] { onNavigate(moduleId, chapterId), initialModuleFilter }
   * @returns {{ destroy: Function }}
   */
  function mount(containerEl, courseData, crossLinks, options) {
    injectStyles();

    var container = typeof containerEl === 'string'
      ? document.querySelector(containerEl)
      : containerEl;

    if (!container) {
      throw new Error('[KnowledgeGraph] containerEl 未找到，无法挂载知识图谱。');
    }

    if (typeof container.__kgCleanup === 'function') {
      try {
        container.__kgCleanup();
      } catch (e) { /* ignore */ }
    }

    var opts = options || {};
    var data = courseData || global.COURSE_DATA || { modules: [] };
    var modules = Array.isArray(data.modules) ? data.modules : [];
    var rawCrossLinks = Array.isArray(crossLinks)
      ? crossLinks
      : (Array.isArray(global.CROSS_MODULE_LINKS) ? global.CROSS_MODULE_LINKS : []);

    var uid = 'kg-' + (++instanceSeq);
    var VIEW_W = 1200;
    var VIEW_H = 680;

    // 建立章节与模块索引
    var moduleMap = {};
    var chapterMap = {};
    var keyPointMap = {};

    modules.forEach(function (mod, mIdx) {
      if (!mod || !mod.id) return;
      var theme = getModuleTheme(mod.id, mIdx);
      var modEntry = {
        id: String(mod.id),
        index: mIdx,
        title: String(mod.title || mod.id),
        summary: String(mod.summary || ''),
        partTitle: String(mod.partTitle || ''),
        theme: theme,
        chapters: []
      };
      moduleMap[modEntry.id] = modEntry;

      var chList = Array.isArray(mod.chapters) ? mod.chapters : [];
      chList.forEach(function (ch, cIdx) {
        if (!ch || !ch.id) return;
        var chId = String(ch.id);
        var kpList = (Array.isArray(ch.keyPoints) ? ch.keyPoints : []).map(function (kp, kIdx) {
          var kpId = chId + '__kp' + kIdx;
          var kpObj = {
            id: kpId,
            index: kIdx,
            chapterId: chId,
            moduleId: modEntry.id,
            title: String(kp && kp.title != null ? kp.title : ('知识点 ' + (kIdx + 1))),
            summary: String(kp && kp.summary != null ? kp.summary : '')
          };
          keyPointMap[kpId] = kpObj;
          return kpObj;
        });

        var chEntry = {
          id: chId,
          index: cIdx,
          moduleId: modEntry.id,
          colIndex: mIdx,
          name: String(ch.name || chId),
          overview: String(ch.overview || ''),
          keyPoints: kpList,
          theme: theme
        };
        chapterMap[chId] = chEntry;
        modEntry.chapters.push(chEntry);
      });
    });

    var validCrossLinks = [];
    rawCrossLinks.forEach(function (lnk, idx) {
      if (!lnk || !lnk.from || !lnk.to) return;
      var fromId = String(lnk.from);
      var toId = String(lnk.to);
      if (!chapterMap[fromId] || !chapterMap[toId]) return;
      validCrossLinks.push({
        id: String(lnk.id || ('xl_' + idx)),
        from: fromId,
        to: toId,
        label: String(lnk.label || '技术演进/协同关联')
      });
    });

    // 组件交互状态
    var firstMod = modules[0] ? String(modules[0].id) : null;
    var firstCh = (firstMod && moduleMap[firstMod] && moduleMap[firstMod].chapters[0])
      ? moduleMap[firstMod].chapters[0].id
      : null;

    var state = {
      moduleFilter: opts.initialModuleFilter && moduleMap[opts.initialModuleFilter] ? opts.initialModuleFilter : 'ALL',
      showCrossLinks: true,
      expandAllKeyPoints: false,
      searchQuery: '',
      selectedType: firstCh ? 'chapter' : (firstMod ? 'module' : 'root'),
      selectedId: firstCh || firstMod || 'root',
      hoveredCrossId: null,
      panX: 0,
      panY: 0,
      scale: 1
    };

    var destroyed = false;

    // 构建界面骨架
    var root = document.createElement('div');
    root.className = 'kg-root';

    var filterPillsHtml = [
      '<button type="button" class="kg-pill is-active" data-filter="ALL">全书总览</button>'
    ];
    modules.forEach(function (mod, idx) {
      if (!mod || !mod.id) return;
      var mEntry = moduleMap[mod.id];
      var shortName = truncateText(mEntry.title.replace(/^模块[一二三四五1-5]\s*[：:·-]?\s*/, ''), 8);
      filterPillsHtml.push(
        '<button type="button" class="kg-pill" data-filter="' + escapeHtml(mEntry.id) + '">' +
        '<span class="kg-pill-dot" style="background:' + mEntry.theme.accent + ';"></span>' +
        escapeHtml(mEntry.id + ' ' + shortName) +
        '</button>'
      );
    });

    root.innerHTML = [
      '<div class="kg-toolbar">',
      '  <div class="kg-toolbar-row">',
      '    <div class="kg-filter-pills" data-role="filter-pills">' + filterPillsHtml.join('') + '</div>',
      '    <div class="kg-controls-right">',
      '      <label class="kg-switch">',
      '        <input type="checkbox" data-role="toggle-cross" checked />',
      '        <span>显示跨模块技术关联</span>',
      '      </label>',
      '      <label class="kg-switch">',
      '        <input type="checkbox" data-role="toggle-kp" />',
      '        <span>展开核心知识点</span>',
      '      </label>',
      '    </div>',
      '  </div>',
      '  <div class="kg-toolbar-row">',
      '    <div class="kg-search-wrap">',
      '      <span class="kg-search-icon" aria-hidden="true">🔍</span>',
      '      <input type="text" class="kg-search-input" data-role="search-input" placeholder="检索章节、核心知识点或技术栈关键词..." />',
      '      <div class="kg-search-meta">',
      '        <span class="kg-search-count" data-role="search-count">0</span>',
      '        <button type="button" class="kg-search-clear" data-role="search-clear" title="清空检索">×</button>',
      '      </div>',
      '    </div>',
      '    <div class="kg-zoom-group">',
      '      <button type="button" class="kg-zoom-btn" data-action="zoom-out" title="缩小图谱">－</button>',
      '      <span class="kg-zoom-readout" data-role="zoom-readout">100%</span>',
      '      <button type="button" class="kg-zoom-btn" data-action="zoom-in" title="放大图谱">＋</button>',
      '      <button type="button" class="kg-zoom-btn" data-action="zoom-reset" title="自适应复位视图">自适应复位</button>',
      '    </div>',
      '  </div>',
      '</div>',
      '<div class="kg-workspace">',
      '  <div class="kg-stage" data-role="stage">',
      '    <div class="kg-stage-hint">',
      '      <span>🖱️ 拖拽平移 · 滚轮缩放</span>',
      '      <span>· 单击检视详情 / 双击直达章节</span>',
      '    </div>',
      '  </div>',
      '  <aside class="kg-inspector" data-role="inspector" aria-label="知识节点详情面板"></aside>',
      '</div>'
    ].join('');

    var stageEl = root.querySelector('[data-role="stage"]');
    var inspectorEl = root.querySelector('[data-role="inspector"]');
    var filterBtns = Array.prototype.slice.call(root.querySelectorAll('[data-filter]'));
    var toggleCrossEl = root.querySelector('[data-role="toggle-cross"]');
    var toggleKpEl = root.querySelector('[data-role="toggle-kp"]');
    var searchInputEl = root.querySelector('[data-role="search-input"]');
    var searchCountEl = root.querySelector('[data-role="search-count"]');
    var searchClearEl = root.querySelector('[data-role="search-clear"]');
    var zoomReadoutEl = root.querySelector('[data-role="zoom-readout"]');
    var zoomInBtn = root.querySelector('[data-action="zoom-in"]');
    var zoomOutBtn = root.querySelector('[data-action="zoom-out"]');
    var zoomResetBtn = root.querySelector('[data-action="zoom-reset"]');

    // 创建 SVG 与平移缩放视口层
    var svg = createSvgEl('svg', {
      class: 'kg-svg',
      viewBox: '0 0 ' + VIEW_W + ' ' + VIEW_H,
      role: 'img',
      'aria-label': '《大数据技术原理与应用》全书交互式知识图谱'
    });

    var defs = createSvgEl('defs');
    var arrowDefaultId = uid + '-xl-arrow';
    var arrowActiveId = uid + '-xl-arrow-active';

    function makeMarker(id, color) {
      var m = createSvgEl('marker', {
        id: id,
        viewBox: '0 0 10 10',
        refX: '8.5',
        refY: '5',
        markerWidth: '6',
        markerHeight: '6',
        orient: 'auto'
      });
      m.appendChild(createSvgEl('path', {
        d: 'M 0.5 1.5 L 9 5 L 0.5 8.5 z',
        fill: color
      }));
      return m;
    }
    defs.appendChild(makeMarker(arrowDefaultId, '#64748b'));
    defs.appendChild(makeMarker(arrowActiveId, '#2563eb'));
    svg.appendChild(defs);

    var viewportG = createSvgEl('g', { class: 'kg-viewport' });
    var treeEdgesG = createSvgEl('g', { class: 'kg-layer-tree-edges' });
    var crossLinksG = createSvgEl('g', { class: 'kg-layer-cross-links' });
    var nodesG = createSvgEl('g', { class: 'kg-layer-nodes' });
    var crossLabelsG = createSvgEl('g', { class: 'kg-layer-cross-labels' });

    viewportG.appendChild(treeEdgesG);
    viewportG.appendChild(crossLinksG);
    viewportG.appendChild(nodesG);
    viewportG.appendChild(crossLabelsG);
    svg.appendChild(viewportG);
    stageEl.insertBefore(svg, stageEl.firstChild);

    function applyTransform() {
      viewportG.setAttribute(
        'transform',
        'translate(' + state.panX.toFixed(1) + ',' + state.panY.toFixed(1) + ') scale(' + state.scale.toFixed(3) + ')'
      );
      zoomReadoutEl.textContent = Math.round(state.scale * 100) + '%';
    }

    function triggerNavigate(moduleId, chapterId) {
      if (typeof opts.onNavigate === 'function' && moduleId) {
        opts.onNavigate(moduleId, chapterId || null);
      }
    }

    // 计算当前搜索命中集合
    function computeSearchMatches() {
      var q = state.searchQuery.trim().toLowerCase();
      var matchedModules = {};
      var matchedChapters = {};
      var matchedKeyPoints = {};
      var totalHits = 0;

      if (!q) {
        return {
          hasQuery: false,
          totalHits: 0,
          modules: matchedModules,
          chapters: matchedChapters,
          keyPoints: matchedKeyPoints
        };
      }

      modules.forEach(function (m) {
        var mod = moduleMap[m.id];
        if (!mod) return;
        var modHit = mod.id.toLowerCase().indexOf(q) !== -1 ||
          mod.title.toLowerCase().indexOf(q) !== -1 ||
          mod.summary.toLowerCase().indexOf(q) !== -1;
        if (modHit) {
          matchedModules[mod.id] = true;
        }

        mod.chapters.forEach(function (ch) {
          var chHit = ch.id.toLowerCase().indexOf(q) !== -1 ||
            ch.name.toLowerCase().indexOf(q) !== -1 ||
            ch.overview.toLowerCase().indexOf(q) !== -1;

          var kpAnyHit = false;
          ch.keyPoints.forEach(function (kp) {
            var kpHit = kp.title.toLowerCase().indexOf(q) !== -1 ||
              kp.summary.toLowerCase().indexOf(q) !== -1;
            if (kpHit) {
              matchedKeyPoints[kp.id] = true;
              kpAnyHit = true;
              totalHits++;
            }
          });

          if (chHit || kpAnyHit) {
            matchedChapters[ch.id] = true;
            matchedModules[mod.id] = true;
            if (chHit) totalHits++;
          }
        });
      });

      return {
        hasQuery: true,
        totalHits: totalHits,
        modules: matchedModules,
        chapters: matchedChapters,
        keyPoints: matchedKeyPoints
      };
    }

    // 计算当前选中的关联章节 ID
    function getSelectedChapterId() {
      if (state.selectedType === 'chapter') return state.selectedId;
      if (state.selectedType === 'keypoint' && keyPointMap[state.selectedId]) {
        return keyPointMap[state.selectedId].chapterId;
      }
      return null;
    }

    function getSelectedModuleId() {
      if (state.selectedType === 'module') return state.selectedId;
      var chId = getSelectedChapterId();
      if (chId && chapterMap[chId]) return chapterMap[chId].moduleId;
      return firstMod;
    }

    // 核心架构图布局与 SVG 重绘（支持折叠/单章自动展开/全书展开核心知识点，保证零重叠）
    var lastContentBounds = { minX: 0, minY: 0, maxX: VIEW_W, maxY: VIEW_H };

    function renderGraph(autoFitAfterLayout) {
      if (destroyed) return;

      treeEdgesG.innerHTML = '';
      crossLinksG.innerHTML = '';
      nodesG.innerHTML = '';
      crossLabelsG.innerHTML = '';

      var searchInfo = computeSearchMatches();
      if (searchInfo.hasQuery) {
        searchCountEl.textContent = searchInfo.totalHits + ' 项匹配';
        searchCountEl.classList.add('is-visible');
        searchClearEl.classList.add('is-visible');
      } else {
        searchCountEl.classList.remove('is-visible');
        searchClearEl.classList.remove('is-visible');
      }

      var activeChId = getSelectedChapterId();
      var modCount = Math.max(1, modules.length);
      var colStep = modCount > 1 ? 950 / (modCount - 1) : 0;
      var startColX = modCount > 1 ? 125 : VIEW_W / 2;

      // 判定哪些章节需要展开核心知识点叶子节点
      var expandedChapters = {};
      Object.keys(chapterMap).forEach(function (chId) {
        var ch = chapterMap[chId];
        var hasMatchedKp = ch.keyPoints.some(function (kp) {
          return !!searchInfo.keyPoints[kp.id];
        });
        if (state.expandAllKeyPoints || chId === activeChId || hasMatchedKp) {
          expandedChapters[chId] = true;
        }
      });

      // 模块过滤时，找出与该模块存在跨模块关联的伙伴章节，保留其半高亮可见性
      var filterPartnerChapters = {};
      if (state.moduleFilter !== 'ALL') {
        validCrossLinks.forEach(function (lnk) {
          var mFrom = chapterMap[lnk.from].moduleId;
          var mTo = chapterMap[lnk.to].moduleId;
          if (mFrom === state.moduleFilter) filterPartnerChapters[lnk.to] = true;
          if (mTo === state.moduleFilter) filterPartnerChapters[lnk.from] = true;
        });
      }

      // 1. 顶层全书根节点
      var rootPos = { x: VIEW_W / 2, y: 38, w: 320, h: 42 };
      var maxLayoutY = 620;

      // 2. 计算 5 大模块与 17 章 + 展开知识点的精确不重叠坐标
      var modLayout = {};
      var chLayout = {};
      var kpLayout = {};

      modules.forEach(function (m, mIdx) {
        var mod = moduleMap[m.id];
        if (!mod) return;
        var cx = startColX + mIdx * colStep;
        var my = 118;
        modLayout[mod.id] = { x: cx, y: my, w: 192, h: 52, mod: mod };

        var cursorY = 212;
        mod.chapters.forEach(function (ch) {
          var chW = 186;
          var chH = 52;
          var chPos = { x: cx, y: cursorY, w: chW, h: chH, ch: ch };
          chLayout[ch.id] = chPos;

          if (expandedChapters[ch.id] && ch.keyPoints.length > 0) {
            var kpStartY = cursorY + chH / 2 + 22;
            ch.keyPoints.forEach(function (kp, kIdx) {
              var kpY = kpStartY + kIdx * 30;
              kpLayout[kp.id] = {
                x: cx + 8,
                y: kpY,
                w: 174,
                h: 24,
                kp: kp,
                parentChPos: chPos
              };
              if (kpY + 30 > maxLayoutY) maxLayoutY = kpY + 30;
            });
            cursorY = kpStartY + ch.keyPoints.length * 30 + 30;
          } else {
            if (cursorY + 45 > maxLayoutY) maxLayoutY = cursorY + 45;
            cursorY += 92;
          }
        });
      });

      lastContentBounds = {
        minX: 16,
        minY: 10,
        maxX: VIEW_W - 16,
        maxY: Math.max(VIEW_H - 20, maxLayoutY)
      };

      // 3. 绘制树状层级骨架连线 (Root -> Modules -> Chapters -> KeyPoints)
      Object.keys(modLayout).forEach(function (modId) {
        var ml = modLayout[modId];
        var modDimmed = (state.moduleFilter !== 'ALL' && state.moduleFilter !== modId) ||
          (searchInfo.hasQuery && !searchInfo.modules[modId]);

        var trunkD = 'M ' + rootPos.x + ' ' + (rootPos.y + rootPos.h / 2) +
          ' C ' + rootPos.x + ' ' + ((rootPos.y + ml.y) / 2) + ', ' +
          ml.x + ' ' + ((rootPos.y + ml.y) / 2) + ', ' +
          ml.x + ' ' + (ml.y - ml.h / 2);

        var trunkPath = createSvgEl('path', {
          class: 'kg-tree-edge' + (modDimmed ? ' is-dimmed' : ''),
          d: trunkD,
          stroke: ml.mod.theme.border
        });
        treeEdgesG.appendChild(trunkPath);

        // 模块垂直主干到各章节
        var chs = ml.mod.chapters;
        if (chs.length > 0) {
          var spineX = ml.x - ml.w / 2 + 12;
          var lastChPos = chLayout[chs[chs.length - 1].id];
          var spineD = 'M ' + spineX + ' ' + (ml.y + ml.h / 2) +
            ' L ' + spineX + ' ' + lastChPos.y;
          treeEdgesG.appendChild(createSvgEl('path', {
            class: 'kg-tree-edge' + (modDimmed ? ' is-dimmed' : ''),
            d: spineD,
            stroke: ml.mod.theme.border
          }));

          chs.forEach(function (ch) {
            var cl = chLayout[ch.id];
            var tickD = 'M ' + spineX + ' ' + cl.y + ' L ' + (cl.x - cl.w / 2) + ' ' + cl.y;
            treeEdgesG.appendChild(createSvgEl('path', {
              class: 'kg-tree-edge' + (modDimmed ? ' is-dimmed' : ''),
              d: tickD,
              stroke: ml.mod.theme.border
            }));

            // 若章节展开了核心知识点，绘制知识点分支线
            if (expandedChapters[ch.id] && ch.keyPoints.length > 0) {
              var kpSpineX = cl.x - cl.w / 2 + 14;
              var lastKp = kpLayout[ch.keyPoints[ch.keyPoints.length - 1].id];
              if (lastKp) {
                var kpSpineD = 'M ' + kpSpineX + ' ' + (cl.y + cl.h / 2) +
                  ' L ' + kpSpineX + ' ' + lastKp.y;
                treeEdgesG.appendChild(createSvgEl('path', {
                  class: 'kg-tree-edge is-kp-branch' + (modDimmed ? ' is-dimmed' : ''),
                  d: kpSpineD,
                  stroke: ml.mod.theme.accent
                }));
                ch.keyPoints.forEach(function (kp) {
                  var kl = kpLayout[kp.id];
                  if (!kl) return;
                  treeEdgesG.appendChild(createSvgEl('path', {
                    class: 'kg-tree-edge is-kp-branch' + (modDimmed ? ' is-dimmed' : ''),
                    d: 'M ' + kpSpineX + ' ' + kl.y + ' L ' + (kl.x - kl.w / 2) + ' ' + kl.y,
                    stroke: ml.mod.theme.accent
                  }));
                });
              }
            }
          });
        }
      });

      // 4. 绘制跨模块技术关联弧线 (Cross-Module Links)
      validCrossLinks.forEach(function (lnk, idx) {
        var fromPos = chLayout[lnk.from];
        var toPos = chLayout[lnk.to];
        if (!fromPos || !toPos) return;

        var isHighlighted = state.hoveredCrossId === lnk.id ||
          (activeChId && (lnk.from === activeChId || lnk.to === activeChId)) ||
          (state.selectedType === 'module' &&
            (fromPos.ch.moduleId === state.selectedId || toPos.ch.moduleId === state.selectedId));

        var isRelatedToFilter = state.moduleFilter === 'ALL' ||
          fromPos.ch.moduleId === state.moduleFilter ||
          toPos.ch.moduleId === state.moduleFilter;

        var colDiff = toPos.ch.colIndex - fromPos.ch.colIndex;
        var sx, sy, ex, ey, c1x, c1y, c2x, c2y;

        if (colDiff === 0) {
          // 同模块内章节关联：从右侧优雅拱出
          sx = fromPos.x + fromPos.w / 2;
          sy = fromPos.y;
          ex = toPos.x + toPos.w / 2;
          ey = toPos.y;
          var sideBow = 36 + (idx % 2) * 14;
          c1x = sx + sideBow;
          c1y = sy;
          c2x = ex + sideBow;
          c2y = ey;
        } else if (Math.abs(colDiff) === 1) {
          // 相邻模块关联：左右端口平滑 S 曲线
          var dir = colDiff > 0 ? 1 : -1;
          sx = fromPos.x + dir * (fromPos.w / 2);
          sy = fromPos.y + ((idx % 3) - 1) * 6;
          ex = toPos.x - dir * (toPos.w / 2) - dir * 4;
          ey = toPos.y + ((idx % 3) - 1) * 6;
          var midSpan = (ex - sx) * 0.48;
          c1x = sx + midSpan;
          c1y = sy;
          c2x = ex - midSpan;
          c2y = ey;
        } else {
          // 跨多列长程技术演进关联：带垂直拱度的平滑三次贝塞尔弧线，避开中间列卡片中心
          var ldir = colDiff > 0 ? 1 : -1;
          sx = fromPos.x + ldir * (fromPos.w / 2);
          sy = fromPos.y;
          ex = toPos.x - ldir * (toPos.w / 2) - ldir * 4;
          ey = toPos.y;
          var bowDir = (idx % 2 === 0) ? -1 : 1;
          var bowMag = 44 + Math.abs(colDiff) * 14;
          c1x = sx + (ex - sx) * 0.3;
          c1y = Math.min(sy, ey) + (bowDir < 0 ? -bowMag : bowMag + 28);
          c2x = sx + (ex - sx) * 0.7;
          c2y = c1y;
        }

        var pathD = 'M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
          ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' +
          c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' +
          ex.toFixed(1) + ' ' + ey.toFixed(1);

        // 三次贝塞尔曲线 t=0.5 中点公式: 0.125*P0 + 0.375*C1 + 0.375*C2 + 0.125*P3
        var midX = 0.125 * sx + 0.375 * c1x + 0.375 * c2x + 0.125 * ex;
        var midY = 0.125 * sy + 0.375 * c1y + 0.375 * c2y + 0.125 * ey;

        var g = createSvgEl('g', {
          class: 'kg-cross-group' +
            (!state.showCrossLinks ? ' is-hidden' : '') +
            (isHighlighted ? ' is-highlighted' : '') +
            (!isRelatedToFilter ? ' is-dimmed' : ''),
          'data-cross-id': lnk.id
        });

        var hitPath = createSvgEl('path', {
          class: 'kg-cross-hit',
          d: pathD
        });
        var visPath = createSvgEl('path', {
          class: 'kg-cross-path',
          d: pathD,
          'marker-end': 'url(#' + (isHighlighted ? arrowActiveId : arrowDefaultId) + ')'
        });

        g.appendChild(hitPath);
        g.appendChild(visPath);

        // 跨模块关系标签胶囊
        var labelW = Math.max(58, Math.ceil(measureTextWidth(lnk.label, 11) + 16));
        var labelH = 20;
        var labelG = createSvgEl('g', {
          class: 'kg-cross-label' + (isHighlighted && state.showCrossLinks ? ' is-always-on' : '')
        });
        labelG.appendChild(createSvgEl('rect', {
          x: (midX - labelW / 2).toFixed(1),
          y: (midY - labelH / 2).toFixed(1),
          width: labelW,
          height: labelH,
          rx: 10,
          ry: 10,
          fill: isHighlighted ? '#eff6ff' : '#ffffff',
          stroke: isHighlighted ? '#2563eb' : '#94a3b8',
          'stroke-width': isHighlighted ? '1.4' : '1'
        }));
        var labelTxt = createSvgEl('text', {
          x: midX.toFixed(1),
          y: midY.toFixed(1),
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          'font-size': '11',
          'font-weight': '700',
          fill: isHighlighted ? '#1d4ed8' : '#334155'
        });
        labelTxt.textContent = lnk.label;
        labelG.appendChild(labelTxt);

        g.addEventListener('mouseenter', function () {
          visPath.setAttribute('marker-end', 'url(#' + arrowActiveId + ')');
          labelG.classList.add('is-always-on');
        });
        g.addEventListener('mouseleave', function () {
          if (!isHighlighted) {
            visPath.setAttribute('marker-end', 'url(#' + arrowDefaultId + ')');
            labelG.classList.remove('is-always-on');
          }
        });
        g.addEventListener('click', function (ev) {
          ev.stopPropagation();
          state.selectedType = 'chapter';
          state.selectedId = lnk.to;
          renderAll(false);
        });

        crossLinksG.appendChild(g);
        if (state.showCrossLinks) {
          crossLabelsG.appendChild(labelG);
        }
      });

      // 5. 绘制顶层全书根节点
      var rootG = createSvgEl('g', {
        class: 'kg-node' + (state.selectedType === 'root' ? ' is-selected' : '')
      });
      rootG.appendChild(createSvgEl('rect', {
        class: 'kg-node-card',
        x: rootPos.x - rootPos.w / 2,
        y: rootPos.y - rootPos.h / 2,
        width: rootPos.w,
        height: rootPos.h,
        rx: 21,
        ry: 21,
        fill: '#0f172a',
        stroke: '#334155',
        'stroke-width': '1.8'
      }));
      var rootTxt = createSvgEl('text', {
        x: rootPos.x,
        y: rootPos.y,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        fill: '#ffffff',
        'font-size': '13',
        'font-weight': '700'
      });
      rootTxt.textContent = '《大数据技术原理与应用》知识体系 (4篇 · 5模块 · 17章)';
      rootG.appendChild(rootTxt);
      rootG.addEventListener('click', function (ev) {
        ev.stopPropagation();
        state.selectedType = 'root';
        state.selectedId = 'root';
        renderAll(false);
      });
      nodesG.appendChild(rootG);

      // 6. 绘制 5 大模块节点卡片
      Object.keys(modLayout).forEach(function (modId) {
        var ml = modLayout[modId];
        var mod = ml.mod;
        var isSelected = state.selectedType === 'module' && state.selectedId === modId;
        var isSearchMatch = searchInfo.hasQuery && !!searchInfo.modules[modId];
        var isDimmed = (state.moduleFilter !== 'ALL' && state.moduleFilter !== modId) ||
          (searchInfo.hasQuery && !searchInfo.modules[modId]);

        var g = createSvgEl('g', {
          class: 'kg-node' +
            (isSelected ? ' is-selected' : '') +
            (isSearchMatch ? ' is-search-match' : '') +
            (isDimmed ? ' is-dimmed' : '')
        });

        var x0 = ml.x - ml.w / 2;
        var y0 = ml.y - ml.h / 2;

        g.appendChild(createSvgEl('rect', {
          class: 'kg-search-ring',
          x: x0 - 3,
          y: y0 - 3,
          width: ml.w + 6,
          height: ml.h + 6,
          rx: 15,
          ry: 15
        }));

        g.appendChild(createSvgEl('rect', {
          class: 'kg-node-card',
          x: x0,
          y: y0,
          width: ml.w,
          height: ml.h,
          rx: 13,
          ry: 13,
          fill: mod.theme.soft,
          stroke: mod.theme.accent,
          'stroke-width': '2'
        }));

        // 顶部模块编号胶囊条
        g.appendChild(createSvgEl('rect', {
          x: x0 + 10,
          y: y0 + 8,
          width: 34,
          height: 16,
          rx: 8,
          ry: 8,
          fill: mod.theme.accent
        }));
        var badgeTxt = createSvgEl('text', {
          x: x0 + 27,
          y: y0 + 16,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          fill: '#ffffff',
          'font-size': '10.5',
          'font-weight': '800'
        });
        badgeTxt.textContent = mod.id;
        g.appendChild(badgeTxt);

        var chCountTxt = createSvgEl('text', {
          x: x0 + ml.w - 10,
          y: y0 + 16,
          'text-anchor': 'end',
          'dominant-baseline': 'central',
          fill: mod.theme.dark,
          'font-size': '10.5',
          'font-weight': '600',
          opacity: '0.78'
        });
        chCountTxt.textContent = mod.chapters.length + ' 章';
        g.appendChild(chCountTxt);

        var titleTxt = createSvgEl('text', {
          x: ml.x,
          y: y0 + 36,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          fill: mod.theme.dark,
          'font-size': '12.5',
          'font-weight': '800'
        });
        var cleanModTitle = mod.title.replace(/^M[1-5]\s*[·:：-]?\s*/, '');
        titleTxt.textContent = truncateText(cleanModTitle, 13);
        g.appendChild(titleTxt);

        g.addEventListener('click', function (ev) {
          ev.stopPropagation();
          state.selectedType = 'module';
          state.selectedId = modId;
          renderAll(false);
        });
        g.addEventListener('dblclick', function (ev) {
          ev.stopPropagation();
          triggerNavigate(modId, mod.chapters[0] ? mod.chapters[0].id : null);
        });

        nodesG.appendChild(g);
      });

      // 7. 绘制 17 个核心章节卡片及展开的核心知识点叶子节点
      Object.keys(chLayout).forEach(function (chId) {
        var cl = chLayout[chId];
        var ch = cl.ch;
        var theme = ch.theme;
        var isSelected = (state.selectedType === 'chapter' && state.selectedId === chId) ||
          (state.selectedType === 'keypoint' && activeChId === chId);
        var isSearchMatch = searchInfo.hasQuery && !!searchInfo.chapters[chId];
        var isFilterVisible = state.moduleFilter === 'ALL' ||
          ch.moduleId === state.moduleFilter ||
          !!filterPartnerChapters[chId];
        var isDimmed = !isFilterVisible || (searchInfo.hasQuery && !searchInfo.chapters[chId]);

        var g = createSvgEl('g', {
          class: 'kg-node' +
            (isSelected ? ' is-selected' : '') +
            (isSearchMatch ? ' is-search-match' : '') +
            (isDimmed ? ' is-dimmed' : '')
        });

        var x0 = cl.x - cl.w / 2;
        var y0 = cl.y - cl.h / 2;

        g.appendChild(createSvgEl('rect', {
          class: 'kg-search-ring',
          x: x0 - 3,
          y: y0 - 3,
          width: cl.w + 6,
          height: cl.h + 6,
          rx: 13,
          ry: 13
        }));

        g.appendChild(createSvgEl('rect', {
          class: 'kg-node-card',
          x: x0,
          y: y0,
          width: cl.w,
          height: cl.h,
          rx: 11,
          ry: 11,
          fill: isSelected ? theme.soft : '#ffffff',
          stroke: isSelected ? theme.accent : theme.border,
          'stroke-width': isSelected ? '2.4' : '1.6'
        }));

        // 左侧色带装饰条
        g.appendChild(createSvgEl('rect', {
          x: x0 + 4,
          y: y0 + 8,
          width: 4,
          height: cl.h - 16,
          rx: 2,
          ry: 2,
          fill: theme.accent
        }));

        var chCodeTxt = createSvgEl('text', {
          x: x0 + 15,
          y: y0 + 16,
          'text-anchor': 'start',
          'dominant-baseline': 'central',
          fill: theme.accent,
          'font-size': '11',
          'font-weight': '800'
        });
        chCodeTxt.textContent = ch.id.toUpperCase();
        g.appendChild(chCodeTxt);

        var kpHintTxt = createSvgEl('text', {
          x: x0 + cl.w - 10,
          y: y0 + 16,
          'text-anchor': 'end',
          'dominant-baseline': 'central',
          fill: '#64748b',
          'font-size': '10',
          'font-weight': '600'
        });
        kpHintTxt.textContent = (expandedChapters[chId] ? '▾ ' : '▸ ') + ch.keyPoints.length + ' 要点';
        g.appendChild(kpHintTxt);

        var chNameTxt = createSvgEl('text', {
          x: x0 + 15,
          y: y0 + 35,
          'text-anchor': 'start',
          'dominant-baseline': 'central',
          fill: '#0f172a',
          'font-size': '12',
          'font-weight': '700'
        });
        var cleanChName = ch.name.replace(/^第\s*\d+\s*章\s*/, '');
        chNameTxt.textContent = truncateText(cleanChName, 13);
        g.appendChild(chNameTxt);

        g.addEventListener('click', function (ev) {
          ev.stopPropagation();
          state.selectedType = 'chapter';
          state.selectedId = chId;
          renderAll(false);
        });
        g.addEventListener('dblclick', function (ev) {
          ev.stopPropagation();
          triggerNavigate(ch.moduleId, chId);
        });

        nodesG.appendChild(g);
      });

      // 8. 绘制展开的核心知识点叶子胶囊
      Object.keys(kpLayout).forEach(function (kpId) {
        var kl = kpLayout[kpId];
        var kp = kl.kp;
        var ch = chapterMap[kp.chapterId];
        var theme = ch.theme;
        var isSelected = state.selectedType === 'keypoint' && state.selectedId === kpId;
        var isSearchMatch = searchInfo.hasQuery && !!searchInfo.keyPoints[kpId];
        var isDimmed = (state.moduleFilter !== 'ALL' && ch.moduleId !== state.moduleFilter) ||
          (searchInfo.hasQuery && !searchInfo.keyPoints[kpId] && !searchInfo.chapters[ch.id]);

        var g = createSvgEl('g', {
          class: 'kg-node' +
            (isSelected ? ' is-selected' : '') +
            (isSearchMatch ? ' is-search-match' : '') +
            (isDimmed ? ' is-dimmed' : '')
        });

        var x0 = kl.x - kl.w / 2;
        var y0 = kl.y - kl.h / 2;

        g.appendChild(createSvgEl('rect', {
          class: 'kg-search-ring',
          x: x0 - 2,
          y: y0 - 2,
          width: kl.w + 4,
          height: kl.h + 4,
          rx: 9,
          ry: 9
        }));

        g.appendChild(createSvgEl('rect', {
          class: 'kg-node-card',
          x: x0,
          y: y0,
          width: kl.w,
          height: kl.h,
          rx: 7,
          ry: 7,
          fill: isSelected ? theme.badgeBg : '#f8fafc',
          stroke: isSelected ? theme.accent : '#cbd5e1',
          'stroke-width': isSelected ? '2' : '1.2'
        }));

        g.appendChild(createSvgEl('circle', {
          cx: x0 + 10,
          cy: kl.y,
          r: 2.8,
          fill: theme.accent
        }));

        var kpTxt = createSvgEl('text', {
          x: x0 + 18,
          y: kl.y,
          'text-anchor': 'start',
          'dominant-baseline': 'central',
          fill: '#334155',
          'font-size': '11',
          'font-weight': '600'
        });
        kpTxt.textContent = truncateText(kp.title, 13);
        g.appendChild(kpTxt);

        g.addEventListener('click', function (ev) {
          ev.stopPropagation();
          state.selectedType = 'keypoint';
          state.selectedId = kpId;
          renderAll(false);
        });
        g.addEventListener('dblclick', function (ev) {
          ev.stopPropagation();
          triggerNavigate(kp.moduleId, kp.chapterId);
        });

        nodesG.appendChild(g);
      });

      if (autoFitAfterLayout) {
        fitViewportToBounds();
      } else {
        applyTransform();
      }
    }

    // 自适应缩放复位：根据当前展开高度自动匹配最佳视野比例
    function fitViewportToBounds() {
      var contentH = lastContentBounds.maxY - lastContentBounds.minY + 24;
      var contentW = lastContentBounds.maxX - lastContentBounds.minX + 24;
      var scaleY = VIEW_H / Math.max(VIEW_H, contentH);
      var scaleX = VIEW_W / Math.max(VIEW_W, contentW);
      var fitScale = Math.min(1, scaleX, scaleY);
      fitScale = Math.max(0.52, fitScale);

      state.scale = fitScale;
      state.panX = (VIEW_W - VIEW_W * fitScale) / 2;
      state.panY = Math.max(0, (VIEW_H - contentH * fitScale) / 2);
      applyTransform();
    }

    // 渲染右侧节点详情检视卡 (Inspector Panel)
    function renderInspector() {
      if (destroyed) return;

      // 更新顶部模块过滤胶囊激活态
      filterBtns.forEach(function (btn) {
        var f = btn.getAttribute('data-filter');
        var active = f === state.moduleFilter;
        btn.classList.toggle('is-active', active);
        if (active && f !== 'ALL' && moduleMap[f]) {
          btn.style.background = moduleMap[f].theme.accent;
          btn.style.borderColor = moduleMap[f].theme.accent;
          btn.style.color = '#ffffff';
        } else if (!active) {
          btn.style.background = '';
          btn.style.borderColor = '';
          btn.style.color = '';
        }
      });

      if (state.selectedType === 'root') {
        var totalChs = Object.keys(chapterMap).length;
        var totalKps = Object.keys(keyPointMap).length;
        var modItems = modules.map(function (m) {
          var mod = moduleMap[m.id];
          if (!mod) return '';
          return '<li class="kg-kp-card" data-jump-mod="' + escapeHtml(mod.id) + '">' +
            '<div class="kg-kp-card-title">' + escapeHtml(mod.id + ' · ' + mod.title) + '</div>' +
            '<div class="kg-kp-card-sum">' + escapeHtml(truncateText(mod.summary, 68)) + '</div>' +
            '</li>';
        }).join('');

        inspectorEl.innerHTML = [
          '<div class="kg-insp-badges">',
          '  <span class="kg-badge" style="background:#e2e8f0;color:#0f172a;">全书知识体系总根</span>',
          '  <span class="kg-badge" style="background:#dbeafe;color:#1d4ed8;">' + modules.length + ' 模块 · ' + totalChs + ' 章 · ' + totalKps + ' 核心要点</span>',
          '</div>',
          '<h3 class="kg-insp-title">' + escapeHtml(data.courseTitle || '《大数据技术原理与应用》知识体系') + '</h3>',
          '<p class="kg-insp-desc">以教材第 3 版「概念基础 → 分布式存储 → 离线批处理 → 实时流与图计算 → 行业推荐应用」为主线，虚线弧展示跨模块技术栈依赖与架构演进脉络。</p>',
          '<div class="kg-insp-section">',
          '  <h4 class="kg-insp-sec-title"><span>五大知识模块导览</span><span>点击切换</span></h4>',
          '  <ul class="kg-kp-list">' + modItems + '</ul>',
          '</div>',
          firstMod
            ? '<button type="button" class="kg-nav-btn" data-role="nav-cta">从第 1 章开始学习 →</button>'
            : ''
        ].join('');

        bindInspectorEvents(firstMod, firstCh);
        return;
      }

      if (state.selectedType === 'module' && moduleMap[state.selectedId]) {
        var mod = moduleMap[state.selectedId];
        var chCards = mod.chapters.map(function (ch) {
          return '<li class="kg-kp-card" data-jump-ch="' + escapeHtml(ch.id) + '">' +
            '<div class="kg-kp-card-title">' + escapeHtml(ch.id.toUpperCase() + ' · ' + ch.name) + '</div>' +
            '<div class="kg-kp-card-sum">' + escapeHtml(truncateText(ch.overview, 70)) + '</div>' +
            '</li>';
        }).join('');

        // 汇总本模块的跨模块技术关联
        var modUpLinks = [];
        var modDownLinks = [];
        validCrossLinks.forEach(function (lnk) {
          var fromCh = chapterMap[lnk.from];
          var toCh = chapterMap[lnk.to];
          if (toCh.moduleId === mod.id && fromCh.moduleId !== mod.id) {
            modUpLinks.push(lnk);
          } else if (fromCh.moduleId === mod.id && toCh.moduleId !== mod.id) {
            modDownLinks.push(lnk);
          }
        });

        inspectorEl.innerHTML = [
          '<div class="kg-insp-badges">',
          '  <span class="kg-badge" style="background:' + mod.theme.badgeBg + ';color:' + mod.theme.dark + ';">知识模块 · ' + escapeHtml(mod.id) + '</span>',
          mod.partTitle ? '<span class="kg-badge" style="background:#f1f5f9;color:#475569;">' + escapeHtml(mod.partTitle) + '</span>' : '',
          '</div>',
          '<h3 class="kg-insp-title">' + escapeHtml(mod.title) + '</h3>',
          '<p class="kg-insp-desc">' + escapeHtml(mod.summary || '点击下方章节查看核心知识点与跨模块上下游技术依赖。') + '</p>',
          '<div class="kg-insp-section">',
          '  <h4 class="kg-insp-sec-title"><span>所含教材章节 (' + mod.chapters.length + ')</span><span>点击展开</span></h4>',
          '  <ul class="kg-kp-list">' + (chCards || '<li class="kg-empty-note">暂无章节数据</li>') + '</ul>',
          '</div>',
          renderCrossLinksSectionHtml(modUpLinks, modDownLinks),
          '<button type="button" class="kg-nav-btn" data-role="nav-cta">进入对应章节学习 →</button>'
        ].join('');

        bindInspectorEvents(mod.id, mod.chapters[0] ? mod.chapters[0].id : null);
        return;
      }

      // Chapter 或 KeyPoint 详情检视
      var activeKp = state.selectedType === 'keypoint' ? keyPointMap[state.selectedId] : null;
      var chId = activeKp ? activeKp.chapterId : state.selectedId;
      var ch = chapterMap[chId];
      if (!ch) return;
      var parentMod = moduleMap[ch.moduleId];

      var upLinks = [];
      var downLinks = [];
      validCrossLinks.forEach(function (lnk) {
        if (lnk.to === ch.id) upLinks.push(lnk);
        if (lnk.from === ch.id) downLinks.push(lnk);
      });

      var kpItemsHtml = ch.keyPoints.map(function (kp) {
        var isKpActive = activeKp && activeKp.id === kp.id;
        return '<li class="kg-kp-card' + (isKpActive ? ' is-active' : '') + '" data-jump-kp="' + escapeHtml(kp.id) + '">' +
          '<div class="kg-kp-card-title">' + escapeHtml(kp.title) + '</div>' +
          '<div class="kg-kp-card-sum">' + escapeHtml(kp.summary) + '</div>' +
          '</li>';
      }).join('');

      inspectorEl.innerHTML = [
        '<div class="kg-insp-badges">',
        '  <span class="kg-badge" style="background:' + ch.theme.badgeBg + ';color:' + ch.theme.dark + ';">' +
             escapeHtml(ch.moduleId + ' · ' + ch.id.toUpperCase()) + '</span>',
        '  <span class="kg-badge" style="background:#f1f5f9;color:#334155;">' +
             (activeKp ? '核心知识点聚焦' : '核心章节详情') + '</span>',
        '</div>',
        '<h3 class="kg-insp-title">' + escapeHtml(activeKp ? (activeKp.title + '（' + ch.name + '）') : ch.name) + '</h3>',
        '<p class="kg-insp-desc">' + escapeHtml(activeKp ? activeKp.summary : ch.overview) + '</p>',
        '<div class="kg-insp-section">',
        '  <h4 class="kg-insp-sec-title"><span>本章核心知识点 (' + ch.keyPoints.length + ')</span><span>点击定位</span></h4>',
        '  <ul class="kg-kp-list">' + (kpItemsHtml || '<li class="kg-empty-note">暂无知识点条目</li>') + '</ul>',
        '</div>',
        renderCrossLinksSectionHtml(upLinks, downLinks),
        '<button type="button" class="kg-nav-btn" data-role="nav-cta">进入该章节学习 →</button>'
      ].join('');

      bindInspectorEvents(parentMod ? parentMod.id : ch.moduleId, ch.id);
    }

    function renderCrossLinksSectionHtml(upLinks, downLinks) {
      var chips = [];
      upLinks.forEach(function (lnk) {
        var srcCh = chapterMap[lnk.from];
        chips.push(
          '<button type="button" class="kg-rel-chip" data-jump-ch="' + escapeHtml(lnk.from) + '">' +
          '<span class="kg-rel-dir is-up">← 上游依赖</span>' +
          '<strong>' + escapeHtml(srcCh ? (srcCh.id.toUpperCase() + ' ' + srcCh.name) : lnk.from) + '</strong>' +
          ' · ' + escapeHtml(lnk.label) +
          '</button>'
        );
      });
      downLinks.forEach(function (lnk) {
        var dstCh = chapterMap[lnk.to];
        chips.push(
          '<button type="button" class="kg-rel-chip" data-jump-ch="' + escapeHtml(lnk.to) + '">' +
          '<span class="kg-rel-dir is-down">下游支撑 →</span>' +
          '<strong>' + escapeHtml(dstCh ? (dstCh.id.toUpperCase() + ' ' + dstCh.name) : lnk.to) + '</strong>' +
          ' · ' + escapeHtml(lnk.label) +
          '</button>'
        );
      });

      return [
        '<div class="kg-insp-section">',
        '  <h4 class="kg-insp-sec-title"><span>跨模块技术关联 (' + chips.length + ')</span></h4>',
        chips.length > 0
          ? '<div class="kg-rel-list">' + chips.join('') + '</div>'
          : '<div class="kg-empty-note">当前节点暂无跨章节外部直连弧线</div>',
        '</div>'
      ].join('');
    }

    function bindInspectorEvents(targetModId, targetChId) {
      var navBtn = inspectorEl.querySelector('[data-role="nav-cta"]');
      if (navBtn) {
        navBtn.addEventListener('click', function () {
          triggerNavigate(targetModId || getSelectedModuleId(), targetChId || getSelectedChapterId());
        });
      }

      Array.prototype.slice.call(inspectorEl.querySelectorAll('[data-jump-mod]')).forEach(function (el) {
        el.addEventListener('click', function () {
          var mId = el.getAttribute('data-jump-mod');
          if (moduleMap[mId]) {
            state.selectedType = 'module';
            state.selectedId = mId;
            renderAll(false);
          }
        });
      });

      Array.prototype.slice.call(inspectorEl.querySelectorAll('[data-jump-ch]')).forEach(function (el) {
        el.addEventListener('click', function () {
          var cId = el.getAttribute('data-jump-ch');
          if (chapterMap[cId]) {
            state.selectedType = 'chapter';
            state.selectedId = cId;
            renderAll(false);
          }
        });
      });

      Array.prototype.slice.call(inspectorEl.querySelectorAll('[data-jump-kp]')).forEach(function (el) {
        el.addEventListener('click', function () {
          var kId = el.getAttribute('data-jump-kp');
          if (keyPointMap[kId]) {
            state.selectedType = 'keypoint';
            state.selectedId = kId;
            renderAll(false);
          }
        });
      });
    }

    function renderAll(autoFit) {
      renderGraph(autoFit);
      renderInspector();
    }

    // 绑定顶部工具栏交互事件
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        if (f === 'ALL') {
          state.moduleFilter = 'ALL';
        } else {
          state.moduleFilter = (state.moduleFilter === f) ? 'ALL' : f;
          if (state.moduleFilter !== 'ALL' && moduleMap[f]) {
            state.selectedType = 'module';
            state.selectedId = f;
          }
        }
        renderAll(false);
      });
    });

    toggleCrossEl.addEventListener('change', function () {
      state.showCrossLinks = !!toggleCrossEl.checked;
      renderAll(false);
    });

    toggleKpEl.addEventListener('change', function () {
      state.expandAllKeyPoints = !!toggleKpEl.checked;
      renderAll(true);
    });

    searchInputEl.addEventListener('input', function () {
      state.searchQuery = searchInputEl.value || '';
      renderAll(false);
    });

    searchClearEl.addEventListener('click', function () {
      searchInputEl.value = '';
      state.searchQuery = '';
      renderAll(false);
      searchInputEl.focus();
    });

    function zoomByFactor(factor, pivotSvgX, pivotSvgY) {
      var oldScale = state.scale;
      var newScale = Math.max(0.42, Math.min(2.4, oldScale * factor));
      var px = pivotSvgX != null ? pivotSvgX : VIEW_W / 2;
      var py = pivotSvgY != null ? pivotSvgY : VIEW_H / 2;

      var worldX = (px - state.panX) / oldScale;
      var worldY = (py - state.panY) / oldScale;
      state.scale = newScale;
      state.panX = px - worldX * newScale;
      state.panY = py - worldY * newScale;
      applyTransform();
    }

    zoomInBtn.addEventListener('click', function () {
      zoomByFactor(1.2);
    });

    zoomOutBtn.addEventListener('click', function () {
      zoomByFactor(1 / 1.2);
    });

    zoomResetBtn.addEventListener('click', function () {
      fitViewportToBounds();
    });

    // 鼠标滚轮缩放与拖拽平移
    stageEl.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var rect = svg.getBoundingClientRect();
      var relX = rect.width > 0 ? ((ev.clientX - rect.left) / rect.width) * VIEW_W : VIEW_W / 2;
      var relY = rect.height > 0 ? ((ev.clientY - rect.top) / rect.height) * VIEW_H : VIEW_H / 2;
      var factor = ev.deltaY < 0 ? 1.12 : (1 / 1.12);
      zoomByFactor(factor, relX, relY);
    }, { passive: false });

    var isDragging = false;
    var dragStartClientX = 0;
    var dragStartClientY = 0;
    var dragStartPanX = 0;
    var dragStartPanY = 0;

    stageEl.addEventListener('mousedown', function (ev) {
      if (ev.button !== 0) return;
      isDragging = true;
      dragStartClientX = ev.clientX;
      dragStartClientY = ev.clientY;
      dragStartPanX = state.panX;
      dragStartPanY = state.panY;
      stageEl.classList.add('is-panning');
    });

    function onWindowMouseMove(ev) {
      if (!isDragging || destroyed) return;
      var rect = svg.getBoundingClientRect();
      var ratioX = rect.width > 0 ? VIEW_W / rect.width : 1;
      var ratioY = rect.height > 0 ? VIEW_H / rect.height : 1;
      state.panX = dragStartPanX + (ev.clientX - dragStartClientX) * ratioX;
      state.panY = dragStartPanY + (ev.clientY - dragStartClientY) * ratioY;
      applyTransform();
    }

    function onWindowMouseUp() {
      if (!isDragging) return;
      isDragging = false;
      stageEl.classList.remove('is-panning');
    }

    global.addEventListener('mousemove', onWindowMouseMove);
    global.addEventListener('mouseup', onWindowMouseUp);

    // 挂载并完成首次自适应渲染
    container.innerHTML = '';
    container.appendChild(root);
    renderAll(true);

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      global.removeEventListener('mousemove', onWindowMouseMove);
      global.removeEventListener('mouseup', onWindowMouseUp);
      if (container.__kgCleanup === destroy) {
        delete container.__kgCleanup;
      }
      if (root.parentNode === container) {
        container.removeChild(root);
      }
    }

    container.__kgCleanup = destroy;

    return {
      destroy: destroy
    };
  }

  global.KnowledgeGraph = {
    mount: mount
  };
})(typeof window !== 'undefined' ? window : this);
