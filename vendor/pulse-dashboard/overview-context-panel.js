(function(r,f){if(typeof module==='object'&&module.exports)module.exports=f(r);else r.__agPrismOverviewContextMod=f(r);})(typeof globalThis!=='undefined'?globalThis:window,function(G){'use strict';
const HOST_ID='ag-prism-overview-context',HA='data-ag-prism-ov-ctx',IK='__agPrismOverviewContext',GR=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,LR=/(?:^|\s)(?:theme-light|light-theme|light)(?:\s|$)/;
const ICO={
  ctx:['M12 2L2 7l10 5 10-5-10-5z','M2 12l10 5 10-5','M2 17l10 5 10-5'],
  quota:['M12 14l4-4','M3.34 19a10 10 0 1 1 17.32 0'],
  perf:['M13 2L3 14h9l-1 8 10-12h-9l1-8z'],
  chev:['M6 9l6 6 6-6'],
};
const CSS=':host{display:block;width:100%;box-sizing:border-box;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums;--f:#f4f4f5;--s:#a1a1aa;--m:#71717a;--b:rgba(255,255,255,.08);--t:rgba(255,255,255,.075);--fr:rgba(255,255,255,.14);--h:rgba(255,255,255,.055);--p:#262830;--pb:rgba(255,255,255,.1);--d:rgba(161,161,170,.48);--w:#f59e0b;--e:#f87171;--o:#34d399;--cm:#3b82f6;--cp:#f97316;--ct:#10b981;--cs:#71717a;--cu:#8b5cf6;--co:#94a3b8;--fl:rgba(59,130,246,.2)}'
+':host([data-theme="light"]){--f:#18181b;--s:#52525b;--m:#71717a;--b:rgba(15,23,42,.08);--t:rgba(15,23,42,.05);--fr:#e5e7eb;--h:rgba(15,23,42,.045);--p:#ffffff;--pb:rgba(15,23,42,.09);--d:rgba(113,113,122,.58);--w:#d97706;--e:#dc2626;--o:#059669;--cm:#2563eb;--cp:#ea580c;--ct:#059669;--cu:#7c3aed;--fl:rgba(37,99,235,.12)}'
+':host([data-theme="light"][data-preset="alabaster"]){--f:#1c1917;--s:#57534e;--m:#78716c;--b:rgba(42,32,20,.09);--t:rgba(42,32,20,.055);--fr:#e4dfd5;--h:rgba(42,32,20,.045);--p:#ffffff;--pb:rgba(42,32,20,.1)}'
+':host(:not([data-theme="light"])[data-pal="warm"]){--f:#f2ede4;--s:#a89f91;--m:#827a6f;--b:rgba(245,239,230,.08);--t:rgba(245,239,230,.075);--fr:rgba(245,239,230,.14);--h:rgba(245,239,230,.055);--p:#2a2723;--pb:rgba(245,239,230,.11)}'
+'*,*::before,*::after{box-sizing:border-box}.root{display:flex;flex-direction:column}'
+'.sec{padding:6px 8px 8px;transition:background-color .24s ease}.sec+.sec{border-top:1px solid var(--b)}.sec[data-flash="1"]{background-color:var(--fl);border-radius:8px}.sec[hidden]{display:none}'
+'.sec-head{display:flex;align-items:center;gap:7px;width:100%;min-height:28px;padding:4px 6px;border:0;border-radius:7px;background:0 0;color:var(--f);cursor:pointer;user-select:none;text-align:left;transition:background-color .11s ease}.sec-head:hover{background:var(--h)}'
+'.sec-ico{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;flex:none;color:var(--s);transition:color .11s ease}.sec-head:hover .sec-ico{color:var(--f)}.sec-ico svg,.chev svg{display:block}'
+'.sec-title{font-size:12.5px;font-weight:500;line-height:1.3;white-space:nowrap}.sec-acts{display:inline-flex;align-items:center;gap:6px;margin-left:auto;min-width:0}'
+'.sec-meta{font-size:11px;color:var(--m);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sec[data-sec="ctx"][data-collapsed="0"] .sec-meta,.sec[data-sec="quota"][data-collapsed="0"] .sec-meta{display:none}'
+'.compact-btn{height:19px;padding:0 7px;border-radius:6px;border:1px solid rgba(245,158,11,.38);background:rgba(245,158,11,.1);color:var(--w);font:500 10px/1 inherit;cursor:pointer}.compact-btn:hover{background:rgba(245,158,11,.18)}.compact-btn[hidden],.disclosures[hidden],.sec[data-collapsed="1"] .sec-body{display:none}'
+'.chev{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;flex:none;color:var(--m);transition:transform .14s ease,color .11s ease}.sec-head:hover .chev{color:var(--s)}.sec[data-collapsed="1"] .chev{transform:rotate(-90deg)}'
+'.sec-body{padding:4px 6px 2px}'
+'.summary{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:6px}.pct{font-size:13px;font-weight:500;color:var(--f);line-height:1.3}.pct[data-warn="1"]{color:var(--w)}.cap{font-size:12px;color:var(--m);line-height:1.3;white-space:nowrap}'
+'.bar{display:flex;align-items:stretch;gap:1.5px;width:100%;height:5px;border-radius:999px;background:var(--t);overflow:hidden;margin-bottom:9px}.seg{height:100%;min-width:2.5px;border-radius:999px;transition:opacity .12s ease,width .18s cubic-bezier(.22,1,.36,1)}.bar[data-hover] .seg{opacity:.25}.bar[data-hover] .seg[data-hi="1"]{opacity:1}'
+'.rows{display:flex;flex-direction:column;gap:1px}.row{display:grid;grid-template-columns:10px minmax(0,1fr) auto 40px;align-items:center;gap:8px;padding:2.5px 4px;margin:0 -4px;border-radius:5px;font-size:12px;line-height:1.35;transition:background-color .11s ease}.row:hover{background:var(--h)}.row[data-clickable="1"]{cursor:pointer}'
+'.sw{width:8px;height:8px;border-radius:2px;flex:none}.lbl{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--s)}.lbl-text{display:inline}.row[data-dotted="1"] .lbl-text{border-bottom:1px dotted var(--d);padding-bottom:1px}'
+'.tok{font-size:11.5px;color:var(--m);text-align:right;white-space:nowrap}.share{font-size:11.5px;font-weight:500;color:var(--f);text-align:right;white-space:nowrap}.row[data-free="1"] .share{color:var(--s);font-weight:400}'
+'.disclosures{margin-top:7px;padding-top:5px;border-top:1px solid var(--b);display:flex;flex-direction:column;gap:1px}'
+'.disc-btn{display:flex;align-items:center;gap:7px;width:100%;padding:3.5px 4px;margin:0 -4px;border:0;border-radius:5px;background:0 0;color:var(--s);font:400 12px/1.35 inherit;cursor:pointer;text-align:left;transition:background-color .11s ease,color .11s ease}.disc-btn:hover{background:var(--h);color:var(--f)}'
+'.disc-arr{width:10px;flex:none;font-size:10px;color:var(--m);text-align:center;transition:transform .12s ease}.disc[data-open="1"] .disc-arr{transform:rotate(90deg)}.disc-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.disc-cnt{font-size:11.5px;color:var(--m);white-space:nowrap}'
+'.disc-list{display:none;flex-direction:column;gap:2px;padding:2px 2px 6px 18px}.disc[data-open="1"] .disc-list{display:flex}'
+'.child-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;line-height:1.45;color:var(--m)}.child-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.child-tok{flex:none;color:var(--s);white-space:nowrap}'
+'.q-bar-head{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:7px}.q-pool-lbl{font-size:11px;color:var(--m);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.q-tabs{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:7px;background:var(--t)}.q-tab{border:1px solid transparent;background:0 0;color:var(--m);font:500 10.5px/1.2 inherit;padding:2.5px 7px;border-radius:5px;cursor:pointer;white-space:nowrap;transition:background-color .11s ease,color .11s ease,border-color .11s ease}.q-tab:hover{color:var(--f)}.q-tab[aria-pressed="true"]{background:var(--p);border-color:var(--pb);color:var(--f)}'
+'.q-rows{display:flex;flex-direction:column;gap:6px}.q-row{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:8px;font-size:11.5px}.q-lbl{color:var(--s);white-space:nowrap}'
+'.q-bar,.perf-bar{height:4px;border-radius:999px;background:var(--t);overflow:hidden}.q-fill,.perf-bar-fill{height:100%;border-radius:999px;transition:width .18s cubic-bezier(.22,1,.36,1)}.q-fill{background:var(--cm)}.perf-bar-fill{background:var(--o)}.q-row[data-warn="1"] .q-fill{background:var(--w)}.q-row[data-warn="2"] .q-fill{background:var(--e)}.q-val{color:var(--s);white-space:nowrap;text-align:right;min-width:72px}'
+'.perf-grid{display:flex;flex-direction:column;gap:4px}.perf-bar-row{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px;margin-bottom:3px}';

const fTok=(n)=>(typeof n!=='number'||!Number.isFinite(n)||n<0?'—':n>=1e6?`${(n/1e6).toFixed(n>=1e7?1:2).replace(/\.?0+$/,'')}M`:n>=1e3?`${(n/1e3).toFixed(1).replace(/\.0$/,'')}K`:String(Math.round(n)));
const fPct=(v)=>(typeof v!=='number'||!Number.isFinite(v)?'—':`${(Math.max(0,Math.min(1,v))*100).toFixed(1)}%`);
const fEta=(ms)=>{if(!(ms>0)||!Number.isFinite(ms))return'';const s=Math.max(1,Math.round(ms/1e3)),d=Math.floor(s/86400),h=Math.floor((s%86400)/3600),m=Math.floor((s%3600)/60);return d?`${d}d${h}h`:h?`${h}h${m}m`:`${Math.max(1,m)}m`;};
const pLbl=(g)=>{const s=String(g?.name||g?.id||'').trim();return/argon|wtu/i.test(s)?'Argon':/claude|anthropic|gpt|openai/i.test(s)?'Claude':/gemini|google/i.test(s)?'Gemini':s.slice(0,12)||'Pool';};
const classifyGroup=(g)=>{
  const t=String(g?.type||'').toUpperCase(),n=String(g?.name||'').trim(),l=n.toLowerCase();
  if(t.includes('CHAT_MESSAGES')||l==='chat messages'||l==='messages')return{key:'messages',label:'Messages',order:1,colorVar:'var(--cm)'};
  if(t.includes('MCP')||l.includes('mcp'))return{key:'mcp',label:'MCP tools',order:2,colorVar:'var(--cp)'};
  if(t==='TOKEN_TYPE_TOOLS'||l==='tools'||l==='system tools')return{key:'tools',label:'System tools',order:3,colorVar:'var(--ct)'};
  if(t.includes('SYSTEM_PROMPT')||l==='system prompt')return{key:'system',label:'System prompt',order:4,colorVar:'var(--cs)'};
  if(t.includes('SKILL')||l==='skills')return{key:'skills',label:'Skills',order:5,colorVar:'var(--cs)'};
  if(t.includes('PLUGIN')||l==='plugins')return{key:'plugins',label:'Plugins',order:6,colorVar:'var(--cs)'};
  if(t.includes('RULE')||l==='rules')return{key:'rules',label:'Rules',order:7,colorVar:'var(--cs)'};
  if(t.includes('SUBAGENT')||l.includes('subagent')||l.includes('agent'))return{key:'subagents',label:'Subagents',order:8,colorVar:'var(--cu)'};
  return{key:l||'other',label:n||'Other',order:9,colorVar:'var(--co)'};
};

function mountOverviewContextPanel(opts={}){
  const W=opts.win||G,D=opts.doc||W.document;
  if(!D)return null;
  try{W[IK]?.destroy?.();}catch{}
  let dead=false,poolId=null,host=null,sr=null,ctxSec=null,ctxBtn=null,ctxMeta=null,pct=null,cap=null,cmp=null,bar=null,rows=null,disc=null;
  let qSec=null,qMeta=null,qBody=null,pSec=null,pMeta=null,pBody=null;
  let snap0=null,ptm=null,ftm=null,ctm=null,mo=null,inf=null,lsig='',ovH0=null;
  const col={ctx:false,quota:false,perf:true},opens=new Set(),clns=[];
  const gA=(e,k)=>e?.getAttribute?.(k),sA=(e,k,v)=>e?.setAttribute?.(k,String(v)),rA=(e,k)=>e?.removeAttribute?.(k),qS=(r,s)=>r?.querySelector?.(s)||null,clr=(e)=>{while(e&&e.firstChild)e.firstChild.remove();};
  const mk=(tag,at,ks)=>{const e=D.createElement(tag);if(at)for(const k of Object.keys(at)){const v=at[k];if(v==null)continue;if(k==='text')e.textContent=String(v);else if(k==='cls')e.className=String(v);else if(k==='hidden')e.hidden=!!v;else sA(e,k,v);}if(ks)for(const c of ks)if(c)e.appendChild(c);return e;};
  const mkSvg=(paths,sz=14)=>{
    const ns='http://www.w3.org/2000/svg',ce=(t)=>(D.createElementNS?D.createElementNS(ns,t):D.createElement(t)),sv=ce('svg');
    for(const[k,v]of[['viewBox','0 0 24 24'],['width',sz],['height',sz],['fill','none'],['stroke','currentColor'],['stroke-width','1.8'],['stroke-linecap','round'],['stroke-linejoin','round'],['aria-hidden','true']])sA(sv,k,v);
    for(const d of paths){const p=ce('path');sA(p,'d',d);sv.appendChild(p);}
    return sv;
  };
  const isHid=()=>Boolean(D.hidden||gA(D.documentElement,'data-ag-cs-win-blur')==='1');
  const sTh=()=>{
    if(!host)return;
    const de=D.documentElement,bc=`${gA(D.body,'class')||''} ${gA(de,'class')||''}`,ct=gA(de,'data-ag-cs-theme');
    const lt=ct==='light'||(ct!=='dark'&&LR.test(bc)),pal=gA(de,'data-ag-cs-palette')==='warm'?'warm':'obsidian';
    const pre=gA(de,'data-ag-cs-light-preset')==='alabaster'||(lt&&pal==='warm')?'alabaster':'crystal',th=lt?'light':'dark';
    if(gA(host,'data-theme')!==th)sA(host,'data-theme',th);if(gA(host,'data-pal')!==pal)sA(host,'data-pal',pal);if(gA(host,'data-preset')!==pre)sA(host,'data-preset',pre);
  };
  const findOv=()=>{const o=qS(D,'[data-testid="overview-panel"]');if(!o||o.isConnected===false)return null;const l=qS(o,'.divide-y')||o.children?.[1]||o;return l&&l.isConnected!==false?l:null;};
  const sOvHost=(on)=>{
    const oh=qS(D,'[data-testid="overview-panel-host"]');
    if(ovH0&&ovH0!==oh){try{rA(ovH0,'data-ag-ov-open');ovH0.style?.removeProperty?.('--ag-ov-w');}catch{}ovH0=null;}
    if(!oh)return;
    const gt=qS(oh,'[data-testid="overview-panel-host-gutter"]');
    if(on&&gt&&!gt.hidden&&!gt.hasAttribute?.('data-ending-style')){
      try{
        const hr=oh.getBoundingClientRect?.(),gr=gt.getBoundingClientRect?.();
        if(hr&&gr&&gr.width>=180&&hr.right>gr.left){const v=`${Math.max(220,Math.min(480,Math.round(hr.right-gr.left)))}px`;if(oh.style?.getPropertyValue?.('--ag-ov-w')!==v)oh.style?.setProperty?.('--ag-ov-w',v);}
        if(gA(oh,'data-ag-ov-open')!=='1')sA(oh,'data-ag-ov-open','1');
        ovH0=oh;
      }catch{}
    }else{try{if(oh.hasAttribute?.('data-ag-ov-open'))rA(oh,'data-ag-ov-open');oh.style?.removeProperty?.('--ag-ov-w');}catch{}if(ovH0===oh)ovH0=null;}
  };
  const rCid=()=>{
    try{
      const cv=qS(D,'[data-testid="conversation-view"]'),c=gA(cv?.closest?.('[data-cascade-id]'),'data-cascade-id')||gA(qS(cv,'[data-cascade-id]'),'data-cascade-id')||gA(qS(D,'[data-cascade-id]'),'data-cascade-id')||'';
      if(c&&GR.test(c))return c;
      const m=String(W.location?.pathname||'').match(/\/c\/([\da-f-]{36})/i);
      if(m&&m[1])return m[1];
    }catch{}return null;
  };
  const doCmp=()=>{
    const s='[data-lexical-editor="true"],[contenteditable="true"],textarea',ed=qS(D,'[data-testid="conversation-view"] '+s)||qS(D,s);
    let ok=false;
    if(ed)try{ed.focus?.();if(/TEXT|INP/.test(ed.tagName)){ed.value='/compact';ed.dispatchEvent?.(new(W.Event||Event)('input',{bubbles:true}));ok=true;}else if(D.execCommand?.('insertText',false,'/compact'))ok=true;else{ed.textContent='/compact';ok=true;}}catch{}
    try{W.navigator?.clipboard?.writeText?.('/compact');}catch{}
    if(cmp){if(ctm)clearTimeout(ctm);cmp.textContent=ok?'✓ Inserted':'✓ Copied';ctm=setTimeout(()=>{ctm=null;if(cmp&&!dead)cmp.textContent='/compact';},1400);ctm?.unref?.();}
  };
  const mkSec=(key,title,icoPaths,extraActs,bodyKids,startHidden=false)=>{
    const meta=mk('span',{cls:'sec-meta',text:''});
    const acts=mk('span',{cls:'sec-acts'},[...(extraActs||[]),meta,mk('span',{cls:'chev','aria-hidden':'true'},[mkSvg(ICO.chev,13)])]);
    const btn=mk('button',{type:'button',cls:'sec-head','aria-expanded':col[key]?'false':'true'},[mk('span',{cls:'sec-ico','aria-hidden':'true'},[mkSvg(icoPaths,14)]),mk('span',{cls:'sec-title',text:title}),acts]);
    const body=mk('div',{cls:'sec-body'},bodyKids||[]);
    const sec=mk('div',{cls:'sec','data-sec':key,'data-collapsed':col[key]?'1':'0',hidden:startHidden},[btn,body]);
    btn.addEventListener('click',()=>{col[key]=!col[key];sA(sec,'data-collapsed',col[key]?'1':'0');sA(btn,'aria-expanded',col[key]?'false':'true');});
    return{sec,btn,meta,body};
  };
  const buildDom=()=>{
    host=mk('section',{id:HOST_ID,[HA]:'1','data-ag-owned':'1','data-ag-no-i18n':''});
    sr=host.attachShadow({mode:'open'});sr.appendChild(mk('style',{text:CSS}));
    cmp=mk('button',{type:'button',cls:'compact-btn',text:'/compact',hidden:true,title:'Insert /compact'});
    cmp.addEventListener('click',(e)=>{e.preventDefault();e.stopPropagation();doCmp();});
    pct=mk('span',{cls:'pct',text:'—'});cap=mk('span',{cls:'cap',text:'—'});bar=mk('div',{cls:'bar',role:'progressbar'});
    rows=mk('div',{cls:'rows'});disc=mk('div',{cls:'disclosures',hidden:true});
    const cS=mkSec('ctx','Context',ICO.ctx,[cmp],[mk('div',{cls:'summary'},[pct,cap]),bar,rows,disc],false);
    const qS0=mkSec('quota','Quota',ICO.quota,[],[],true);
    const pS0=mkSec('perf','Cache & Speed',ICO.perf,[],[],true);
    ctxSec=cS.sec;ctxBtn=cS.btn;ctxMeta=cS.meta;
    qSec=qS0.sec;qMeta=qS0.meta;qBody=qS0.body;
    pSec=pS0.sec;pMeta=pS0.meta;pBody=pS0.body;
    sr.appendChild(mk('div',{cls:'root'},[ctxSec,qSec,pSec]));sTh();
  };
  const setHv=(k)=>{if(!bar)return;if(!k){rA(bar,'data-hover');for(const s of bar.children)rA(s,'data-hi');return;}sA(bar,'data-hover',k);for(const s of bar.children){if(gA(s,'data-key')===k)sA(s,'data-hi','1');else rA(s,'data-hi');}};
  const pickQ=(gs,ml)=>{
    if(!gs.length)return null;
    if(poolId){const m=gs.find((g)=>(g?.id||g?.name)===poolId);if(m)return m;}
    const f=(re)=>gs.find((g)=>re.test(`${g?.id||''} ${g?.name||''}`));
    return/argon/i.test(ml||'')?f(/argon|wtu/i)||gs[0]:/claude|anthropic|sonnet|opus|haiku|gpt/i.test(ml||'')?f(/claude|anthropic|gpt|openai/i)||gs[0]:f(/gemini|google/i)||gs[0];
  };
  const mkData=(sn)=>{
    const sp=sn?.speed||null,cx=sp?.context||null,mx=cx?.maxTokens>0?cx.maxTokens:512000;
    const us=typeof cx?.usedTokens==='number'&&Number.isFinite(cx.usedTokens)?cx.usedTokens:typeof cx?.usedFraction==='number'&&Number.isFinite(cx.usedFraction)?Math.round(cx.usedFraction*mx):null;
    const fr=us!==null?Math.max(0,Math.min(1,us/mx)):0,rg=Array.isArray(cx?.breakdown?.groups)?cx.breakdown.groups:null,cats=[];
    if(rg&&rg.length){
      const mp=new Map();
      for(const g of rg){
        if(!g||!(g.numTokens>0))continue;
        const m=classifyGroup(g),p=mp.get(m.key);
        if(p){p.tokens+=g.numTokens;p.childCount+=Number(g.childCount||0);if(Array.isArray(g.children))p.children.push(...g.children);}
        else mp.set(m.key,{key:m.key,label:m.label,order:m.order,color:m.colorVar,tokens:g.numTokens,childCount:Number(g.childCount||(Array.isArray(g.children)?g.children.length:0)),children:Array.isArray(g.children)?g.children.slice():[]});
      }
      cats.push(...[...mp.values()].sort((a,b)=>a.order-b.order));
    }else if(us!==null&&us>0){
      const r=G.__agCsPulseVialBridge?.computeLayerRatios?.(fr,mx,sp)||[fr*.1,fr*.65,fr*.25];
      for(const p of[{key:'messages',label:'Messages',color:'var(--cm)',tokens:Math.round(r[1]*mx)},{key:'tools',label:'System tools',color:'var(--ct)',tokens:Math.round(r[2]*mx)},{key:'system',label:'System & Rules',color:'var(--cs)',tokens:Math.round(r[0]*mx)}])if(p.tokens>0)cats.push({...p,childCount:0,children:[]});
    }
    const gs=(Array.isArray(sn?.groups)?sn.groups:[]).filter((g)=>g?.windows&&((g.windows['5h']&&g.windows['5h'].available!==false&&typeof g.windows['5h'].remaining==='number')||(g.windows.weekly&&g.windows.weekly.available!==false&&typeof g.windows.weekly.remaining==='number')));
    return{mx,us,fr,free:us!==null?Math.max(0,mx-us):mx,cats,model:cx?.model||sp?.model||'',gs,sp};
  };
  const rQuota=(d)=>{
    clr(qBody);
    const qg=pickQ(d.gs,d.model),qw=qg?[['5h',qg.windows?.['5h']],['weekly',qg.windows?.weekly]].filter(([,b])=>b&&b.available!==false&&typeof b.remaining==='number'):[];
    if(!qw.length){qSec.hidden=true;qMeta.textContent='';return;}
    qSec.hidden=false;
    const p0=Math.round(Math.max(0,Math.min(100,qw[0][1].remaining*100)));
    qMeta.textContent=`${qw[0][0]==='weekly'?'Wk':'5h'} ${p0}%`;
    if(d.gs.length>1){
      qBody.appendChild(mk('div',{cls:'q-bar-head'},[mk('span',{cls:'q-pool-lbl',text:pLbl(qg)}),mk('div',{cls:'q-tabs',role:'tablist'},d.gs.slice(0,3).map((g)=>{const tb=mk('button',{type:'button',cls:'q-tab',text:pLbl(g),'aria-pressed':g===qg?'true':'false'});tb.addEventListener('click',()=>{poolId=g.id||g.name;lsig='';render(snap0);});return tb;}))]));
    }
    qBody.appendChild(mk('div',{cls:'q-rows'},qw.map(([wk,b])=>{
      const p=Math.max(0,Math.min(100,b.remaining*100)),eta=b.resetAt?fEta(Date.parse(b.resetAt)-Date.now()):'',fl=mk('div',{cls:'q-fill'});
      fl.style.width=`${p.toFixed(1)}%`;
      return mk('div',{cls:'q-row','data-warn':b.remaining<=.15?'2':b.remaining<=.35?'1':'0'},[mk('span',{cls:'q-lbl',text:wk==='weekly'?'Weekly':'5h'}),mk('div',{cls:'q-bar'},[fl]),mk('span',{cls:'q-val',text:`${Math.round(p)}%${eta?` · ${eta}`:''}`})]);
    })));
  };
  const rPerf=(d)=>{
    clr(pBody);
    const sp=d.sp,ca=sp?.cache||null,hit=typeof ca?.hitRate==='number'&&Number.isFinite(ca.hitRate)?ca.hitRate:null;
    const tps=typeof sp?.tps==='number'&&Number.isFinite(sp.tps)&&sp.tps>0?sp.tps:null,lt=typeof sp?.latestTps==='number'&&Number.isFinite(sp.latestTps)&&sp.latestTps>0?sp.latestTps:null,tf=typeof sp?.ttftSeconds==='number'&&Number.isFinite(sp.ttftSeconds)&&sp.ttftSeconds>0?sp.ttftSeconds:null;
    if(hit===null&&tps===null&&tf===null){pSec.hidden=true;pMeta.textContent='';return;}
    pSec.hidden=false;
    const ps=[];if(hit!==null)ps.push(`${Math.round(hit*100)}% hit`);if(tps!==null)ps.push(`${tps.toFixed(tps>=100?0:1)} t/s`);else if(tf!==null)ps.push(`${tf.toFixed(1)}s TTFT`);
    pMeta.textContent=ps.join(' · ')||'—';
    const gd=mk('div',{cls:'perf-grid'}),kv=(k,v)=>gd.appendChild(mk('div',{cls:'child-row'},[mk('span',{cls:'child-name',text:k}),mk('span',{cls:'child-tok',text:v})]));
    if(hit!==null){
      const hp=Math.max(0,Math.min(100,hit*100)),fl=mk('div',{cls:'perf-bar-fill'});fl.style.width=`${hp.toFixed(1)}%`;
      gd.appendChild(mk('div',{cls:'perf-bar-row'},[mk('div',{cls:'perf-bar'},[fl]),mk('span',{cls:'child-tok',text:`${hp.toFixed(1)}%`})]));
      if(typeof ca?.cachedTokens==='number')kv('Cached / Uncached',`${fTok(ca.cachedTokens)} / ${fTok(ca.uncachedTokens??0)}`);
      if(typeof ca?.cacheWriteTokens==='number'&&ca.cacheWriteTokens>0)kv('Cache write',fTok(ca.cacheWriteTokens));
    }
    if(tps!==null)kv('Throughput (avg / latest)',`${tps.toFixed(1)}${lt!==null?` / ${lt.toFixed(1)}`:''} tok/s`);
    if(tf!==null)kv('TTFT',`${tf.toFixed(2)}s`);
    const ot=sp?.tokens?.outputTokens??sp?.counts?.output??null;
    if(typeof ot==='number'&&ot>0){const sb=Array.isArray(sp?.delegatedConversations)?sp.delegatedConversations.length:0;kv('Output tokens',`${fTok(ot)}${sp?.rounds?` · ${sp.rounds}r`:''}${sb>0?` · ${sb} sub`:''}`);}
    pBody.appendChild(gd);
  };
  const render=(sn)=>{
    if(dead||!sr||!host||host.isConnected===false)return;
    sTh();const d=mkData(sn);
    const sig=JSON.stringify([d.us,d.mx,d.cats.map((c)=>[c.key,c.tokens,c.childCount]),[...opens].sort(),poolId,d.gs.map((g)=>[g?.id,g?.windows?.['5h']?.remaining,g?.windows?.weekly?.remaining]),d.sp?.cache?.hitRate??null,d.sp?.cache?.cachedTokens??null,d.sp?.tps??null,d.sp?.ttftSeconds??null]);
    if(sig===lsig)return;lsig=sig;
    const pInt=Math.round(d.fr*100);
    pct.textContent=d.us!==null?`${pInt}% used`:'Context';sA(pct,'data-warn',d.fr>=.85?'1':'0');
    ctxMeta.textContent=d.us!==null?`${pInt}%`:'';
    cap.textContent=d.us!==null?`${fTok(d.us)} / ${fTok(d.mx)}`:`— / ${fTok(d.mx)}`;cmp.hidden=!(d.fr>=.8);
    clr(bar);for(const c of d.cats){const w=Math.max(0,Math.min(100,(c.tokens/d.mx)*100));if(w<=.02)continue;const s=mk('span',{cls:'seg','data-key':c.key});s.style.width=`${w.toFixed(2)}%`;s.style.background=c.color;bar.appendChild(s);}
    clr(rows);
    for(const c of d.cats){
      const hd=Array.isArray(c.children)&&c.children.length>1,sw=mk('span',{cls:'sw'});sw.style.background=c.color;
      const rw=mk('div',{cls:'row','data-key':c.key,'data-dotted':hd?'1':'0','data-clickable':hd?'1':'0'},[sw,mk('span',{cls:'lbl'},[mk('span',{cls:'lbl-text',text:c.label})]),mk('span',{cls:'tok',text:fTok(c.tokens)}),mk('span',{cls:'share',text:fPct(c.tokens/d.mx)})]);
      rw.addEventListener('pointerenter',()=>setHv(c.key));rw.addEventListener('pointerleave',()=>setHv(null));
      if(hd)rw.addEventListener('click',()=>{if(opens.has(c.key))opens.delete(c.key);else opens.add(c.key);lsig='';render(snap0);});
      rows.appendChild(rw);
    }
    if(d.us!==null){const fw=mk('span',{cls:'sw'});fw.style.background='var(--fr)';rows.appendChild(mk('div',{cls:'row','data-free':'1'},[fw,mk('span',{cls:'lbl'},[mk('span',{cls:'lbl-text',text:'Free space'})]),mk('span',{cls:'tok',text:fTok(d.free)}),mk('span',{cls:'share',text:fPct(d.free/d.mx)})]));}
    clr(disc);const dis=d.cats.filter((c)=>Array.isArray(c.children)&&c.children.length>1);disc.hidden=!dis.length;
    for(const c of dis){
      const btn=mk('button',{type:'button',cls:'disc-btn'},[mk('span',{cls:'disc-arr',text:'›'}),mk('span',{cls:'disc-name',text:c.label}),mk('span',{cls:'disc-cnt',text:String(c.childCount||c.children.length)})]);
      const lst=mk('div',{cls:'disc-list'},c.children.map((ch)=>mk('div',{cls:'child-row'},[mk('span',{cls:'child-name',text:ch.name,title:ch.name}),mk('span',{cls:'child-tok',text:fTok(ch.numTokens)})])));
      const bx=mk('div',{cls:'disc','data-open':opens.has(c.key)?'1':'0'},[btn,lst]);
      btn.addEventListener('click',()=>{if(opens.has(c.key))opens.delete(c.key);else opens.add(c.key);sA(bx,'data-open',opens.has(c.key)?'1':'0');});
      disc.appendChild(bx);
    }
    rQuota(d);rPerf(d);
  };
  const ens=()=>{
    if(dead)return false;
    const tg=findOv();sOvHost(!!tg);
    if(gA(D.documentElement,'data-ag-cs-telemetry')==='off'){if(host?.isConnected)host.remove();return false;}
    if(!tg)return false;
    if(!host)buildDom();
    if(host.parentElement!==tg){const o=qS(tg,'#'+HOST_ID);if(o&&o!==host)o.remove();tg.appendChild(host);}
    sTh();if(snap0)render(snap0);return true;
  };
  const fetchM=async()=>{
    if(dead||isHid())return null;if(inf)return inf;
    const inp={conversationId:rCid(),force:false};
    inf=(async()=>{
      let r=null;
      try{if(typeof W.__agPrismMetricsBridge?.getMetrics==='function')r=await W.__agPrismMetricsBridge.getMetrics(inp);else if(typeof W.agPulseHost?.getMetrics==='function')r=await W.agPulseHost.getMetrics(inp);}catch{}
      if(!r&&typeof W.__agPrismMetricsBridge?.getLatestSnapshot==='function')try{r=W.__agPrismMetricsBridge.getLatestSnapshot();}catch{}
      inf=null;if(r&&!dead){snap0=r;if(ens())render(r);}return r;
    })();return inf;
  };
  const sch=()=>{if(ptm){clearTimeout(ptm);ptm=null;}if(dead||isHid()||!findOv())return;ptm=setTimeout(async()=>{ptm=null;if(!dead&&!isHid()&&findOv()){await fetchM();sch();}},4e3);ptm?.unref?.();};
  const sync=()=>{if(dead)return false;const m=ens();if(m){void fetchM();sch();}else if(ptm){clearTimeout(ptm);ptm=null;}return m;};
  const flash=()=>{if(!ctxSec)return;col.ctx=false;sA(ctxSec,'data-collapsed','0');sA(ctxBtn,'aria-expanded','true');try{host?.scrollIntoView?.({block:'nearest',behavior:'smooth'});}catch{}sA(ctxSec,'data-flash','1');if(ftm)clearTimeout(ftm);ftm=setTimeout(()=>{ftm=null;rA(ctxSec,'data-flash');},650);ftm?.unref?.();};
  const openFromChip=()=>{
    if(dead)return false;
    if(ens()){flash();void fetchM();sch();return true;}
    const tb=qS(D,'[data-testid="toggle-overview-panel"]');if(!tb)return false;
    try{tb.click();}catch{return false;}
    const rt=(n)=>{if(dead)return;if(ens()){flash();void fetchM();sch();return;}if(n>0)setTimeout(()=>rt(n-1),60);};
    setTimeout(()=>rt(6),40);return true;
  };
  if(typeof W.MutationObserver==='function'){
    let mr=0;
    mo=new W.MutationObserver(()=>{if(dead||mr)return;const fn=()=>{mr=0;if(dead)return;const hd=Boolean(host?.isConnected),nw=ens();if(nw&&!hd){void fetchM();sch();}else if(!nw&&ptm){clearTimeout(ptm);ptm=null;}};if(typeof W.requestAnimationFrame==='function')mr=W.requestAnimationFrame(fn);else fn();});
    try{mo.observe(D.documentElement,{attributes:true,attributeFilter:['data-ag-cs-theme','data-ag-cs-palette','data-ag-cs-light-preset','data-ag-cs-telemetry','data-ag-cs-win-blur','class']});if(D.body)mo.observe(D.body,{childList:true,subtree:true});}catch{}
  }
  const onV=()=>{if(dead)return;if(isHid()){if(ptm){clearTimeout(ptm);ptm=null;}}else if(ens()){void fetchM();sch();}};
  for(const[t,ev]of[[D,'visibilitychange'],[W,'focus'],[W,'blur']])if(t?.addEventListener){t.addEventListener(ev,onV);clns.push(()=>t.removeEventListener(ev,onV));}
  const api={
    sync,openFromChip,
    ingest(sn){if(!sn||dead)return;snap0=sn;if(ens())render(sn);},
    getDebugState(){return{mounted:Boolean(host?.isConnected),collapsed:col.ctx,sectionsCollapsed:{...col},hasBreakdown:Boolean(snap0?.speed?.context?.breakdown?.groups?.length),usedTokens:snap0?.speed?.context?.usedTokens??null,maxTokens:snap0?.speed?.context?.maxTokens??null,quotaPoolsCount:Array.isArray(snap0?.groups)?snap0.groups.length:0,cacheHitRate:snap0?.speed?.cache?.hitRate??null,tps:snap0?.speed?.tps??null};},
    destroy(){if(dead)return;dead=true;for(const t of[ptm,ftm,ctm])if(t)clearTimeout(t);ptm=ftm=ctm=null;try{mo?.disconnect?.();}catch{}mo=null;while(clns.length)try{clns.pop()();}catch{}try{host?.remove?.();}catch{}sOvHost(false);host=sr=ctxSec=qSec=pSec=null;if(W[IK]===api)delete W[IK];},
  };
  W[IK]=api;sync();return api;
}
return{HOST_ID,mountOverviewContextPanel,classifyGroup};
});
