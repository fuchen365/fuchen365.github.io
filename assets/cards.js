const LANG_COLOR={Kotlin:'#b088ff',Java:'#d68a3c',C:'#9aa5b1','C++':'#f34b7d',TypeScript:'#4f9cf0',
  JavaScript:'#f1e05a',Rust:'#f2a37f',Dart:'#22c7bf',Shell:'#89e051',Python:'#4a9de0',Makefile:'#5f8f3a',
  'C#':'#4f8f3f',HTML:'#e34c26',CSS:'#8b6bd9',Go:'#22b8dd',XML:'#5b9bd5',PHP:'#7b8bd6',Ruby:'#d0555c',
  Swift:'#f05138',Lua:'#4f7fe0',Svelte:'#ff5a2b',SCSS:'#d16ba5',Vue:'#41b883',Zig:'#ec915c',
  Clojure:'#db5855',QML:'#44a51c',Batchfile:'#a6c93a','Vim Script':'#199f4b',Meson:'#5aa84f',
  'Jupyter Notebook':'#DA5B0B',Dockerfile:'#566b74',Nix:'#8b8bff',Other:'#80868b',None:'#80868b'};
const ICONS={
  desktop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  ai:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3z"/><path d="M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z"/></svg>',
  dev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10l2.5 2L7 14"/><path d="M12.5 14H17"/></svg>',
  apps:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
  closed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
  aosp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
  mods:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
  tools:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.2-2.2z"/><path d="M17 8l4 4"/></svg>',
  crossos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3.2-3.2"/><path d="M20 16H6l3.2 3.2"/></svg>',
  fdroid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v9"/><path d="M8 10l4 4 4-4"/><path d="M5 18h14"/></svg>',
  kernel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg>',
  roms:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l9-5 9 5-9 5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>',
  modules:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/></svg>'
};
const subOf=(a,key)=>a.sub;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shortName=a=>a.name.replace(/[-_]Releases?$/i,'');
const TOPIC_META={software:{name:'可安装的软件',url:'topics/software.html',ic:'📦'},pissarro:{name:'MT6877 设备',url:'topics/pissarro.html',ic:'📱'},system:{name:'ROM、移植与跨系统',url:'topics/system.html',ic:'🧩'},toolchain:{name:'建站、服务器与开发',url:'topics/toolchain.html',ic:'🛠️'},localai:{name:'本地 AI 与编码',url:'topics/localai.html',ic:'🧠'}};
const USE_LABEL={phone:'手机应用',pc:'电脑软件',web:'网页工具',read:'文档资料',setup:'需部署',flash:'需刷机 Root',code:'源码编译'};
const CAT_NAME={ai:'AI 与大模型',dev:'开发者工具',closed:'闭源免费',apps:'手机应用',desktop:'电脑软件',tools:'刷机工具',crossos:'跨系统运行',aosp:'类原生',mods:'HyperOS 魔改',modules:'系统模块',kernel:'设备内核与设备树',roms:'设备 ROM 与固件'};
const DEVICE_RE=/mt6877|pissarro|ruby|note\s*11|天玑\s*9[02]0|天玑\s*1080|天玑\s*7050|hydrogen/i;
const GENERIC_PLATS=['跨平台','Web','Linux','Windows','macOS','服务端','通用'];
const CLOSED_SET=new Set(((window.SITE_DATA||{}).closed||[]).map(a=>a.full));
function devRank(a){
  const blob=[a.full||'',a.name||'',a.intro||a.desc||''].join(' ');
  const devBound=DEVICE_RE.test(blob)?1:0;
  const generic=(a.platforms||[]).some(p=>GENERIC_PLATS.includes(p))?0:1;
  const stale=(a.update&&a.update<'2024-01-01')?1:0;
  return [Number(!!a.archived),Number(CLOSED_SET.has(a.full)),devBound,generic,Number(!!a.no_release),stale,-Math.min(Math.max(a.stars||0,0),200000)];
}
const byDev=(a,b)=>{const x=devRank(a),y=devRank(b);for(let i=0;i<x.length;i++){if(x[i]!==y[i])return x[i]-y[i];}return String(a.name||'').localeCompare(String(b.name||''))};
const ROOT_PREFIX=(location.pathname.indexOf('/cat/')>-1||location.pathname.indexOf('/topics/')>-1)?'../':'';
const LIC_OPEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.4 5l-2.8 14"/></svg>';
const LIC_CLOSED='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V7.6a4 4 0 018 0v2.9"/></svg>';
const LIC_SKIP=new Set(['开源','开源应用','闭源免费','闭源软件']);
const TOPIC_INLINE={aosp:'类原生',mods:'HyperOS 魔改',crossos:'跨系统运行',fdroid:'F-Droid',device:'设备专题',mt6877:'同平台内核参考',picks:'特色应用',web:'静态站点与建站',server:'服务器与编译链',localai:'本地 AI 与编码',reverse:'Android 逆向与调试',rust:'Rust 项目'};

const BRIEF_SOFT=[['军规级文本加密','离线文本加密'],['功能最全的','功能齐全的'],['最贴近通用 AI 工作台定位的','通用的'],
  ['现代、功能完整的',''],['现代强化分支','分支'],['现代重写版','重写版'],['热门的',''],['著名的',''],
  ['超轻量','轻量'],['极简','轻量'],['小而美','轻巧'],['一站式','统一'],['真正的',''],['非常好用',''],['最','较']];
function topSplit(t,seps){
  const out=[];let buf='',dep=0;
  for(const ch of t){
    if('（(['.includes(ch))dep++;
    else if('）)]'.includes(ch))dep=Math.max(0,dep-1);
    if(dep===0&&seps.includes(ch)){if(buf.trim())out.push(buf.trim());buf='';}
    else buf+=ch;
  }
  if(buf.trim())out.push(buf.trim());
  return out;
}
function shortIntro(a){
  if(a.brief)return a.brief;
  let t=String(a.intro||a.desc||'').trim();
  const nm=shortName(a);
  if(nm&&t.toLowerCase().startsWith(nm.toLowerCase())){
    const rest=t.slice(nm.length).replace(/^\s*(?:[（(][^）)]*[）)])?\s*[：:]\s*/,'');
    if(rest!==t.slice(nm.length))t=rest;
  }
  if((t.indexOf('：')<28||t.indexOf(':')<28)&&!/^(把|基于|面向|用|无需|通过)/.test(t))
    t=t.replace(/^[^\s：:][^：:]{0,30}[：:]\s*/,'');
  for(const [x,y] of BRIEF_SOFT)t=t.split(x).join(y);
  const head=topSplit(t,'。；;')[0]||t;
  const c1=topSplit(head,'：:');
  let s;
  if(c1.length>1&&c1[0].length>=10&&c1[0].length<=52)s=c1[0];
  else{
    const segs=topSplit(head,'，,');
    s=segs[0]||head;
    if(s.length<14&&segs[1])s+='，'+segs[1];
    if(s.length>52){
      let acc='';
      for(const seg of segs){const c=acc?acc+'，'+seg:seg;if(c.length<=52)acc=c;else break;}
      if(acc.length>=16)s=acc;
      if(s.length>52){
        const sub=topSplit(s,'、');acc='';
        for(const seg of sub){const c=acc?acc+'、'+seg:seg;if(c.length<=52)acc=c;else break;}
        s=acc.length>=14?acc:s.slice(0,52);
      }
    }
  }
  if((s.match(/（/g)||[]).length>(s.match(/）/g)||[]).length&&s.includes('（'))s=s.slice(0,s.lastIndexOf('（'));
  if((s.match(/\(/g)||[]).length>(s.match(/\)/g)||[]).length&&s.includes('('))s=s.slice(0,s.lastIndexOf('('));
  s=s.replace(/[，、,；;：:（( \/]+$/,'').replace(/(?:与|和|及|或|查看|支持|包含|提供|包括)$/,'').replace(/[，、,；;：:（( \/]+$/,'');
  return s?s+'。':'—';
}
function featLink(f,ctrl){
  return `<a class="feat${ctrl?' ctrl':(/源码|设备树/.test(f)?' srcb':'')}" href="${ROOT_PREFIX}browse.html?tab=tags#${encodeURIComponent('t-'+f)}" title="筛选「${esc(f)}」标签的全部项目">${esc(f)}</a>`;
}
function badgeLink(q,cls,title,inner){
  return `<a class="${cls}" href="${ROOT_PREFIX}browse.html?tab=tags#q-${encodeURIComponent(q)}" title="${esc(title)}">${inner}</a>`;
}
function cardHTML(a,ctxKey){
  const lc=LANG_COLOR[a.lang]||'#80868b';
  const ctSet=new Set(a.tags||[]);
  const isClosed=a.__pk==='closed'||(a.tags||[]).includes('闭源免费');
  const licBadge=isClosed
    ?badgeLink('closed','lic lic-c','筛选闭源免费项目',`${LIC_CLOSED}闭源免费`)
    :badgeLink('open','lic lic-o','筛选开源项目',`${LIC_OPEN}开源`);
  const allFeats=[...(a.tags||[]),...(a.feats||[])].filter((v,i,arr)=>v&&arr.indexOf(v)===i&&!LIC_SKIP.has(v));
  const feats=allFeats.slice(0,4).map(f=>featLink(f,ctSet.has(f))).join('')
    +(allFeats.length>4?`<button type="button" class="feat-more" data-open="1" data-all="${esc(allFeats.join('|'))}" data-ctrl="${esc([...ctSet].join('|'))}" title="点击展开全部标签">+${allFeats.length-4}</button>`:'');
  const fd=a.fdroid?`<a class="fdroid" href="${esc(a.fdroid)}" target="_blank" rel="noopener">F-Droid</a>`:'';
  const isDevTopic=ctxKey==='pissarro';
  const pick=(a.featured&&isDevTopic)?badgeLink('featured','c-pick','筛选精选项目','精选'):'';
  const arch=a.archived?badgeLink('archived','archived-tag','筛选已归档项目','已归档'):'';
  const hostTag=a.host==='gitlab'?badgeLink('gitlab','host-tag','筛选 GitLab 托管项目','GitLab'):(a.host==='gitee'?badgeLink('gitee','host-tag','筛选 Gitee 托管项目','Gitee'):'');
  const regionTag=a.region==='国内'?badgeLink('cn','region-tag','筛选中国开发者项目','中国开发者'):'';
  const emptyTag=a.empty?`<span class="empty-tag">空仓库</span>`:'';
  let alsoHTML='';
  const pk=a.__pk||'';
  let alsoList=[];
  if(ctxKey&&TOPIC_META[ctxKey]){
    const skipOwn=(pk===ctxKey);
    if(!skipOwn&&CAT_NAME[pk]) alsoList.push(`<a class="x-tag" href="${ROOT_PREFIX}cat/?c=${pk}" title="打开主分类页">${CAT_NAME[pk]}</a>`);
    alsoList.push(...(a.also||[]).filter(t=>t!==ctxKey&&t!==pk&&TOPIC_META[t]).map(t=>`<a class="x-tag" href="${ROOT_PREFIX}${TOPIC_META[t].url}" title="打开专题页">${TOPIC_INLINE[t]||TOPIC_META[t].name}</a>`));
  }else{
    alsoList=(a.also||[]).filter(t=>t!==ctxKey&&(TOPIC_META[t]||CAT_NAME[t])).map(t=>{
      if(TOPIC_META[t])return `<a class="x-tag" href="${ROOT_PREFIX}${TOPIC_META[t].url}" title="打开专题页">${TOPIC_INLINE[t]||TOPIC_META[t].name}</a>`;
      return `<a class="x-tag" href="${ROOT_PREFIX}cat/?c=${t}" title="打开该分类页">${CAT_NAME[t]}</a>`;
    });
  }
  alsoHTML=alsoList.slice(0,2).join('');
  const ownerName=a.owner||a.maintainer||'';
  const maintName=(a.maintainer&&a.owner&&a.maintainer!==a.owner)?a.maintainer:'';
  const ownerURL=a.owner_url||`https://github.com/${esc(ownerName)}`;
  const isSite=a.host==='site';
  const relURL=a.rel_url||a.url||`https://github.com/${esc(a.full)}/releases`;
  const relLabel=a.no_release?(isSite?'官网':''):(a.host==='gitlab'?'下载':'发布页');
  const relIc=isSite
    ?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>'
    :'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="M7 10l5 5 5-5"/><path d="M4 20h16"/></svg>';
  const relTitle=isSite?'打开官网':'打开发布页，获取最新版本 / 安装包';
  const counts=(a.host==='site'||isClosed)?'':(a.host==='gitlab'?'<span class="cnt">GitLab</span>':`<span class="cnt" title="Star 数">★ ${a.stars}</span>`);
  const head=esc(shortName(a));
  const fresh=!!(a.update&&!a.archived&&(Date.now()-new Date(a.update+'T00:00:00').getTime())<=30*864e5);
  const badgeU=a.use?`<a class="ub ub-${a.use}" href="${ROOT_PREFIX}browse.html?tab=use#use-${a.use}" title="${esc(a.need||USE_LABEL[a.use]||'')}">${esc(USE_LABEL[a.use]||a.use)}</a>`:'';
  return `<article class="card${(a.featured&&isDevTopic)?' featured':''}${a.archived?' archived':''}" data-text="${esc(a.dataText)}">
    <div class="c-head">${licBadge}<h4><a href="${esc(a.url)}" target="_blank" rel="noopener" title="打开 ${head} 仓库">${head}</a></h4>${badgeU}${pick}${emptyTag}${regionTag}${hostTag}${arch}${alsoHTML}<span class="c-date${fresh?' fresh':''}"${fresh?' title="近 30 天有更新"':''}>${a.update?esc(a.update):'—'}</span></div>
    <p class="intro" title="${esc(a.intro)}">${esc(shortIntro(a))}</p>
    <div class="c-foot">
      <div class="feats">${feats}</div>
      <div class="c-meta">
        ${a.lang&&a.lang!=='—'?`<span class="lang"><i style="background:${lc}"></i>${esc(a.lang)}</span>`:''}${counts}
        ${ownerName?`<span class="c-who"><span class="wk">开发者</span><a href="${esc(ownerURL)}" target="_blank" rel="noopener" title="打开开发者主页">@${esc(ownerName)}</a></span>`:''}
        ${maintName?`<span class="c-who"><span class="wk">维护</span><a href="https://github.com/${esc(maintName)}" target="_blank" rel="noopener" title="打开维护者主页">@${esc(maintName)}</a></span>`:''}
        ${relLabel?`<a class="c-rel" href="${esc(relURL)}" target="_blank" rel="noopener" title="${relTitle}">${relIc}${esc(relLabel)}</a>`:''}${fd}
      </div>
    </div>
  </article>`;
}
// 卡片上的 +N 标签展开为全部可点击标签，随后收起
document.addEventListener('click',e=>{
  const btn=e.target.closest('.feat-more');
  if(!btn)return;
  e.preventDefault();
  const box=btn.parentElement;
  const all=(btn.dataset.all||'').split('|').filter(Boolean);
  const ctSet=new Set((btn.dataset.ctrl||'').split('|').filter(Boolean));
  const attrs='data-all="'+btn.dataset.all+'" data-ctrl="'+btn.dataset.ctrl+'"';
  if(btn.dataset.open==='1'){
    box.innerHTML=all.map(f=>featLink(f,ctSet.has(f))).join('')+
      '<button type="button" class="feat-more" data-open="0" '+attrs+'>收起</button>';
  }else{
    box.innerHTML=all.slice(0,4).map(f=>featLink(f,ctSet.has(f))).join('')+
      '<button type="button" class="feat-more" data-open="1" '+attrs+'>+'+(all.length-4)+'</button>';
  }
});
const DATA_KEYS=['ai','dev','apps','desktop','closed','tools','crossos','aosp','mods','kernel','roms','modules'];
Object.entries(SITE_DATA||{}).forEach(([k,arr])=>Array.isArray(arr)&&arr.forEach(a=>{
  a.__pk=k;
  a.dataText=(a.name+' '+a.full+' '+a.desc+' '+a.intro+' '+a.feats.join(' ')+' '+(a.tags||[]).join(' ')+' '+a.sub+' '+a.owner+' '+(a.maintainer||'')+' '+(a.lang||'')+' '+(a.form||'')+' '+(a.platforms||[]).join(' ')+' '+(a.use||'')+' '+(a.need||'')+' '+(USE_LABEL[a.use]||'')).toLowerCase();
}));

// ===== 跨分类收录：同一项目可出现在多个分类 / 专题页 =====
function itemsFor(key){
  const out=[], seen=new Set();
  const add=a=>{if(!seen.has(a.full)){seen.add(a.full);out.push(a)}};
  if(key==='device'){
    // 只收显式标记为 pissarro 本机条目的项目（a.dev 同时给出分层）
    DATA_KEYS.forEach(k=>(SITE_DATA[k]||[]).forEach(a=>{if(a.dev)add(a)}));
    return out;
  }
  DATA_KEYS.forEach(k=>(SITE_DATA[k]||[]).forEach(a=>{if(k===key||(a.also||[]).includes(key))add(a)}));
  return out;
}
function uniqueTotal(){
  const seen=new Set();
  DATA_KEYS.forEach(k=>(SITE_DATA[k]||[]).forEach(a=>seen.add(a.full)));
  return seen.size;
}

// 设备专题：条目自带 dev 字段（flashable / tools / source）与 dsub 分组名
const DEV_KEYS=['kernel','roms','modules'];/****/


// ===== 全站统一维度筛选：语言 / 形态 / 平台 / 活跃度 =====
const FACET={lang:'',form:'',plat:'',life:'',use:''};
const FFORM_ORDER=['命令行与终端','桌面与图形','库与框架','服务与运维','Web 与建站','Android 应用','系统与刷机','AI 与数据','文档与教程','其他'];
const FPLAT_ORDER=['Android','Windows','Linux','macOS','跨平台','Web','服务端','iOS','HarmonyOS','通用'];
const FLIFE_ORDER=['近 30 天更新','近一年更新','一年以上','已归档'];
const FUSE_ORDER=['phone','pc','web','read','setup','flash','code'];
function lifeOf(a){
  if(a.archived)return '已归档';
  const u=a.update||''; if(!u)return '一年以上';
  const d=(Date.now()-new Date(u+'T00:00:00').getTime())/864e5;
  if(d<=30)return '近 30 天更新'; if(d<=365)return '近一年更新'; return '一年以上';
}
function matchFacets(a){
  if(FACET.lang&&(a.lang||'—')!==FACET.lang)return false;
  if(FACET.form&&(a.form||'其他')!==FACET.form)return false;
  if(FACET.plat&&!(a.platforms||[]).includes(FACET.plat))return false;
  if(FACET.life&&lifeOf(a)!==FACET.life)return false;
  if(FACET.use&&(a.use||'')!==FACET.use)return false;
  return true;
}
const facetActive=()=>!!(FACET.lang||FACET.form||FACET.plat||FACET.life||FACET.use);
function initFacetBar(items,onChange){
  const box=document.getElementById('facetBar'); if(!box)return;
  const c={lang:{},form:{},plat:{},life:{},use:{}};
  (items||[]).forEach(a=>{
    const l=a.lang||'—'; c.lang[l]=(c.lang[l]||0)+1;
    const f=a.form||'其他'; c.form[f]=(c.form[f]||0)+1;
    (a.platforms&&a.platforms.length?a.platforms:['通用']).forEach(p=>{c.plat[p]=(c.plat[p]||0)+1});
    const lf=lifeOf(a); c.life[lf]=(c.life[lf]||0)+1;
    const u=a.use||'other'; c.use[u]=(c.use[u]||0)+1;
  });
  const lab=k=>k==='—'?'未标注':k;
  const mk=(id,label,opts,order)=>{
    const keys=(order||Object.keys(opts)).filter(k=>opts[k]);
    const cur=FACET[id]||'';
    const disp=k=>id==='use'?(USE_LABEL[k]||k):lab(k);
    return '<div class="facet" data-facet="'+id+'">'+
      '<button type="button" class="facet-btn'+(cur?' on':'')+'" aria-haspopup="listbox" aria-expanded="false">'+
      '<span class="facet-k">'+label+'</span><b class="facet-v">'+esc(cur?disp(cur):'全部')+'</b>'+
      '<svg class="facet-car" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>'+
      '<div class="facet-menu" hidden role="listbox" aria-label="按'+label+'筛选">'+
      '<button type="button" class="facet-opt'+(cur?'':' on')+'" data-v="">全部<span>'+items.length+'</span></button>'+
      keys.map(k=>'<button type="button" class="facet-opt'+(cur===k?' on':'')+'" data-v="'+esc(k)+'">'+esc(disp(k))+'<span>'+opts[k]+'</span></button>').join('')+
      '</div></div>';
  };
  const lkeys=Object.keys(c.lang).sort((a,b)=>c.lang[b]-c.lang[a]);
  box.innerHTML=mk('use','用法',c.use,FUSE_ORDER)+mk('lang','语言',c.lang,lkeys)+mk('form','形态',c.form,FFORM_ORDER)+mk('plat','平台',c.plat,FPLAT_ORDER)+mk('life','活跃度',c.life,FLIFE_ORDER)+
    '<button type="button" class="facet-reset" id="facetReset">清空筛选</button>';
  const facets=()=>box.querySelectorAll('.facet');
  const closeAll=except=>{facets().forEach(f=>{if(f===except)return;f.querySelector('.facet-menu').hidden=true;f.querySelector('.facet-btn').setAttribute('aria-expanded','false');});};
  const sync=()=>{
    facets().forEach(f=>{
      const id=f.dataset.facet,cur=FACET[id]||'';
      const btn=f.querySelector('.facet-btn');
      btn.querySelector('.facet-v').textContent=cur?(id==='use'?(USE_LABEL[cur]||cur):lab(cur)):'全部';
      btn.classList.toggle('on',!!cur);
      f.querySelectorAll('.facet-opt').forEach(o=>o.classList.toggle('on',o.dataset.v===cur));
    });
  };
  facets().forEach(f=>{
    const id=f.dataset.facet,btn=f.querySelector('.facet-btn'),menu=f.querySelector('.facet-menu');
    btn.addEventListener('click',e=>{
      e.stopPropagation();const willOpen=menu.hidden;closeAll(f);
      if(willOpen){
        menu.hidden=false;
        const r=menu.getBoundingClientRect();
        if(r.bottom>window.innerHeight-8&&r.height<window.innerHeight-100)menu.classList.add('up');
        else menu.classList.remove('up');
        btn.setAttribute('aria-expanded','true');
      }else{menu.hidden=true;btn.setAttribute('aria-expanded','false');}
    });
    menu.addEventListener('click',e=>e.stopPropagation());
    menu.querySelectorAll('.facet-opt').forEach(o=>o.addEventListener('click',()=>{
      FACET[id]=o.dataset.v; sync(); closeAll(); if(onChange)onChange();
    }));
  });
  const rst=document.getElementById('facetReset');
  if(rst)rst.addEventListener('click',()=>{['lang','form','plat','life','use'].forEach(d=>{FACET[d]='';});sync();if(onChange)onChange();});
  document.addEventListener('click',e=>{if(!e.target.closest('.facet'))closeAll();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();});
}
