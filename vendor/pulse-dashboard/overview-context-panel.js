(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(root);
  } else {
    root.__agPrismOverviewContextMod = factory(root);
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function (G) {
  'use strict';

  const HOST_ID = 'ag-prism-overview-context';
  const HOST_ATTR = 'data-ag-prism-ov-ctx';
  const INSTANCE_KEY = '__agPrismOverviewContext';
  const GUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const LIGHT_CLASS_RE = /(?:^|\s)(?:theme-light|light-theme|light)(?:\s|$)/;

  const SHADOW_CSS = `
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
      font-variant-numeric: tabular-nums;
      --oc-fg: #f4f4f5;
      --oc-sub: #a1a1aa;
      --oc-mu: #71717a;
      --oc-border: rgba(255, 255, 255, 0.08);
      --oc-track: rgba(255, 255, 255, 0.08);
      --oc-free: rgba(255, 255, 255, 0.14);
      --oc-hv: rgba(255, 255, 255, 0.055);
      --oc-pill: rgba(255, 255, 255, 0.08);
      --oc-dot-line: rgba(161, 161, 170, 0.48);
      --oc-warn: #f59e0b;
      --oc-danger: #f87171;
      --oc-ok: #34d399;
      --oc-c-msg: #3b82f6;
      --oc-c-mcp: #f97316;
      --oc-c-tools: #10b981;
      --oc-c-sys: #71717a;
      --oc-c-sub: #8b5cf6;
      --oc-c-other: #94a3b8;
      --oc-flash: rgba(59, 130, 246, 0.24);
    }
    :host([data-theme="light"]) {
      --oc-fg: #18181b;
      --oc-sub: #52525b;
      --oc-mu: #71717a;
      --oc-border: rgba(15, 23, 42, 0.08);
      --oc-track: #eceef2;
      --oc-free: #e5e7eb;
      --oc-hv: rgba(15, 23, 42, 0.045);
      --oc-pill: rgba(15, 23, 42, 0.065);
      --oc-dot-line: rgba(113, 113, 122, 0.58);
      --oc-warn: #d97706;
      --oc-danger: #dc2626;
      --oc-ok: #059669;
      --oc-c-msg: #2563eb;
      --oc-c-mcp: #ea580c;
      --oc-c-tools: #059669;
      --oc-c-sys: #71717a;
      --oc-c-sub: #7c3aed;
      --oc-c-other: #94a3b8;
      --oc-flash: rgba(37, 99, 235, 0.14);
    }
    :host([data-theme="light"][data-preset="alabaster"]) {
      --oc-fg: #1c1917;
      --oc-sub: #57534e;
      --oc-mu: #78716c;
      --oc-border: rgba(42, 32, 20, 0.09);
      --oc-track: #ebe7df;
      --oc-free: #e4dfd5;
      --oc-hv: rgba(42, 32, 20, 0.045);
      --oc-pill: rgba(42, 32, 20, 0.065);
    }
    :host(:not([data-theme="light"])[data-pal="warm"]) {
      --oc-fg: #f2ede4;
      --oc-sub: #a89f91;
      --oc-mu: #827a6f;
      --oc-border: rgba(245, 239, 230, 0.08);
      --oc-track: rgba(245, 239, 230, 0.08);
      --oc-free: rgba(245, 239, 230, 0.14);
      --oc-hv: rgba(245, 239, 230, 0.055);
      --oc-pill: rgba(245, 239, 230, 0.09);
    }
    *, *::before, *::after { box-sizing: border-box; }
    .wrap {
      padding: 10px 14px 12px;
      border-radius: 8px;
      transition: background-color 240ms ease;
    }
    .wrap[data-flash="1"] {
      background-color: var(--oc-flash);
    }
    .sec-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      padding: 2px 0 8px;
      border: 0;
      background: transparent;
      color: var(--oc-fg);
      cursor: pointer;
      user-select: none;
      text-align: left;
    }
    .sec-title {
      font-size: 12.5px;
      font-weight: 500;
      line-height: 1.3;
      color: var(--oc-fg);
    }
    .sec-acts {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-left: auto;
    }
    .compact-btn {
      height: 19px;
      padding: 0 7px;
      border-radius: 999px;
      border: 1px solid rgba(245, 158, 11, 0.42);
      background: rgba(245, 158, 11, 0.12);
      color: var(--oc-warn);
      font: 600 10px/1 inherit;
      cursor: pointer;
    }
    .compact-btn:hover { background: rgba(245, 158, 11, 0.2); }
    .compact-btn[hidden] { display: none; }
    .chev {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 14px;
      height: 14px;
      color: var(--oc-mu);
      font-size: 10px;
      transition: transform 140ms ease;
    }
    .wrap[data-collapsed="1"] .chev { transform: rotate(-90deg); }
    .wrap[data-collapsed="1"] .body { display: none; }
    .summary {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }
    .pct {
      font-size: 13px;
      font-weight: 500;
      color: var(--oc-fg);
      line-height: 1.3;
    }
    .pct[data-warn="1"] { color: var(--oc-warn); }
    .cap {
      font-size: 12px;
      font-weight: 400;
      color: var(--oc-mu);
      line-height: 1.3;
      white-space: nowrap;
    }
    .bar {
      display: flex;
      align-items: stretch;
      gap: 1.5px;
      width: 100%;
      height: 5px;
      border-radius: 999px;
      background: var(--oc-track);
      overflow: hidden;
      margin-bottom: 10px;
    }
    .seg {
      height: 100%;
      min-width: 2.5px;
      border-radius: 999px;
      transition: opacity 120ms ease, width 180ms cubic-bezier(.22, 1, .36, 1);
    }
    .bar[data-hover] .seg { opacity: 0.25; }
    .bar[data-hover] .seg[data-hi="1"] { opacity: 1; }
    .rows {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }
    .row {
      display: grid;
      grid-template-columns: 10px minmax(0, 1fr) auto 40px;
      align-items: center;
      gap: 8px;
      padding: 2.5px 4px;
      margin: 0 -4px;
      border-radius: 5px;
      font-size: 12px;
      line-height: 1.35;
      transition: background-color 110ms ease;
    }
    .row:hover { background: var(--oc-hv); }
    .row[data-clickable="1"] { cursor: pointer; }
    .sw {
      width: 8px;
      height: 8px;
      border-radius: 2px;
      flex: none;
    }
    .lbl {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--oc-sub);
    }
    .lbl-text { display: inline; }
    .row[data-dotted="1"] .lbl-text {
      border-bottom: 1px dotted var(--oc-dot-line);
      padding-bottom: 1px;
    }
    .tok {
      font-size: 11.5px;
      color: var(--oc-mu);
      text-align: right;
      white-space: nowrap;
    }
    .share {
      font-size: 11.5px;
      font-weight: 500;
      color: var(--oc-fg);
      text-align: right;
      white-space: nowrap;
    }
    .row[data-free="1"] .share { color: var(--oc-sub); font-weight: 400; }
    .disclosures {
      margin-top: 8px;
      padding-top: 6px;
      border-top: 1px solid var(--oc-border);
      display: flex;
      flex-direction: column;
      gap: 1px;
    }
    .disclosures[hidden] { display: none; }
    .disc-btn {
      display: flex;
      align-items: center;
      gap: 7px;
      width: 100%;
      padding: 3.5px 4px;
      margin: 0 -4px;
      border: 0;
      border-radius: 5px;
      background: transparent;
      color: var(--oc-sub);
      font: 400 12px/1.35 inherit;
      cursor: pointer;
      text-align: left;
      transition: background-color 110ms ease, color 110ms ease;
    }
    .disc-btn:hover { background: var(--oc-hv); color: var(--oc-fg); }
    .disc-arr {
      width: 10px;
      flex: none;
      font-size: 10px;
      color: var(--oc-mu);
      text-align: center;
      transition: transform 120ms ease;
    }
    .disc[data-open="1"] .disc-arr { transform: rotate(90deg); }
    .disc-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .disc-cnt {
      font-size: 11.5px;
      color: var(--oc-mu);
      white-space: nowrap;
    }
    .disc-list {
      display: none;
      flex-direction: column;
      gap: 2px;
      padding: 2px 2px 6px 18px;
    }
    .disc[data-open="1"] .disc-list { display: flex; }
    .child-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 11px;
      line-height: 1.4;
      color: var(--oc-mu);
    }
    .child-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .child-tok {
      flex: none;
      color: var(--oc-sub);
      white-space: nowrap;
    }
    .subsec {
      margin-top: 10px;
      padding-top: 9px;
      border-top: 1px solid var(--oc-border);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .subsec[hidden] { display: none; }
    .sub-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .sub-title {
      font-size: 12px;
      font-weight: 500;
      color: var(--oc-fg);
      line-height: 1.3;
    }
    .sub-note {
      font-size: 11px;
      color: var(--oc-mu);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .q-tabs {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 1.5px;
      border-radius: 999px;
      background: var(--oc-track);
    }
    .q-tab {
      border: 0;
      background: transparent;
      color: var(--oc-mu);
      font: 500 10px/1.2 inherit;
      padding: 2px 6px;
      border-radius: 999px;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 110ms ease, color 110ms ease;
    }
    .q-tab:hover { color: var(--oc-fg); }
    .q-tab[aria-pressed="true"] {
      background: var(--oc-pill);
      color: var(--oc-fg);
    }
    .q-rows {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .q-row {
      display: grid;
      grid-template-columns: 42px 1fr auto;
      align-items: center;
      gap: 8px;
      font-size: 11.5px;
    }
    .q-lbl { color: var(--oc-sub); white-space: nowrap; }
    .q-bar {
      height: 4px;
      border-radius: 999px;
      background: var(--oc-track);
      overflow: hidden;
    }
    .q-fill {
      height: 100%;
      border-radius: 999px;
      background: var(--oc-c-msg);
      transition: width 180ms cubic-bezier(.22, 1, .36, 1);
    }
    .q-row[data-warn="1"] .q-fill { background: var(--oc-warn); }
    .q-row[data-warn="2"] .q-fill { background: var(--oc-danger); }
    .q-val {
      color: var(--oc-sub);
      white-space: nowrap;
      text-align: right;
      min-width: 72px;
    }
    .perf-wrap {
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px solid var(--oc-border);
    }
    .perf-wrap[hidden] { display: none; }
    .perf-grid {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 3px 2px 4px 18px;
    }
    .perf-bar-row {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 8px;
      margin-bottom: 2px;
    }
    .perf-bar {
      height: 4px;
      border-radius: 999px;
      background: var(--oc-track);
      overflow: hidden;
    }
    .perf-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: var(--oc-ok);
    }
  `;

  function fmtTok(n) {
    if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) return '—';
    if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/, '')}M`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(n >= 1e5 ? 1 : 1).replace(/\.0$/, '')}K`;
    return String(Math.round(n));
  }

  function fmtPct(frac) {
    if (typeof frac !== 'number' || !Number.isFinite(frac)) return '—';
    return `${(Math.max(0, Math.min(1, frac)) * 100).toFixed(1)}%`;
  }

  function fmtEta(ms) {
    if (!(ms > 0) || !Number.isFinite(ms)) return '';
    const s = Math.max(1, Math.round(ms / 1000));
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    return d ? `${d}d${h}h` : h ? `${h}h${m}m` : `${Math.max(1, m)}m`;
  }

  function shortPoolLabel(g) {
    const raw = String(g?.name || g?.id || '').trim();
    if (/argon|wtu/i.test(raw)) return 'Argon';
    if (/claude|anthropic|gpt|openai/i.test(raw)) return 'Claude';
    if (/gemini|google/i.test(raw)) return 'Gemini';
    return raw.slice(0, 12) || 'Pool';
  }

  function classifyGroup(group) {
    const t = String(group?.type || '').toUpperCase();
    const n = String(group?.name || '').trim();
    const low = n.toLowerCase();
    if (t.includes('CHAT_MESSAGES') || low === 'chat messages' || low === 'messages') {
      return { key: 'messages', label: 'Messages', order: 1, colorVar: 'var(--oc-c-msg)' };
    }
    if (t.includes('MCP') || low.includes('mcp')) {
      return { key: 'mcp', label: 'MCP tools', order: 2, colorVar: 'var(--oc-c-mcp)' };
    }
    if (t === 'TOKEN_TYPE_TOOLS' || low === 'tools' || low === 'system tools') {
      return { key: 'tools', label: 'System tools', order: 3, colorVar: 'var(--oc-c-tools)' };
    }
    if (t.includes('SYSTEM_PROMPT') || low === 'system prompt') {
      return { key: 'system', label: 'System prompt', order: 4, colorVar: 'var(--oc-c-sys)' };
    }
    if (t.includes('SKILL') || low === 'skills') {
      return { key: 'skills', label: 'Skills', order: 5, colorVar: 'var(--oc-c-sys)' };
    }
    if (t.includes('PLUGIN') || low === 'plugins') {
      return { key: 'plugins', label: 'Plugins', order: 6, colorVar: 'var(--oc-c-sys)' };
    }
    if (t.includes('RULE') || low === 'rules') {
      return { key: 'rules', label: 'Rules', order: 7, colorVar: 'var(--oc-c-sys)' };
    }
    if (t.includes('SUBAGENT') || low.includes('subagent') || low.includes('agent')) {
      return { key: 'subagents', label: 'Subagents', order: 8, colorVar: 'var(--oc-c-sub)' };
    }
    return { key: low || 'other', label: n || 'Other', order: 9, colorVar: 'var(--oc-c-other)' };
  }

  function mountOverviewContextPanel(opts = {}) {
    const W = opts.win || G;
    const D = opts.doc || W.document;
    if (!D) return null;

    try { W[INSTANCE_KEY]?.destroy?.(); } catch {}

    let destroyed = false;
    let collapsed = false;
    let selectedPoolId = null;
    const openDisclosures = new Set();
    let hostEl = null;
    let sr = null;
    let wrapEl = null;
    let pctEl = null;
    let capEl = null;
    let compactBtn = null;
    let barEl = null;
    let rowsEl = null;
    let discEl = null;
    let quotaSecEl = null;
    let perfSecEl = null;
    let lastSnap = null;
    let pollTimer = null;
    let flashTimer = null;
    let compactTimer = null;
    let mo = null;
    let inFlight = null;
    let lastRenderSig = '';
    const cleanups = [];

    const mk = (tag, attrs, kids) => {
      const el = D.createElement(tag);
      if (attrs) {
        for (const k of Object.keys(attrs)) {
          const v = attrs[k];
          if (v === undefined || v === null) continue;
          if (k === 'text') el.textContent = String(v);
          else if (k === 'cls') el.className = String(v);
          else if (k === 'hidden') el.hidden = Boolean(v);
          else el.setAttribute(k, String(v));
        }
      }
      if (kids) {
        for (const c of kids) if (c) el.appendChild(c);
      }
      return el;
    };

    const isHiddenWindow = () =>
      Boolean(D.hidden || D.documentElement?.getAttribute?.('data-ag-cs-win-blur') === '1');

    const detectThemeAttrs = () => {
      const de = D.documentElement;
      const bodyCls = `${D.body?.getAttribute?.('class') || ''} ${de?.getAttribute?.('class') || ''}`;
      const csTheme = de?.getAttribute?.('data-ag-cs-theme');
      const isLight = csTheme === 'light' || (csTheme !== 'dark' && LIGHT_CLASS_RE.test(bodyCls));
      const pal = de?.getAttribute?.('data-ag-cs-palette') === 'warm' ? 'warm' : 'obsidian';
      const preset = de?.getAttribute?.('data-ag-cs-light-preset') === 'alabaster' || (!isLight ? false : pal === 'warm') ? 'alabaster' : 'crystal';
      return { theme: isLight ? 'light' : 'dark', pal, preset };
    };

    const syncTheme = () => {
      if (!hostEl) return;
      const t = detectThemeAttrs();
      if (hostEl.getAttribute('data-theme') !== t.theme) hostEl.setAttribute('data-theme', t.theme);
      if (hostEl.getAttribute('data-pal') !== t.pal) hostEl.setAttribute('data-pal', t.pal);
      if (hostEl.getAttribute('data-preset') !== t.preset) hostEl.setAttribute('data-preset', t.preset);
    };

    const findOverviewContainer = () => {
      const ov = D.querySelector?.('[data-testid="overview-panel"]');
      if (!ov || ov.isConnected === false) return null;
      const list = ov.querySelector?.('.divide-y') || ov.children?.[1] || ov;
      return list && list.isConnected !== false ? list : null;
    };

    let markedOvHost = null;
    const syncOverviewHostOpen = (isOpen) => {
      const ovHost = D.querySelector?.('[data-testid="overview-panel-host"]');
      if (markedOvHost && markedOvHost !== ovHost) {
        try {
          markedOvHost.removeAttribute('data-ag-ov-open');
          markedOvHost.style?.removeProperty?.('--ag-ov-w');
        } catch {}
        markedOvHost = null;
      }
      if (!ovHost) return;
      const gutter = ovHost.querySelector?.('[data-testid="overview-panel-host-gutter"]');
      const active = Boolean(isOpen && gutter && !gutter.hidden && !gutter.hasAttribute?.('data-ending-style'));
      if (active) {
        try {
          const hr = ovHost.getBoundingClientRect?.();
          const gr = gutter.getBoundingClientRect?.();
          if (hr && gr && gr.width >= 180 && hr.right > gr.left) {
            const w = Math.max(220, Math.min(480, Math.round(hr.right - gr.left)));
            const val = `${w}px`;
            if (ovHost.style?.getPropertyValue?.('--ag-ov-w') !== val) ovHost.style?.setProperty?.('--ag-ov-w', val);
          }
          if (ovHost.getAttribute?.('data-ag-ov-open') !== '1') ovHost.setAttribute('data-ag-ov-open', '1');
          markedOvHost = ovHost;
        } catch {}
      } else {
        try {
          if (ovHost.hasAttribute?.('data-ag-ov-open')) ovHost.removeAttribute('data-ag-ov-open');
          ovHost.style?.removeProperty?.('--ag-ov-w');
        } catch {}
        if (markedOvHost === ovHost) markedOvHost = null;
      }
    };

    const resolveConversationId = () => {
      try {
        const cv = D.querySelector?.('[data-testid="conversation-view"]');
        const cid =
          cv?.closest?.('[data-cascade-id]')?.getAttribute?.('data-cascade-id') ||
          cv?.querySelector?.('[data-cascade-id]')?.getAttribute?.('data-cascade-id') ||
          D.querySelector?.('[data-cascade-id]')?.getAttribute?.('data-cascade-id') ||
          '';
        if (cid && GUID_RE.test(cid)) return cid;
        const m = String(W.location?.pathname || '').match(/\/c\/([\da-f-]{36})/i);
        if (m && m[1]) return m[1];
      } catch {}
      return null;
    };

    const insertCompactCommand = () => {
      const edSel = '[data-lexical-editor="true"],[contenteditable="true"],textarea';
      const ed = D.querySelector?.('[data-testid="conversation-view"] ' + edSel) || D.querySelector?.(edSel);
      let ok = false;
      if (ed) {
        try {
          ed.focus?.();
          if (/TEXT|INP/.test(ed.tagName)) {
            ed.value = '/compact';
            ed.dispatchEvent?.(new (W.Event || Event)('input', { bubbles: true }));
            ok = true;
          } else if (D.execCommand?.('insertText', false, '/compact')) {
            ok = true;
          } else {
            ed.textContent = '/compact';
            ok = true;
          }
        } catch {}
      }
      try { W.navigator?.clipboard?.writeText?.('/compact'); } catch {}
      if (compactBtn) {
        if (compactTimer) clearTimeout(compactTimer);
        compactBtn.textContent = ok ? '✓ Inserted' : '✓ Copied';
        compactTimer = setTimeout(() => {
          compactTimer = null;
          if (compactBtn && !destroyed) compactBtn.textContent = '/compact';
        }, 1400);
        compactTimer?.unref?.();
      }
    };

    const buildDom = () => {
      hostEl = mk('section', { id: HOST_ID, [HOST_ATTR]: '1' });
      sr = hostEl.attachShadow({ mode: 'open' });
      sr.appendChild(mk('style', { text: SHADOW_CSS }));

      compactBtn = mk('button', { type: 'button', cls: 'compact-btn', text: '/compact', hidden: true, title: 'Insert /compact' });
      compactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        insertCompactCommand();
      });

      const chevEl = mk('span', { cls: 'chev', text: '▾', 'aria-hidden': 'true' });
      const headBtn = mk('button', { type: 'button', cls: 'sec-head', 'aria-expanded': 'true' }, [
        mk('span', { cls: 'sec-title', text: 'Context' }),
        mk('span', { cls: 'sec-acts' }, [compactBtn, chevEl]),
      ]);
      headBtn.addEventListener('click', () => {
        collapsed = !collapsed;
        wrapEl.setAttribute('data-collapsed', collapsed ? '1' : '0');
        headBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });

      pctEl = mk('span', { cls: 'pct', text: '—' });
      capEl = mk('span', { cls: 'cap', text: '—' });
      barEl = mk('div', { cls: 'bar', role: 'progressbar' });
      rowsEl = mk('div', { cls: 'rows' });
      discEl = mk('div', { cls: 'disclosures', hidden: true });
      quotaSecEl = mk('div', { cls: 'subsec', hidden: true });
      perfSecEl = mk('div', { cls: 'perf-wrap', hidden: true });

      const bodyEl = mk('div', { cls: 'body' }, [
        mk('div', { cls: 'summary' }, [pctEl, capEl]),
        barEl,
        rowsEl,
        discEl,
        quotaSecEl,
        perfSecEl,
      ]);

      wrapEl = mk('div', { cls: 'wrap', 'data-collapsed': collapsed ? '1' : '0' }, [headBtn, bodyEl]);
      sr.appendChild(wrapEl);
      syncTheme();
    };

    const setHoverKey = (key) => {
      if (!barEl) return;
      if (!key) {
        barEl.removeAttribute('data-hover');
        for (const s of barEl.children) s.removeAttribute('data-hi');
        return;
      }
      barEl.setAttribute('data-hover', key);
      for (const s of barEl.children) {
        if (s.getAttribute('data-key') === key) s.setAttribute('data-hi', '1');
        else s.removeAttribute('data-hi');
      }
    };

    const pickQuotaGroup = (groups, modelLabel) => {
      if (!groups.length) return null;
      if (selectedPoolId) {
        const manual = groups.find((g) => (g?.id || g?.name) === selectedPoolId);
        if (manual) return manual;
      }
      const isClaude = /claude|anthropic|sonnet|opus|haiku|gpt/i.test(modelLabel || '');
      const isArgon = /argon/i.test(modelLabel || '');
      const match = (re) => groups.find((g) => re.test(`${g?.id || ''} ${g?.name || ''}`));
      if (isArgon) return match(/argon|wtu/i) || groups[0];
      if (isClaude) return match(/claude|anthropic|gpt|openai/i) || groups[0];
      return match(/gemini|google/i) || groups[0];
    };

    const buildRowsData = (snap) => {
      const sp = snap?.speed || null;
      const cx = sp?.context || null;
      const maxTokens = cx?.maxTokens > 0 ? cx.maxTokens : 512000;
      const usedTokens = typeof cx?.usedTokens === 'number' && Number.isFinite(cx.usedTokens)
        ? cx.usedTokens
        : typeof cx?.usedFraction === 'number' && Number.isFinite(cx.usedFraction)
          ? Math.round(cx.usedFraction * maxTokens)
          : null;
      const usedFrac = usedTokens !== null ? Math.max(0, Math.min(1, usedTokens / maxTokens)) : 0;

      const rawGroups = Array.isArray(cx?.breakdown?.groups) ? cx.breakdown.groups : null;
      const categories = [];
      if (rawGroups && rawGroups.length > 0) {
        const merged = new Map();
        for (const g of rawGroups) {
          if (!g || !(g.numTokens > 0)) continue;
          const meta = classifyGroup(g);
          const prev = merged.get(meta.key);
          if (prev) {
            prev.tokens += g.numTokens;
            prev.childCount += Number(g.childCount || 0);
            if (Array.isArray(g.children)) prev.children.push(...g.children);
          } else {
            merged.set(meta.key, {
              key: meta.key,
              label: meta.label,
              order: meta.order,
              color: meta.colorVar,
              tokens: g.numTokens,
              childCount: Number(g.childCount || (Array.isArray(g.children) ? g.children.length : 0)),
              children: Array.isArray(g.children) ? g.children.slice() : [],
            });
          }
        }
        categories.push(...[...merged.values()].sort((a, b) => a.order - b.order));
      } else if (usedTokens !== null && usedTokens > 0) {
        const ratios = G.__agCsPulseVialBridge?.computeLayerRatios?.(usedFrac, maxTokens, sp) || [usedFrac * 0.1, usedFrac * 0.65, usedFrac * 0.25];
        const parts = [
          { key: 'messages', label: 'Messages', color: 'var(--oc-c-msg)', tokens: Math.round(ratios[1] * maxTokens) },
          { key: 'tools', label: 'System tools', color: 'var(--oc-c-tools)', tokens: Math.round(ratios[2] * maxTokens) },
          { key: 'system', label: 'System & Rules', color: 'var(--oc-c-sys)', tokens: Math.round(ratios[0] * maxTokens) },
        ];
        for (const p of parts) {
          if (p.tokens > 0) categories.push({ ...p, childCount: 0, children: [] });
        }
      }

      const usableGroups = (Array.isArray(snap?.groups) ? snap.groups : []).filter(
        (g) => g?.windows && ((g.windows['5h'] && g.windows['5h'].available !== false && typeof g.windows['5h'].remaining === 'number') ||
          (g.windows.weekly && g.windows.weekly.available !== false && typeof g.windows.weekly.remaining === 'number'))
      );

      const freeTokens = usedTokens !== null ? Math.max(0, maxTokens - usedTokens) : maxTokens;
      return {
        maxTokens,
        usedTokens,
        usedFrac,
        freeTokens,
        categories,
        model: cx?.model || sp?.model || '',
        groups: usableGroups,
        sp,
      };
    };

    const renderQuotaSection = (data) => {
      while (quotaSecEl.firstChild) quotaSecEl.firstChild.remove();
      const qGroup = pickQuotaGroup(data.groups, data.model);
      const qWindows = qGroup
        ? [['5h', qGroup.windows?.['5h']], ['weekly', qGroup.windows?.weekly]].filter(
            ([, b]) => b && b.available !== false && typeof b.remaining === 'number'
          )
        : [];
      if (!qWindows.length) {
        quotaSecEl.hidden = true;
        return;
      }
      quotaSecEl.hidden = false;

      let rightCtrl = null;
      if (data.groups.length > 1) {
        const tabs = mk('div', { cls: 'q-tabs', role: 'tablist' });
        for (const g of data.groups.slice(0, 3)) {
          const gid = g.id || g.name;
          const active = g === qGroup;
          const tab = mk('button', {
            type: 'button',
            cls: 'q-tab',
            text: shortPoolLabel(g),
            'aria-pressed': active ? 'true' : 'false',
          });
          tab.addEventListener('click', () => {
            selectedPoolId = gid;
            lastRenderSig = '';
            render(lastSnap);
          });
          tabs.appendChild(tab);
        }
        rightCtrl = tabs;
      } else {
        rightCtrl = mk('span', { cls: 'sub-note', text: qGroup?.name || '' });
      }

      quotaSecEl.appendChild(
        mk('div', { cls: 'sub-head' }, [
          mk('span', { cls: 'sub-title', text: 'Quota' }),
          rightCtrl,
        ])
      );

      const qRows = mk('div', { cls: 'q-rows' });
      for (const [wk, b] of qWindows) {
        const remPct = Math.max(0, Math.min(100, b.remaining * 100));
        const eta = b.resetAt ? fmtEta(Date.parse(b.resetAt) - Date.now()) : '';
        const warnLvl = b.remaining <= 0.15 ? '2' : b.remaining <= 0.35 ? '1' : '0';
        const fill = mk('div', { cls: 'q-fill' });
        fill.style.width = `${remPct.toFixed(1)}%`;
        qRows.appendChild(
          mk('div', { cls: 'q-row', 'data-warn': warnLvl }, [
            mk('span', { cls: 'q-lbl', text: wk === 'weekly' ? 'Weekly' : '5h' }),
            mk('div', { cls: 'q-bar' }, [fill]),
            mk('span', { cls: 'q-val', text: `${Math.round(remPct)}%${eta ? ` · ${eta}` : ''}` }),
          ])
        );
      }
      quotaSecEl.appendChild(qRows);
    };

    const renderPerfSection = (data) => {
      while (perfSecEl.firstChild) perfSecEl.firstChild.remove();
      const sp = data.sp;
      const cache = sp?.cache || null;
      const hitRate = typeof cache?.hitRate === 'number' && Number.isFinite(cache.hitRate) ? cache.hitRate : null;
      const tps = typeof sp?.tps === 'number' && Number.isFinite(sp.tps) && sp.tps > 0 ? sp.tps : null;
      const latestTps = typeof sp?.latestTps === 'number' && Number.isFinite(sp.latestTps) && sp.latestTps > 0 ? sp.latestTps : null;
      const ttft = typeof sp?.ttftSeconds === 'number' && Number.isFinite(sp.ttftSeconds) && sp.ttftSeconds > 0 ? sp.ttftSeconds : null;

      if (hitRate === null && tps === null && ttft === null) {
        perfSecEl.hidden = true;
        return;
      }
      perfSecEl.hidden = false;

      const summaryParts = [];
      if (hitRate !== null) summaryParts.push(`${Math.round(hitRate * 100)}% hit`);
      if (tps !== null) summaryParts.push(`${tps.toFixed(tps >= 100 ? 0 : 1)} t/s`);
      else if (ttft !== null) summaryParts.push(`${ttft.toFixed(1)}s TTFT`);

      const isOpen = openDisclosures.has('__perf');
      const btn = mk('button', { type: 'button', cls: 'disc-btn' }, [
        mk('span', { cls: 'disc-arr', text: '›' }),
        mk('span', { cls: 'disc-name', text: 'Cache & Speed' }),
        mk('span', { cls: 'disc-cnt', text: summaryParts.join(' · ') || '—' }),
      ]);

      const grid = mk('div', { cls: 'perf-grid' });
      if (hitRate !== null) {
        const hitPct = Math.max(0, Math.min(100, hitRate * 100));
        const fill = mk('div', { cls: 'perf-bar-fill' });
        fill.style.width = `${hitPct.toFixed(1)}%`;
        grid.appendChild(
          mk('div', { cls: 'perf-bar-row' }, [
            mk('div', { cls: 'perf-bar' }, [fill]),
            mk('span', { cls: 'child-tok', text: `${hitPct.toFixed(1)}%` }),
          ])
        );
        if (typeof cache?.cachedTokens === 'number') {
          grid.appendChild(
            mk('div', { cls: 'child-row' }, [
              mk('span', { cls: 'child-name', text: 'Cached / Uncached' }),
              mk('span', { cls: 'child-tok', text: `${fmtTok(cache.cachedTokens)} / ${fmtTok(cache.uncachedTokens ?? 0)}` }),
            ])
          );
        }
        if (typeof cache?.cacheWriteTokens === 'number' && cache.cacheWriteTokens > 0) {
          grid.appendChild(
            mk('div', { cls: 'child-row' }, [
              mk('span', { cls: 'child-name', text: 'Cache write' }),
              mk('span', { cls: 'child-tok', text: fmtTok(cache.cacheWriteTokens) }),
            ])
          );
        }
      }
      if (tps !== null) {
        grid.appendChild(
          mk('div', { cls: 'child-row' }, [
            mk('span', { cls: 'child-name', text: 'Throughput (avg / latest)' }),
            mk('span', { cls: 'child-tok', text: `${tps.toFixed(1)}${latestTps !== null ? ` / ${latestTps.toFixed(1)}` : ''} tok/s` }),
          ])
        );
      }
      if (ttft !== null) {
        grid.appendChild(
          mk('div', { cls: 'child-row' }, [
            mk('span', { cls: 'child-name', text: 'TTFT' }),
            mk('span', { cls: 'child-tok', text: `${ttft.toFixed(2)}s` }),
          ])
        );
      }
      const outTok = sp?.tokens?.outputTokens ?? sp?.counts?.output ?? null;
      const rounds = sp?.rounds ?? null;
      if (typeof outTok === 'number' && outTok > 0) {
        const subCnt = Array.isArray(sp?.delegatedConversations) ? sp.delegatedConversations.length : 0;
        const suffix = `${rounds ? ` · ${rounds}r` : ''}${subCnt > 0 ? ` · ${subCnt} sub` : ''}`;
        grid.appendChild(
          mk('div', { cls: 'child-row' }, [
            mk('span', { cls: 'child-name', text: 'Output tokens' }),
            mk('span', { cls: 'child-tok', text: `${fmtTok(outTok)}${suffix}` }),
          ])
        );
      }

      const listWrap = mk('div', { cls: 'disc-list' }, [grid]);
      const box = mk('div', { cls: 'disc', 'data-open': isOpen ? '1' : '0' }, [btn, listWrap]);
      btn.addEventListener('click', () => {
        if (openDisclosures.has('__perf')) openDisclosures.delete('__perf');
        else openDisclosures.add('__perf');
        box.setAttribute('data-open', openDisclosures.has('__perf') ? '1' : '0');
      });
      perfSecEl.appendChild(box);
    };

    const render = (snap) => {
      if (destroyed || !sr || !hostEl || hostEl.isConnected === false) return;
      syncTheme();
      const data = buildRowsData(snap);
      const sig = JSON.stringify([
        data.usedTokens,
        data.maxTokens,
        data.categories.map((c) => [c.key, c.tokens, c.childCount]),
        [...openDisclosures].sort(),
        selectedPoolId,
        data.groups.map((g) => [g?.id, g?.windows?.['5h']?.remaining, g?.windows?.weekly?.remaining]),
        data.sp?.cache?.hitRate ?? null,
        data.sp?.cache?.cachedTokens ?? null,
        data.sp?.tps ?? null,
        data.sp?.ttftSeconds ?? null,
      ]);
      if (sig === lastRenderSig) return;
      lastRenderSig = sig;

      const pctInt = Math.round(data.usedFrac * 100);
      pctEl.textContent = data.usedTokens !== null ? `${pctInt}% used` : 'Context';
      pctEl.setAttribute('data-warn', data.usedFrac >= 0.85 ? '1' : '0');
      capEl.textContent = data.usedTokens !== null ? `${fmtTok(data.usedTokens)} / ${fmtTok(data.maxTokens)}` : `— / ${fmtTok(data.maxTokens)}`;
      compactBtn.hidden = !(data.usedFrac >= 0.8);

      // Multi-color flat segmented bar
      while (barEl.firstChild) barEl.firstChild.remove();
      for (const cat of data.categories) {
        const wPct = Math.max(0, Math.min(100, (cat.tokens / data.maxTokens) * 100));
        if (wPct <= 0.02) continue;
        const seg = mk('span', { cls: 'seg', 'data-key': cat.key });
        seg.style.width = `${wPct.toFixed(2)}%`;
        seg.style.background = cat.color;
        barEl.appendChild(seg);
      }

      // 3-column breakdown table
      while (rowsEl.firstChild) rowsEl.firstChild.remove();
      for (const cat of data.categories) {
        const hasDisc = Array.isArray(cat.children) && cat.children.length > 1;
        const sw = mk('span', { cls: 'sw' });
        sw.style.background = cat.color;
        const row = mk(
          'div',
          { cls: 'row', 'data-key': cat.key, 'data-dotted': hasDisc ? '1' : '0', 'data-clickable': hasDisc ? '1' : '0' },
          [
            sw,
            mk('span', { cls: 'lbl' }, [mk('span', { cls: 'lbl-text', text: cat.label })]),
            mk('span', { cls: 'tok', text: fmtTok(cat.tokens) }),
            mk('span', { cls: 'share', text: fmtPct(cat.tokens / data.maxTokens) }),
          ]
        );
        row.addEventListener('pointerenter', () => setHoverKey(cat.key));
        row.addEventListener('pointerleave', () => setHoverKey(null));
        if (hasDisc) {
          row.addEventListener('click', () => {
            if (openDisclosures.has(cat.key)) openDisclosures.delete(cat.key);
            else openDisclosures.add(cat.key);
            lastRenderSig = '';
            render(lastSnap);
          });
        }
        rowsEl.appendChild(row);
      }

      // Free space row (always shown, matching Claude Code)
      if (data.usedTokens !== null) {
        const freeSw = mk('span', { cls: 'sw' });
        freeSw.style.background = 'var(--oc-free)';
        rowsEl.appendChild(
          mk('div', { cls: 'row', 'data-free': '1' }, [
            freeSw,
            mk('span', { cls: 'lbl' }, [mk('span', { cls: 'lbl-text', text: 'Free space' })]),
            mk('span', { cls: 'tok', text: fmtTok(data.freeTokens) }),
            mk('span', { cls: 'share', text: fmtPct(data.freeTokens / data.maxTokens) }),
          ])
        );
      }

      // Multi-item breakdown disclosure rows
      while (discEl.firstChild) discEl.firstChild.remove();
      const discItems = data.categories.filter((c) => Array.isArray(c.children) && c.children.length > 1);
      if (!discItems.length) {
        discEl.hidden = true;
      } else {
        discEl.hidden = false;
        for (const cat of discItems) {
          const isOpen = openDisclosures.has(cat.key);
          const btn = mk('button', { type: 'button', cls: 'disc-btn' }, [
            mk('span', { cls: 'disc-arr', text: '›' }),
            mk('span', { cls: 'disc-name', text: cat.label }),
            mk('span', { cls: 'disc-cnt', text: String(cat.childCount || cat.children.length) }),
          ]);
          const list = mk(
            'div',
            { cls: 'disc-list' },
            cat.children.map((ch) =>
              mk('div', { cls: 'child-row' }, [
                mk('span', { cls: 'child-name', text: ch.name, title: ch.name }),
                mk('span', { cls: 'child-tok', text: fmtTok(ch.numTokens) }),
              ])
            )
          );
          const box = mk('div', { cls: 'disc', 'data-open': isOpen ? '1' : '0' }, [btn, list]);
          btn.addEventListener('click', () => {
            if (openDisclosures.has(cat.key)) openDisclosures.delete(cat.key);
            else openDisclosures.add(cat.key);
            box.setAttribute('data-open', openDisclosures.has(cat.key) ? '1' : '0');
          });
          discEl.appendChild(box);
        }
      }

      // Unified Quota & Cache/Speed blocks (replaces bottom composer telemetry bar)
      renderQuotaSection(data);
      renderPerfSection(data);
    };

    const ensureMounted = () => {
      if (destroyed) return false;
      const target = findOverviewContainer();
      syncOverviewHostOpen(Boolean(target));
      if (D.documentElement?.getAttribute?.('data-ag-cs-telemetry') === 'off') {
        if (hostEl?.isConnected) hostEl.remove();
        return false;
      }
      if (!target) return false;
      if (!hostEl) buildDom();
      if (hostEl.parentElement !== target) {
        const orphan = target.querySelector?.('#' + HOST_ID);
        if (orphan && orphan !== hostEl) orphan.remove();
        target.appendChild(hostEl);
      }
      syncTheme();
      if (lastSnap) render(lastSnap);
      return true;
    };

    const fetchMetrics = async () => {
      if (destroyed || isHiddenWindow()) return null;
      if (inFlight) return inFlight;
      const cid = resolveConversationId();
      const input = { conversationId: cid, force: false };
      inFlight = (async () => {
        let res = null;
        try {
          if (typeof W.__agPrismMetricsBridge?.getMetrics === 'function') {
            res = await W.__agPrismMetricsBridge.getMetrics(input);
          } else if (typeof W.agPulseHost?.getMetrics === 'function') {
            res = await W.agPulseHost.getMetrics(input);
          }
        } catch {}
        if (!res && typeof W.__agPrismMetricsBridge?.getLatestSnapshot === 'function') {
          try { res = W.__agPrismMetricsBridge.getLatestSnapshot(); } catch {}
        }
        inFlight = null;
        if (res && !destroyed) {
          lastSnap = res;
          if (ensureMounted()) render(res);
        }
        return res;
      })();
      return inFlight;
    };

    const schedulePoll = () => {
      if (pollTimer) { clearTimeout(pollTimer); pollTimer = null; }
      if (destroyed || isHiddenWindow() || !findOverviewContainer()) return;
      pollTimer = setTimeout(async () => {
        pollTimer = null;
        if (!destroyed && !isHiddenWindow() && findOverviewContainer()) {
          await fetchMetrics();
          schedulePoll();
        }
      }, 4000);
      pollTimer?.unref?.();
    };

    const sync = () => {
      if (destroyed) return false;
      const mounted = ensureMounted();
      if (mounted) {
        void fetchMetrics();
        schedulePoll();
      } else if (pollTimer) {
        clearTimeout(pollTimer);
        pollTimer = null;
      }
      return mounted;
    };

    const flashFocus = () => {
      if (!wrapEl) return;
      collapsed = false;
      wrapEl.setAttribute('data-collapsed', '0');
      try { hostEl?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }); } catch {}
      wrapEl.setAttribute('data-flash', '1');
      if (flashTimer) clearTimeout(flashTimer);
      flashTimer = setTimeout(() => {
        flashTimer = null;
        wrapEl?.removeAttribute?.('data-flash');
      }, 650);
      flashTimer?.unref?.();
    };

    const openFromChip = () => {
      if (destroyed) return false;
      if (ensureMounted()) {
        flashFocus();
        void fetchMetrics();
        schedulePoll();
        return true;
      }
      const toggleBtn = D.querySelector?.('[data-testid="toggle-overview-panel"]');
      if (!toggleBtn) return false;
      try { toggleBtn.click(); } catch { return false; }
      const retry = (attempts) => {
        if (destroyed) return;
        if (ensureMounted()) {
          flashFocus();
          void fetchMetrics();
          schedulePoll();
          return;
        }
        if (attempts > 0) setTimeout(() => retry(attempts - 1), 60);
      };
      setTimeout(() => retry(6), 40);
      return true;
    };

    if (typeof W.MutationObserver === 'function') {
      let mutRaf = 0;
      mo = new W.MutationObserver(() => {
        if (destroyed || mutRaf) return;
        const run = () => {
          mutRaf = 0;
          if (destroyed) return;
          const hadHost = Boolean(hostEl?.isConnected);
          const nowMounted = ensureMounted();
          if (nowMounted && !hadHost) {
            void fetchMetrics();
            schedulePoll();
          } else if (!nowMounted && pollTimer) {
            clearTimeout(pollTimer);
            pollTimer = null;
          }
        };
        if (typeof W.requestAnimationFrame === 'function') mutRaf = W.requestAnimationFrame(run);
        else run();
      });
      try {
        mo.observe(D.documentElement, { attributes: true, attributeFilter: ['data-ag-cs-theme', 'data-ag-cs-palette', 'data-ag-cs-light-preset', 'data-ag-cs-telemetry', 'data-ag-cs-win-blur', 'class'] });
        if (D.body) mo.observe(D.body, { childList: true, subtree: true });
      } catch {}
    }

    const onVis = () => {
      if (destroyed) return;
      if (isHiddenWindow()) {
        if (pollTimer) { clearTimeout(pollTimer); pollTimer = null; }
      } else if (ensureMounted()) {
        void fetchMetrics();
        schedulePoll();
      }
    };
    const addL = (t, ev, fn) => {
      if (t?.addEventListener) {
        t.addEventListener(ev, fn);
        cleanups.push(() => t.removeEventListener(ev, fn));
      }
    };
    addL(D, 'visibilitychange', onVis);
    addL(W, 'focus', onVis);
    addL(W, 'blur', onVis);

    const api = {
      sync,
      openFromChip,
      ingest(snap) {
        if (!snap || destroyed) return;
        lastSnap = snap;
        if (ensureMounted()) render(snap);
      },
      getDebugState() {
        return {
          mounted: Boolean(hostEl?.isConnected),
          collapsed,
          hasBreakdown: Boolean(lastSnap?.speed?.context?.breakdown?.groups?.length),
          usedTokens: lastSnap?.speed?.context?.usedTokens ?? null,
          maxTokens: lastSnap?.speed?.context?.maxTokens ?? null,
          quotaPoolsCount: Array.isArray(lastSnap?.groups) ? lastSnap.groups.length : 0,
          cacheHitRate: lastSnap?.speed?.cache?.hitRate ?? null,
          tps: lastSnap?.speed?.tps ?? null,
        };
      },
      destroy() {
        if (destroyed) return;
        destroyed = true;
        if (pollTimer) { clearTimeout(pollTimer); pollTimer = null; }
        if (flashTimer) { clearTimeout(flashTimer); flashTimer = null; }
        if (compactTimer) { clearTimeout(compactTimer); compactTimer = null; }
        try { mo?.disconnect?.(); } catch {}
        mo = null;
        while (cleanups.length) {
          try { cleanups.pop()(); } catch {}
        }
        try { hostEl?.remove?.(); } catch {}
        syncOverviewHostOpen(false);
        hostEl = sr = wrapEl = null;
        if (W[INSTANCE_KEY] === api) delete W[INSTANCE_KEY];
      },
    };

    W[INSTANCE_KEY] = api;
    sync();
    return api;
  }

  return {
    HOST_ID,
    mountOverviewContextPanel,
    classifyGroup,
  };
});
