/**
 * 《大数据技术原理与应用》交互式点动原理演示引擎 (StepPlayer)
 * 纯原生 SVG + Scoped CSS，100% 离线支持 file:// 直开，无任何外部依赖
 *
 * 暴露全局接口：
 *   window.StepPlayer.mount(containerEl, demoData, options = {}) -> { destroy(), goToStep(index) }
 */
(function (global) {
  'use strict';

  var STYLE_ID = 'step-player-styles';
  var instanceSeq = 0;

  function injectStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.sp-root {',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;',
      '  background: #ffffff;',
      '  border: 1px solid #e2e8f0;',
      '  border-radius: 16px;',
      '  box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.04);',
      '  overflow: hidden;',
      '  color: #0f172a;',
      '  box-sizing: border-box;',
      '}',
      '.sp-root *, .sp-root *::before, .sp-root *::after {',
      '  box-sizing: border-box;',
      '}',
      '.sp-header {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 12px;',
      '  padding: 14px 18px;',
      '  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);',
      '  border-bottom: 1px solid #e2e8f0;',
      '  flex-wrap: wrap;',
      '}',
      '.sp-title-wrap {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 10px;',
      '  min-width: 0;',
      '}',
      '.sp-title-icon {',
      '  width: 28px;',
      '  height: 28px;',
      '  border-radius: 8px;',
      '  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);',
      '  border: 1px solid #bfdbfe;',
      '  color: #2563eb;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  font-size: 14px;',
      '  font-weight: 700;',
      '  flex-shrink: 0;',
      '}',
      '.sp-title {',
      '  margin: 0;',
      '  font-size: 15px;',
      '  font-weight: 700;',
      '  color: #0f172a;',
      '  line-height: 1.35;',
      '}',
      '.sp-subtitle-hint {',
      '  font-size: 12px;',
      '  color: #64748b;',
      '  margin-left: 4px;',
      '}',
      '.sp-header-meta {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '  flex-shrink: 0;',
      '}',
      '.sp-play-indicator {',
      '  display: none;',
      '  align-items: center;',
      '  gap: 5px;',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  color: #0284c7;',
      '  background: #e0f2fe;',
      '  border: 1px solid #bae6fd;',
      '  padding: 3px 9px;',
      '  border-radius: 999px;',
      '}',
      '.sp-play-indicator.is-playing {',
      '  display: inline-flex;',
      '}',
      '.sp-play-dot {',
      '  width: 7px;',
      '  height: 7px;',
      '  border-radius: 50%;',
      '  background: #0284c7;',
      '  animation: sp-pulse-dot 1.2s ease-in-out infinite;',
      '}',
      '.sp-step-badge {',
      '  font-size: 12px;',
      '  font-weight: 700;',
      '  color: #1d4ed8;',
      '  background: #eff6ff;',
      '  border: 1px solid #bfdbfe;',
      '  padding: 4px 11px;',
      '  border-radius: 999px;',
      '  letter-spacing: 0.02em;',
      '}',
      '.sp-timeline {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '  padding: 10px 18px;',
      '  background: #f8fafc;',
      '  border-bottom: 1px solid #e2e8f0;',
      '  overflow-x: auto;',
      '  scrollbar-width: thin;',
      '}',
      '.sp-step-pill {',
      '  appearance: none;',
      '  border: 1px solid #cbd5e1;',
      '  background: #ffffff;',
      '  color: #475569;',
      '  font-size: 12.5px;',
      '  font-weight: 500;',
      '  padding: 5px 12px;',
      '  border-radius: 999px;',
      '  cursor: pointer;',
      '  white-space: nowrap;',
      '  transition: all 0.18s ease;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  font-family: inherit;',
      '}',
      '.sp-step-pill:hover {',
      '  border-color: #60a5fa;',
      '  color: #1d4ed8;',
      '  background: #f0f9ff;',
      '}',
      '.sp-step-pill.is-visited {',
      '  border-color: #bfdbfe;',
      '  color: #1e40af;',
      '  background: #f8fbff;',
      '}',
      '.sp-step-pill.is-active {',
      '  background: linear-gradient(135deg, #2563eb 0%, #0284c7 100%);',
      '  border-color: #1d4ed8;',
      '  color: #ffffff;',
      '  font-weight: 600;',
      '  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.28);',
      '}',
      '.sp-canvas-wrap {',
      '  position: relative;',
      '  background-color: #f8fafc;',
      '  background-image: radial-gradient(#cbd5e1 1.1px, transparent 1.1px);',
      '  background-size: 20px 20px;',
      '  background-position: 0 0;',
      '  width: 100%;',
      '  overflow: hidden;',
      '}',
      '.sp-svg {',
      '  display: block;',
      '  width: 100%;',
      '  height: auto;',
      '  max-height: 460px;',
      '  user-select: none;',
      '}',
      '.sp-edge-group {',
      '  transition: opacity 0.25s ease;',
      '}',
      '.sp-edge-base {',
      '  fill: none;',
      '  stroke: #cbd5e1;',
      '  stroke-width: 2;',
      '  stroke-linecap: round;',
      '  transition: stroke 0.25s ease, stroke-width 0.25s ease, opacity 0.25s ease;',
      '}',
      '.sp-edge-flow {',
      '  fill: none;',
      '  stroke: #38bdf8;',
      '  stroke-width: 2.8;',
      '  stroke-linecap: round;',
      '  stroke-dasharray: 8 8;',
      '  opacity: 0;',
      '  pointer-events: none;',
      '}',
      '.sp-edge-group.is-active .sp-edge-base {',
      '  stroke: #2563eb;',
      '  stroke-width: 2.8;',
      '}',
      '.sp-edge-group.is-active .sp-edge-flow {',
      '  opacity: 1;',
      '  animation: sp-dash-flow 0.85s linear infinite;',
      '}',
      '.sp-edge-group.is-node-related:not(.is-active) .sp-edge-base {',
      '  stroke: #0ea5e9;',
      '  stroke-width: 2.5;',
      '  stroke-dasharray: 5 4;',
      '}',
      '.sp-edge-group.is-dimmed {',
      '  opacity: 0.26;',
      '}',
      '.sp-edge-label-bg {',
      '  fill: #ffffff;',
      '  stroke: #cbd5e1;',
      '  stroke-width: 1;',
      '  transition: fill 0.22s ease, stroke 0.22s ease;',
      '}',
      '.sp-edge-label-text {',
      '  font-size: 11.5px;',
      '  font-weight: 600;',
      '  fill: #475569;',
      '  text-anchor: middle;',
      '  dominant-baseline: central;',
      '  pointer-events: none;',
      '  transition: fill 0.22s ease;',
      '}',
      '.sp-edge-group.is-active .sp-edge-label-bg {',
      '  fill: #eff6ff;',
      '  stroke: #3b82f6;',
      '  stroke-width: 1.4;',
      '}',
      '.sp-edge-group.is-active .sp-edge-label-text {',
      '  fill: #1d4ed8;',
      '  font-weight: 700;',
      '}',
      '.sp-edge-group.is-node-related:not(.is-active) .sp-edge-label-bg {',
      '  fill: #f0f9ff;',
      '  stroke: #38bdf8;',
      '}',
      '.sp-edge-group.is-node-related:not(.is-active) .sp-edge-label-text {',
      '  fill: #0369a1;',
      '}',
      '.sp-node-group {',
      '  cursor: pointer;',
      '  transition: opacity 0.25s ease;',
      '}',
      '.sp-node-group.is-dimmed {',
      '  opacity: 0.35;',
      '}',
      '.sp-node-halo {',
      '  fill: none;',
      '  stroke: #3b82f6;',
      '  stroke-width: 2;',
      '  opacity: 0;',
      '  pointer-events: none;',
      '}',
      '.sp-node-group.is-active .sp-node-halo {',
      '  opacity: 0.45;',
      '  animation: sp-halo-pulse 1.8s ease-out infinite;',
      '}',
      '.sp-node-rect {',
      '  fill: #ffffff;',
      '  stroke: #94a3b8;',
      '  stroke-width: 1.6;',
      '  transition: fill 0.22s ease, stroke 0.22s ease, stroke-width 0.22s ease, filter 0.22s ease;',
      '}',
      '.sp-node-group:hover .sp-node-rect {',
      '  stroke: #3b82f6;',
      '  fill: #f8fbff;',
      '}',
      '.sp-node-group.is-active .sp-node-rect {',
      '  fill: #eff6ff;',
      '  stroke: #2563eb;',
      '  stroke-width: 2.4;',
      '}',
      '.sp-node-group.is-focused .sp-node-rect {',
      '  stroke: #0284c7;',
      '  stroke-width: 2.6;',
      '}',
      '.sp-node-dot {',
      '  fill: #cbd5e1;',
      '  transition: fill 0.22s ease;',
      '}',
      '.sp-node-group.is-active .sp-node-dot {',
      '  fill: #2563eb;',
      '}',
      '.sp-node-group.is-focused:not(.is-active) .sp-node-dot {',
      '  fill: #0284c7;',
      '}',
      '.sp-node-label {',
      '  font-size: 13px;',
      '  font-weight: 600;',
      '  fill: #1e293b;',
      '  text-anchor: middle;',
      '  dominant-baseline: central;',
      '  pointer-events: none;',
      '}',
      '.sp-node-group.is-active .sp-node-label {',
      '  fill: #1e3a8a;',
      '  font-weight: 700;',
      '}',
      '.sp-node-tooltip {',
      '  position: absolute;',
      '  top: 12px;',
      '  right: 12px;',
      '  max-width: 280px;',
      '  background: rgba(255, 255, 255, 0.96);',
      '  backdrop-filter: blur(8px);',
      '  border: 1px solid #bae6fd;',
      '  border-radius: 12px;',
      '  padding: 11px 13px;',
      '  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.12);',
      '  font-size: 12px;',
      '  color: #334155;',
      '  z-index: 5;',
      '  display: none;',
      '}',
      '.sp-node-tooltip.is-visible {',
      '  display: block;',
      '}',
      '.sp-tooltip-head {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  margin-bottom: 6px;',
      '  padding-bottom: 5px;',
      '  border-bottom: 1px solid #e2e8f0;',
      '}',
      '.sp-tooltip-title {',
      '  font-weight: 700;',
      '  color: #0369a1;',
      '  font-size: 12.5px;',
      '}',
      '.sp-tooltip-close {',
      '  appearance: none;',
      '  border: none;',
      '  background: #f1f5f9;',
      '  color: #64748b;',
      '  width: 20px;',
      '  height: 20px;',
      '  border-radius: 6px;',
      '  cursor: pointer;',
      '  font-size: 13px;',
      '  line-height: 1;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '}',
      '.sp-tooltip-close:hover {',
      '  background: #e2e8f0;',
      '  color: #0f172a;',
      '}',
      '.sp-tooltip-list {',
      '  margin: 0;',
      '  padding: 0;',
      '  list-style: none;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 4px;',
      '  max-height: 150px;',
      '  overflow-y: auto;',
      '}',
      '.sp-tooltip-item {',
      '  line-height: 1.4;',
      '  color: #475569;',
      '}',
      '.sp-tooltip-dir {',
      '  display: inline-block;',
      '  font-weight: 700;',
      '  padding: 0 5px;',
      '  border-radius: 4px;',
      '  margin-right: 4px;',
      '  font-size: 11px;',
      '}',
      '.sp-tooltip-dir.is-out {',
      '  background: #dbeafe;',
      '  color: #1d4ed8;',
      '}',
      '.sp-tooltip-dir.is-in {',
      '  background: #e0f2fe;',
      '  color: #0369a1;',
      '}',
      '.sp-footer {',
      '  padding: 14px 18px 16px;',
      '  background: #ffffff;',
      '  border-top: 1px solid #e2e8f0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 12px;',
      '}',
      '.sp-caption-card {',
      '  background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%);',
      '  border: 1px solid #bfdbfe;',
      '  border-left: 4px solid #2563eb;',
      '  border-radius: 10px;',
      '  padding: 11px 14px;',
      '}',
      '.sp-caption-title {',
      '  font-size: 13.5px;',
      '  font-weight: 700;',
      '  color: #1e3a8a;',
      '  margin: 0 0 4px 0;',
      '}',
      '.sp-caption-text {',
      '  font-size: 13px;',
      '  color: #334155;',
      '  line-height: 1.6;',
      '  margin: 0;',
      '}',
      '.sp-controls {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 10px;',
      '  flex-wrap: wrap;',
      '}',
      '.sp-btn-group {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '  flex-wrap: wrap;',
      '}',
      '.sp-btn {',
      '  appearance: none;',
      '  border: 1px solid #cbd5e1;',
      '  background: #ffffff;',
      '  color: #1e293b;',
      '  font-size: 13px;',
      '  font-weight: 600;',
      '  padding: 7px 14px;',
      '  border-radius: 9px;',
      '  cursor: pointer;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 5px;',
      '  transition: all 0.16s ease;',
      '  font-family: inherit;',
      '}',
      '.sp-btn:hover:not(:disabled) {',
      '  background: #f8fafc;',
      '  border-color: #94a3b8;',
      '  color: #0f172a;',
      '}',
      '.sp-btn:disabled {',
      '  opacity: 0.45;',
      '  cursor: not-allowed;',
      '}',
      '.sp-btn-primary {',
      '  background: #2563eb;',
      '  border-color: #1d4ed8;',
      '  color: #ffffff;',
      '  box-shadow: 0 1px 3px rgba(37, 99, 235, 0.25);',
      '}',
      '.sp-btn-primary:hover:not(:disabled) {',
      '  background: #1d4ed8;',
      '  border-color: #1e40af;',
      '  color: #ffffff;',
      '}',
      '.sp-btn-primary.is-playing {',
      '  background: #0284c7;',
      '  border-color: #0369a1;',
      '}',
      '.sp-legend {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 12px;',
      '  font-size: 12px;',
      '  color: #64748b;',
      '}',
      '.sp-legend-item {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 5px;',
      '}',
      '.sp-legend-swatch {',
      '  width: 10px;',
      '  height: 10px;',
      '  border-radius: 3px;',
      '  display: inline-block;',
      '}',
      '@keyframes sp-dash-flow {',
      '  from { stroke-dashoffset: 32; }',
      '  to { stroke-dashoffset: 0; }',
      '}',
      '@keyframes sp-halo-pulse {',
      '  0% { stroke-width: 1.5; opacity: 0.55; }',
      '  100% { stroke-width: 8; opacity: 0; }',
      '}',
      '@keyframes sp-pulse-dot {',
      '  0%, 100% { opacity: 1; transform: scale(1); }',
      '  50% { opacity: 0.45; transform: scale(0.8); }',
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

  /**
   * 估算中英文混合文本在 SVG 中的视觉像素宽度，确保节点框与标签胶囊自适应且不截断
   */
  function measureTextWidth(text, fontSize) {
    var s = String(text == null ? '' : text);
    var width = 0;
    for (var i = 0; i < s.length; i++) {
      var code = s.charCodeAt(i);
      if (code > 255) {
        width += fontSize * 1.02;
      } else if (code >= 65 && code <= 90) {
        width += fontSize * 0.68;
      } else {
        width += fontSize * 0.56;
      }
    }
    return width;
  }

  /**
   * 计算从矩形中心 (cx, cy) 出发指向目标点 (tx, ty) 的射线与圆角矩形边界的交点
   */
  function clipToRectBoundary(cx, cy, halfW, halfH, tx, ty, extraPad) {
    var dx = tx - cx;
    var dy = ty - cy;
    if (Math.abs(dx) < 1e-6 && Math.abs(dy) < 1e-6) {
      return { x: cx, y: cy };
    }
    var hw = halfW + (extraPad || 0);
    var hh = halfH + (extraPad || 0);
    var sx = Math.abs(dx) > 1e-6 ? hw / Math.abs(dx) : Infinity;
    var sy = Math.abs(dy) > 1e-6 ? hh / Math.abs(dy) : Infinity;
    var t = Math.min(sx, sy);
    if (t > 0.47) t = 0.47;
    return {
      x: cx + dx * t,
      y: cy + dy * t
    };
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
   * 挂载 StepPlayer 实例
   * @param {HTMLElement|string} containerEl 容器元素或选择器
   * @param {Object} demoData { demoTitle, nodes, edges, steps }
   * @param {Object} [options] { initialStep = 0, intervalMs = 2600, autoPlay = false, onStepChange }
   * @returns {{ destroy: Function, goToStep: Function }}
   */
  function mount(containerEl, demoData, options) {
    injectStyles();

    var container = typeof containerEl === 'string'
      ? document.querySelector(containerEl)
      : containerEl;

    if (!container) {
      throw new Error('[StepPlayer] containerEl 未找到，无法挂载点动演示组件。');
    }

    // 若同一容器重复 mount，先自动清理旧实例定时器与事件
    if (typeof container.__spCleanup === 'function') {
      try {
        container.__spCleanup();
      } catch (e) { /* ignore */ }
    }

    var opts = options || {};
    var intervalMs = Number(opts.intervalMs) > 400 ? Number(opts.intervalMs) : 2600;
    var data = demoData || {};
    var rawNodes = Array.isArray(data.nodes) ? data.nodes : [];
    var rawEdges = Array.isArray(data.edges) ? data.edges : [];
    var rawSteps = Array.isArray(data.steps) ? data.steps : [];

    var uid = 'sp-' + (++instanceSeq);
    var VIEW_W = 860;
    var VIEW_H = 460;

    // 1. 预处理节点坐标与自适应尺寸
    var nodeMap = {};
    var nodes = rawNodes.map(function (n, idx) {
      var id = String(n && n.id != null ? n.id : 'node_' + idx);
      var label = String(n && n.label != null ? n.label : id);
      var pctX = Number(n && n.x != null ? n.x : 50);
      var pctY = Number(n && n.y != null ? n.y : 50);
      if (isNaN(pctX)) pctX = 50;
      if (isNaN(pctY)) pctY = 50;

      var textW = measureTextWidth(label, 13);
      var boxW = Math.max(108, Math.min(196, Math.ceil(textW + 34)));
      var boxH = 44;

      var cx = (pctX / 100) * VIEW_W;
      var cy = (pctY / 100) * VIEW_H;
      // 安全边界收敛，防止极端坐标贴边裁切
      var marginX = boxW / 2 + 12;
      var marginY = boxH / 2 + 12;
      cx = Math.max(marginX, Math.min(VIEW_W - marginX, cx));
      cy = Math.max(marginY, Math.min(VIEW_H - marginY, cy));

      var item = {
        id: id,
        label: label,
        cx: cx,
        cy: cy,
        w: boxW,
        h: boxH
      };
      nodeMap[id] = item;
      return item;
    });

    // 2. 分组检测双向边 (A->B & B->A) 与平行多边 (多条 A->B)，计算二次贝塞尔弧线偏移
    var pairGroups = {};
    var validEdges = [];
    rawEdges.forEach(function (e, idx) {
      if (!e) return;
      var id = String(e.id != null ? e.id : 'edge_' + idx);
      var fromId = String(e.from != null ? e.from : '');
      var toId = String(e.to != null ? e.to : '');
      if (!nodeMap[fromId] || !nodeMap[toId]) return;

      var canonA = fromId < toId ? fromId : toId;
      var canonB = fromId < toId ? toId : fromId;
      var pairKey = canonA + '::' + canonB;

      if (!pairGroups[pairKey]) {
        pairGroups[pairKey] = [];
      }
      var edgeObj = {
        id: id,
        from: fromId,
        to: toId,
        label: String(e.label != null ? e.label : ''),
        pairKey: pairKey,
        canonA: canonA,
        canonB: canonB
      };
      pairGroups[pairKey].push(edgeObj);
      validEdges.push(edgeObj);
    });

    // 为每条边计算精确的贝塞尔路径与 t=0.5 真实中点标签位置
    var computedEdges = validEdges.map(function (edge) {
      var nFrom = nodeMap[edge.from];
      var nTo = nodeMap[edge.to];
      var group = pairGroups[edge.pairKey] || [edge];
      var groupLen = group.length;
      var indexInGroup = group.indexOf(edge);

      // 自环兜底处理
      if (edge.from === edge.to) {
        var loopOffset = 46 + indexInGroup * 22;
        var sx = nFrom.cx - 16;
        var sy = nFrom.cy - nFrom.h / 2;
        var ex = nFrom.cx + 16;
        var ey = nFrom.cy - nFrom.h / 2 - 4;
        var cpx = nFrom.cx;
        var cpy = nFrom.cy - nFrom.h / 2 - loopOffset * 1.5;
        var midY = 0.25 * sy + 0.5 * cpy + 0.25 * ey;
        return {
          edge: edge,
          pathD: 'M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
            ' Q ' + cpx.toFixed(1) + ' ' + cpy.toFixed(1) +
            ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1),
          labelX: cpx,
          labelY: midY,
          isCurved: true
        };
      }

      // 使用无向规范节点对 (canonA -> canonB) 计算统一法向量，确保 A->B 与 B->A 或同向多边稳定分列两侧不重叠
      var anchorA = nodeMap[edge.canonA];
      var anchorB = nodeMap[edge.canonB];
      var cdx = anchorB.cx - anchorA.cx;
      var cdy = anchorB.cy - anchorA.cy;
      var clen = Math.hypot(cdx, cdy) || 1;
      var normX = -cdy / clen;
      var normY = cdx / clen;

      // 单边为直线 (offset = 0)，双向边/多边采用 ±38px 弧高（对应二次贝塞尔控制点偏移 ±76px * 0.6 = ±45.6px，使真实中点间距 ≥ 45px，彻底杜绝标签碰撞）
      var apexOffset = 0;
      if (groupLen === 2) {
        apexOffset = indexInGroup === 0 ? 24 : -24; // 控制点偏移 ±48px (约 ±38~48px 贝塞尔法向展宽)，两条弧线在 t=0.5 处相距 48px
      } else if (groupLen > 2) {
        apexOffset = (indexInGroup - (groupLen - 1) / 2) * 32;
      }
      var ctrlOffset = apexOffset * 2; // 因为 B(0.5) - M = 0.5 * (C - M)，控制点偏移 2*apexOffset 时曲线顶点精确偏移 apexOffset

      // 对于只有 2 条边且正好一正一反 (A->B 与 B->A) 的标准双向边，控制点偏移取 ±44px（与需求 ±38px 量级一致且保证 22px 高胶囊绝不碰撞）
      if (groupLen === 2) {
        ctrlOffset = indexInGroup === 0 ? 44 : -44;
      }

      var midCenterX = (nFrom.cx + nTo.cx) / 2;
      var midCenterY = (nFrom.cy + nTo.cy) / 2;
      var ctrlX = midCenterX + normX * ctrlOffset;
      var ctrlY = midCenterY + normY * ctrlOffset;

      // 起点沿 CenterFrom -> ControlPoint 方向裁剪到源节点边框，终点沿 CenterTo -> ControlPoint 方向裁剪到目标节点边框（预留箭头 5px 间隙）
      var startTargetX = groupLen > 1 ? ctrlX : nTo.cx;
      var startTargetY = groupLen > 1 ? ctrlY : nTo.cy;
      var endTargetX = groupLen > 1 ? ctrlX : nFrom.cx;
      var endTargetY = groupLen > 1 ? ctrlY : nFrom.cy;

      var p0 = clipToRectBoundary(nFrom.cx, nFrom.cy, nFrom.w / 2, nFrom.h / 2, startTargetX, startTargetY, 2);
      var p1 = clipToRectBoundary(nTo.cx, nTo.cy, nTo.w / 2, nTo.h / 2, endTargetX, endTargetY, 6);

      // 若为单条直连边，让控制点严格位于裁剪后线段中点
      if (groupLen === 1) {
        ctrlX = (p0.x + p1.x) / 2;
        ctrlY = (p0.y + p1.y) / 2;
      }

      // 二次贝塞尔曲线 t=0.5 真实中点: B(0.5) = 0.25*P0 + 0.5*C + 0.25*P1
      var labelX = 0.25 * p0.x + 0.5 * ctrlX + 0.25 * p1.x;
      var labelY = 0.25 * p0.y + 0.5 * ctrlY + 0.25 * p1.y;

      var pathD = 'M ' + p0.x.toFixed(1) + ' ' + p0.y.toFixed(1) +
        ' Q ' + ctrlX.toFixed(1) + ' ' + ctrlY.toFixed(1) +
        ' ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1);

      return {
        edge: edge,
        pathD: pathD,
        labelX: labelX,
        labelY: labelY,
        isCurved: groupLen > 1
      };
    });

    // 3. 构建 DOM 骨架
    var steps = rawSteps.length > 0 ? rawSteps : [{
      stepTitle: '架构静态总览',
      activeNodes: nodes.map(function (n) { return n.id; }),
      activeEdges: validEdges.map(function (e) { return e.id; }),
      caption: '当前演示未配置分步列表，已展示全部节点与连接关系。'
    }];

    var currentStep = Math.max(0, Math.min(steps.length - 1, Number(opts.initialStep) || 0));
    var focusedNodeId = null;
    var timerId = null;
    var destroyed = false;

    var root = document.createElement('div');
    root.className = 'sp-root';

    var demoTitle = data.demoTitle || '核心原理点动交互演示';
    root.innerHTML = [
      '<div class="sp-header">',
      '  <div class="sp-title-wrap">',
      '    <span class="sp-title-icon" aria-hidden="true">⚡</span>',
      '    <div>',
      '      <h4 class="sp-title">' + escapeHtml(demoTitle) + '</h4>',
      '    </div>',
      '    <span class="sp-subtitle-hint">· 点击步骤胶囊或画布节点交互</span>',
      '  </div>',
      '  <div class="sp-header-meta">',
      '    <span class="sp-play-indicator" data-role="play-indicator"><span class="sp-play-dot"></span>自动演进中</span>',
      '    <span class="sp-step-badge" data-role="step-badge">步骤 1 / ' + steps.length + '</span>',
      '  </div>',
      '</div>',
      '<div class="sp-timeline" data-role="timeline" role="tablist" aria-label="演示步骤时间轴"></div>',
      '<div class="sp-canvas-wrap" data-role="canvas-wrap">',
      '  <div class="sp-node-tooltip" data-role="node-tooltip"></div>',
      '</div>',
      '<div class="sp-footer">',
      '  <div class="sp-caption-card">',
      '    <div class="sp-caption-title" data-role="caption-title"></div>',
      '    <p class="sp-caption-text" data-role="caption-text"></p>',
      '  </div>',
      '  <div class="sp-controls">',
      '    <div class="sp-btn-group">',
      '      <button type="button" class="sp-btn" data-action="prev">◀ 上一步</button>',
      '      <button type="button" class="sp-btn sp-btn-primary" data-action="toggle-play">▶ 自动播放</button>',
      '      <button type="button" class="sp-btn" data-action="next">下一步 ▶</button>',
      '      <button type="button" class="sp-btn" data-action="reset">↺ 重置</button>',
      '    </div>',
      '    <div class="sp-legend">',
      '      <span class="sp-legend-item"><span class="sp-legend-swatch" style="background:#2563eb;"></span>当前激活节点/数据流</span>',
      '      <span class="sp-legend-item"><span class="sp-legend-swatch" style="background:#cbd5e1;"></span>待命组件</span>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    var timelineEl = root.querySelector('[data-role="timeline"]');
    var canvasWrapEl = root.querySelector('[data-role="canvas-wrap"]');
    var tooltipEl = root.querySelector('[data-role="node-tooltip"]');
    var stepBadgeEl = root.querySelector('[data-role="step-badge"]');
    var playIndicatorEl = root.querySelector('[data-role="play-indicator"]');
    var captionTitleEl = root.querySelector('[data-role="caption-title"]');
    var captionTextEl = root.querySelector('[data-role="caption-text"]');
    var prevBtn = root.querySelector('[data-action="prev"]');
    var playBtn = root.querySelector('[data-action="toggle-play"]');
    var nextBtn = root.querySelector('[data-action="next"]');
    var resetBtn = root.querySelector('[data-action="reset"]');

    // 构建步骤胶囊
    var pillEls = steps.map(function (st, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sp-step-pill';
      btn.setAttribute('role', 'tab');
      var shortTitle = st && st.stepTitle ? String(st.stepTitle) : ('步骤 ' + (idx + 1));
      // 避免前缀重复编号
      var cleanTitle = shortTitle.replace(/^\s*\d+\s*[\.、:：-]\s*/, '');
      btn.textContent = (idx + 1) + '. ' + cleanTitle;
      btn.addEventListener('click', function () {
        stopAutoPlay();
        goToStep(idx);
      });
      timelineEl.appendChild(btn);
      return btn;
    });

    // 4. 构建 SVG 场景与唯一箭头 Marker
    var markerDefaultId = uid + '-arrow-default';
    var markerActiveId = uid + '-arrow-active';
    var markerRelatedId = uid + '-arrow-related';

    var svg = createSvgEl('svg', {
      class: 'sp-svg',
      viewBox: '0 0 ' + VIEW_W + ' ' + VIEW_H,
      role: 'img',
      'aria-label': demoTitle
    });

    var defs = createSvgEl('defs');
    function buildArrowMarker(id, color) {
      var marker = createSvgEl('marker', {
        id: id,
        viewBox: '0 0 10 10',
        refX: '8.5',
        refY: '5',
        markerWidth: '6.5',
        markerHeight: '6.5',
        orient: 'auto-start-reverse'
      });
      var path = createSvgEl('path', {
        d: 'M 0.5 1.5 L 9 5 L 0.5 8.5 z',
        fill: color
      });
      marker.appendChild(path);
      return marker;
    }
    defs.appendChild(buildArrowMarker(markerDefaultId, '#94a3b8'));
    defs.appendChild(buildArrowMarker(markerActiveId, '#2563eb'));
    defs.appendChild(buildArrowMarker(markerRelatedId, '#0ea5e9'));
    svg.appendChild(defs);

    var edgesLayer = createSvgEl('g', { class: 'sp-edges-layer' });
    var edgeLabelsLayer = createSvgEl('g', { class: 'sp-edge-labels-layer' });
    var nodesLayer = createSvgEl('g', { class: 'sp-nodes-layer' });
    svg.appendChild(edgesLayer);
    svg.appendChild(edgeLabelsLayer);
    svg.appendChild(nodesLayer);

    // 渲染边路径与中点标签胶囊（分离图层确保标签永远不被其他线条遮挡）
    var edgeDomMap = {};
    computedEdges.forEach(function (item) {
      var e = item.edge;
      var g = createSvgEl('g', {
        class: 'sp-edge-group',
        'data-edge-id': e.id
      });
      var basePath = createSvgEl('path', {
        class: 'sp-edge-base',
        d: item.pathD,
        'marker-end': 'url(#' + markerDefaultId + ')'
      });
      var flowPath = createSvgEl('path', {
        class: 'sp-edge-flow',
        d: item.pathD
      });
      g.appendChild(basePath);
      g.appendChild(flowPath);
      edgesLayer.appendChild(g);

      var labelGroup = null;
      if (e.label) {
        labelGroup = createSvgEl('g', {
          class: 'sp-edge-group',
          'data-edge-label-id': e.id
        });
        var pillW = Math.max(40, Math.ceil(measureTextWidth(e.label, 11.5) + 16));
        var pillH = 20;
        var bg = createSvgEl('rect', {
          class: 'sp-edge-label-bg',
          x: (item.labelX - pillW / 2).toFixed(1),
          y: (item.labelY - pillH / 2).toFixed(1),
          width: pillW,
          height: pillH,
          rx: 10,
          ry: 10
        });
        var txt = createSvgEl('text', {
          class: 'sp-edge-label-text',
          x: item.labelX.toFixed(1),
          y: item.labelY.toFixed(1)
        });
        txt.textContent = e.label;
        labelGroup.appendChild(bg);
        labelGroup.appendChild(txt);
        edgeLabelsLayer.appendChild(labelGroup);
      }

      edgeDomMap[e.id] = {
        edge: e,
        groupEl: g,
        basePathEl: basePath,
        labelGroupEl: labelGroup
      };
    });

    // 渲染节点卡片
    var nodeDomMap = {};
    nodes.forEach(function (n) {
      var g = createSvgEl('g', {
        class: 'sp-node-group',
        'data-node-id': n.id,
        tabindex: '0',
        role: 'button',
        'aria-label': '节点 ' + n.label
      });

      var x0 = (n.cx - n.w / 2).toFixed(1);
      var y0 = (n.cy - n.h / 2).toFixed(1);

      var halo = createSvgEl('rect', {
        class: 'sp-node-halo',
        x: x0,
        y: y0,
        width: n.w,
        height: n.h,
        rx: 12,
        ry: 12
      });

      var rect = createSvgEl('rect', {
        class: 'sp-node-rect',
        x: x0,
        y: y0,
        width: n.w,
        height: n.h,
        rx: 12,
        ry: 12
      });

      var dot = createSvgEl('circle', {
        class: 'sp-node-dot',
        cx: (n.cx - n.w / 2 + 13).toFixed(1),
        cy: n.cy.toFixed(1),
        r: 3.8
      });

      var text = createSvgEl('text', {
        class: 'sp-node-label',
        x: (n.cx + 4).toFixed(1),
        y: n.cy.toFixed(1)
      });
      text.textContent = n.label;

      g.appendChild(halo);
      g.appendChild(rect);
      g.appendChild(dot);
      g.appendChild(text);

      g.addEventListener('click', function (ev) {
        ev.stopPropagation();
        focusedNodeId = focusedNodeId === n.id ? null : n.id;
        renderState();
      });

      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          focusedNodeId = focusedNodeId === n.id ? null : n.id;
          renderState();
        }
      });

      nodesLayer.appendChild(g);
      nodeDomMap[n.id] = {
        node: n,
        groupEl: g
      };
    });

    // 点击空白画布取消节点聚焦提示卡
    svg.addEventListener('click', function () {
      if (focusedNodeId !== null) {
        focusedNodeId = null;
        renderState();
      }
    });

    canvasWrapEl.insertBefore(svg, tooltipEl);

    // 5. 状态渲染逻辑
    function renderTooltip() {
      if (!focusedNodeId || !nodeMap[focusedNodeId]) {
        tooltipEl.classList.remove('is-visible');
        tooltipEl.innerHTML = '';
        return;
      }

      var targetNode = nodeMap[focusedNodeId];
      var outgoing = [];
      var incoming = [];
      validEdges.forEach(function (e) {
        if (e.from === focusedNodeId) outgoing.push(e);
        if (e.to === focusedNodeId) incoming.push(e);
      });

      var itemsHtml = [];
      outgoing.forEach(function (e) {
        var toLabel = nodeMap[e.to] ? nodeMap[e.to].label : e.to;
        itemsHtml.push(
          '<li class="sp-tooltip-item"><span class="sp-tooltip-dir is-out">出站 →</span>' +
          '<strong>' + escapeHtml(toLabel) + '</strong>' +
          (e.label ? '（' + escapeHtml(e.label) + '）' : '') + '</li>'
        );
      });
      incoming.forEach(function (e) {
        var fromLabel = nodeMap[e.from] ? nodeMap[e.from].label : e.from;
        itemsHtml.push(
          '<li class="sp-tooltip-item"><span class="sp-tooltip-dir is-in">← 入站</span>' +
          '<strong>' + escapeHtml(fromLabel) + '</strong>' +
          (e.label ? '（' + escapeHtml(e.label) + '）' : '') + '</li>'
        );
      });

      if (itemsHtml.length === 0) {
        itemsHtml.push('<li class="sp-tooltip-item">暂无直接关联的数据流边</li>');
      }

      tooltipEl.innerHTML = [
        '<div class="sp-tooltip-head">',
        '  <span class="sp-tooltip-title">节点链路：' + escapeHtml(targetNode.label) + '</span>',
        '  <button type="button" class="sp-tooltip-close" title="关闭提示" aria-label="关闭节点链路提示">×</button>',
        '</div>',
        '<ul class="sp-tooltip-list">' + itemsHtml.join('') + '</ul>'
      ].join('');

      tooltipEl.classList.add('is-visible');
      var closeBtn = tooltipEl.querySelector('.sp-tooltip-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          focusedNodeId = null;
          renderState();
        });
      }
    }

    function renderState() {
      if (destroyed) return;
      var step = steps[currentStep] || steps[0];
      var activeNodeSet = {};
      var activeEdgeSet = {};

      (Array.isArray(step.activeNodes) ? step.activeNodes : []).forEach(function (id) {
        activeNodeSet[String(id)] = true;
      });
      (Array.isArray(step.activeEdges) ? step.activeEdges : []).forEach(function (id) {
        activeEdgeSet[String(id)] = true;
      });

      // 若点击聚焦了某节点，找出关联边与邻居节点
      var relatedEdgeSet = {};
      var relatedNodeSet = {};
      if (focusedNodeId) {
        relatedNodeSet[focusedNodeId] = true;
        validEdges.forEach(function (e) {
          if (e.from === focusedNodeId || e.to === focusedNodeId) {
            relatedEdgeSet[e.id] = true;
            relatedNodeSet[e.from] = true;
            relatedNodeSet[e.to] = true;
          }
        });
      }

      // 更新顶部徽标与时间轴胶囊
      stepBadgeEl.textContent = '步骤 ' + (currentStep + 1) + ' / ' + steps.length;
      pillEls.forEach(function (btn, idx) {
        btn.classList.toggle('is-active', idx === currentStep);
        btn.classList.toggle('is-visited', idx < currentStep);
        btn.setAttribute('aria-selected', idx === currentStep ? 'true' : 'false');
      });

      // 更新边样式与箭头颜色
      Object.keys(edgeDomMap).forEach(function (edgeId) {
        var entry = edgeDomMap[edgeId];
        var isActive = !!activeEdgeSet[edgeId];
        var isRelated = !!relatedEdgeSet[edgeId];
        var isDimmed = focusedNodeId ? !isRelated : false;

        entry.groupEl.classList.toggle('is-active', isActive);
        entry.groupEl.classList.toggle('is-node-related', isRelated);
        entry.groupEl.classList.toggle('is-dimmed', isDimmed);

        var markerId = isActive
          ? markerActiveId
          : (isRelated ? markerRelatedId : markerDefaultId);
        entry.basePathEl.setAttribute('marker-end', 'url(#' + markerId + ')');

        if (entry.labelGroupEl) {
          entry.labelGroupEl.classList.toggle('is-active', isActive);
          entry.labelGroupEl.classList.toggle('is-node-related', isRelated);
          entry.labelGroupEl.classList.toggle('is-dimmed', isDimmed);
        }
      });

      // 更新节点样式
      Object.keys(nodeDomMap).forEach(function (nodeId) {
        var entry = nodeDomMap[nodeId];
        var isActive = !!activeNodeSet[nodeId];
        var isFocused = focusedNodeId === nodeId;
        var isDimmed = focusedNodeId ? !relatedNodeSet[nodeId] : false;

        entry.groupEl.classList.toggle('is-active', isActive);
        entry.groupEl.classList.toggle('is-focused', isFocused);
        entry.groupEl.classList.toggle('is-dimmed', isDimmed);
      });

      // 更新底部说明卡与按钮可用态
      var stTitle = step.stepTitle || ('步骤 ' + (currentStep + 1));
      captionTitleEl.textContent = 'Step ' + (currentStep + 1) + ' · ' + stTitle;
      captionTextEl.textContent = step.caption || '观察画布中高亮节点与动态脉冲箭头的协同流转关系。';

      prevBtn.disabled = currentStep <= 0;
      nextBtn.disabled = currentStep >= steps.length - 1;

      var playing = timerId !== null;
      playBtn.classList.toggle('is-playing', playing);
      playBtn.textContent = playing ? '⏸ 暂停' : '▶ 自动播放';
      playIndicatorEl.classList.toggle('is-playing', playing);

      renderTooltip();

      if (typeof opts.onStepChange === 'function') {
        try {
          opts.onStepChange(currentStep, step);
        } catch (err) { /* ignore callback errors */ }
      }
    }

    // 6. 控制动作与自动播放管理
    function stopAutoPlay() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startAutoPlay() {
      stopAutoPlay();
      if (steps.length <= 1) return;
      timerId = setInterval(function () {
        if (destroyed) {
          stopAutoPlay();
          return;
        }
        var nextIdx = (currentStep + 1) % steps.length;
        currentStep = nextIdx;
        renderState();
      }, intervalMs);
    }

    function goToStep(index) {
      if (destroyed) return;
      var idx = Number(index);
      if (isNaN(idx)) return;
      currentStep = Math.max(0, Math.min(steps.length - 1, Math.floor(idx)));
      renderState();
    }

    prevBtn.addEventListener('click', function () {
      stopAutoPlay();
      if (currentStep > 0) {
        goToStep(currentStep - 1);
      } else {
        renderState();
      }
    });

    nextBtn.addEventListener('click', function () {
      stopAutoPlay();
      if (currentStep < steps.length - 1) {
        goToStep(currentStep + 1);
      } else {
        renderState();
      }
    });

    playBtn.addEventListener('click', function () {
      if (timerId !== null) {
        stopAutoPlay();
        renderState();
      } else {
        // 若当前在最后一步点击播放，先回到第 0 步开始完整播放或直接推进到第 0 步
        if (currentStep >= steps.length - 1 && steps.length > 1) {
          currentStep = 0;
        }
        startAutoPlay();
        renderState();
      }
    });

    resetBtn.addEventListener('click', function () {
      stopAutoPlay();
      focusedNodeId = null;
      currentStep = 0;
      renderState();
    });

    // 清空挂载容器并装载组件
    container.innerHTML = '';
    container.appendChild(root);

    if (opts.autoPlay) {
      startAutoPlay();
    }
    renderState();

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      stopAutoPlay();
      if (container.__spCleanup === destroy) {
        delete container.__spCleanup;
      }
      if (root.parentNode === container) {
        container.removeChild(root);
      }
    }

    container.__spCleanup = destroy;

    return {
      destroy: destroy,
      goToStep: goToStep
    };
  }

  global.StepPlayer = {
    mount: mount
  };
})(typeof window !== 'undefined' ? window : this);
