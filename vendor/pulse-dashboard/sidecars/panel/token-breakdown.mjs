// Sanitized projection for Antigravity contextWindowMetadata.tokenBreakdown (numeric/structural only; strips chat message children).
export function projectTokenBreakdown(tb, numFn = (v) => { const n = Number(v); return Number.isSafeInteger(n) && n >= 0 ? n : undefined; }) {
  if (!tb || typeof tb !== 'object' || !Array.isArray(tb.groups) || !tb.groups.length) return undefined;
  const groups = [];
  for (let j = 0; j < tb.groups.length && groups.length < 16; j += 1) {
    const g = tb.groups[j];
    if (!g || typeof g !== 'object') continue;
    const numTokens = numFn(g.numTokens);
    if (numTokens === undefined || numTokens < 0) continue;
    const name = typeof g.name === 'string' ? g.name.slice(0, 64) : '';
    const type = typeof g.type === 'string' ? g.type.slice(0, 48) : '';
    const rawCh = Array.isArray(g.children) ? g.children : null;
    const cc = numFn(g.childCount);
    const childCount = cc !== undefined && cc >= 0 ? cc : (rawCh ? rawCh.length : 0);
    const isChat = /CHAT_MESSAGES/i.test(type) || /^chat\s*messages$/i.test(name);
    let children;
    if (!isChat && rawCh && rawCh.length > 0 && rawCh.length <= 64) {
      children = [];
      for (let k = 0; k < rawCh.length; k += 1) {
        const c = rawCh[k];
        const ct = numFn(c && c.numTokens);
        if (c && typeof c.name === 'string' && ct !== undefined && ct > 0) children.push({ name: c.name.slice(0, 64), numTokens: ct });
      }
      children.sort((a, b) => b.numTokens - a.numTokens);
      if (children.length > 32) children.length = 32;
    }
    groups.push({ name, type, numTokens, childCount, ...(children && children.length ? { children } : {}) });
  }
  if (!groups.length) return undefined;
  const tot = numFn(tb.totalTokens);
  return { totalTokens: tot !== undefined && tot >= 0 ? tot : groups.reduce((s, x) => s + x.numTokens, 0), groups };
}

export function findLastBreakdownIndex(rawGms) {
  if (!Array.isArray(rawGms)) return -1;
  for (let i = rawGms.length - 1; i >= 0; i -= 1) {
    const g = rawGms[i];
    const cm = g && ((g.metadata && g.metadata.case === 'chatModel' && g.metadata.value) || g.chatModel);
    if (cm && cm.chatStartMetadata && cm.chatStartMetadata.contextWindowMetadata && cm.chatStartMetadata.contextWindowMetadata.tokenBreakdown) return i;
  }
  return -1;
}

export const RENDERER_TB_HELPERS_SRC = `const projectTb=(tb)=>((${projectTokenBreakdown.toString()})(tb,numVal));const lastTbIdx=(${findLastBreakdownIndex.toString()})(rawGms);`;
