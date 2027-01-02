/* fuchen365 全站搜索：覆盖所有分类、专题与标签数据 */
(function () {
  'use strict';
  if (window.__FC_SEARCH_READY__) return;
  window.__FC_SEARCH_READY__ = true;

  const ov = document.getElementById('ssOverlay');
  if (!ov) return;
  const inp = document.getElementById('ssInput');
  const res = document.getElementById('ssResults');
  const cnt = document.getElementById('ssCount');
  const hint = document.getElementById('ssHint');
  const btn = document.getElementById('btnSearch');
  const sbInp = document.getElementById('search');

  const pre = /\/(cat|topics|docs|standalone)\//.test(location.pathname) ? '../' : '';

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
  }[c]));

  const CAT = {
    ai: 'AI 与大模型', dev: '开发者工具',
    closed: '闭源免费', apps: '手机应用', desktop: '电脑软件',
    tools: '刷机与系统工具', crossos: '跨系统运行', aosp: 'AOSP 与类原生',
    mods: 'HyperOS 魔改', modules: 'Root 与系统模块',
    kernel: '设备内核与设备树', roms: '设备 ROM 与固件'
  };
  const PAGES = {
    software: ['可安装的软件', 'topics/software.html'],
    pissarro: ['MT6877 设备', 'topics/pissarro.html'],
    system: ['ROM、移植与跨系统', 'topics/system.html'],
    toolchain: ['建站、服务器与开发', 'topics/toolchain.html'],
    localai: ['本地 AI 与编码', 'topics/localai.html']
  };
  const PAGE_ONLY = {
    ai: 'cat/?c=ai', dev: 'cat/?c=dev', 
    closed: 'cat/?c=closed', apps: 'cat/?c=apps',
    tools: 'cat/?c=tools', crossos: 'cat/?c=crossos', aosp: 'cat/?c=aosp',
    mods: 'cat/?c=mods', modules: 'cat/?c=modules',
    kernel: 'cat/?c=kernel', roms: 'cat/?c=roms', desktop: 'cat/?c=desktop'
  };

  const DATA = (typeof SITE_DATA !== 'undefined' && SITE_DATA) || {};
  const INDEX = [];
  const seen = new Set();
  Object.keys(DATA).forEach(k => {
    if (!Array.isArray(DATA[k])) return;
    DATA[k].forEach(a => {
      if (!a || !a.full || seen.has(a.full)) return;
      seen.add(a.full);
      const tags = [];
      const push = t => { if (t && !tags.includes(t)) tags.push(t); };
      if (a.dev) push('设备专题');
      (a.also || []).forEach(t => { if (PAGES[t]) push(PAGES[t][0]); else if (CAT[t]) push(CAT[t]); });
      if (PAGES[k]) push(PAGES[k][0]); else push(CAT[k] || k);
      const subs = Object.values(a.subs || {}).join(' ');
      const text = [a.name, a.full, a.desc, a.intro, (a.feats || []).join(' '),
        a.sub, a.owner, a.maintainer, a.lang, subs, tags.join(' ')].join(' ').toLowerCase();
      const page = PAGES[k] ? PAGES[k][1] : (PAGE_ONLY[k] || 'browse.html?tab=projects');
      INDEX.push({ a, text, tags, page: pre + page });
    });
  });

  let shownAll = false;
  let lastQ = '';
  const LIMIT = 24;

  function score(it, q) {
    const a = it.a;
    const name = (a.name || '').toLowerCase();
    const full = (a.full || '').toLowerCase();
    const sub = (a.sub || '').toLowerCase();
    const intro = (a.intro || '').toLowerCase();
    let s = 0;
    if (full === q || name === q) s += 120;
    if (name.startsWith(q)) s += 65;
    if (full.includes(q)) s += 40;
    if (name.includes(q)) s += 35;
    if (sub.includes(q)) s += 20;
    if (intro.includes(q)) s += 12;
    if (it.text.includes(q)) s += 5;
    s += Math.min((a.platforms || []).length, 4) * 1.5;
    if (a.archived) s -= 2;
    return s;
  }

  function rowHTML(it) {
    const a = it.a;
    const tags = it.tags.slice(0, 3).map(t => `<em>${esc(t)}</em>`).join('');
    const meta = [a.lang && a.lang !== '—' ? a.lang : '', a.stars != null && a.stars >= 0 ? '★ ' + a.stars : '', a.archived ? '已归档' : ''].filter(Boolean).join(' · ');
    return `<div class="ss-item">
      <div class="ss-i-top"><a class="ss-i-name" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.name)}</a><span class="ss-tags">${tags}</span></div>
      <div class="ss-i-desc">${esc(a.intro || a.desc || '')}</div>
      <div class="ss-i-foot"><code>${esc(a.full)}</code><span>${esc(meta)}</span><a class="ss-i-page" href="${esc(it.page)}" title="在站内查看">站内查看</a></div>
    </div>`;
  }

  const DEV_RE = /mt6877|pissarro|ruby|note\s*11|天玑\s*9[02]0|天玑\s*1080|天玑\s*7050|hydrogen/i;
  const GENERIC = ['跨平台', 'Web', 'Linux', 'Windows', 'macOS', '服务端', '通用'];
  const CLOSED_SET = new Set(((window.SITE_DATA || {}).closed || []).map(a => a.full));
  function rank(a) {
    const devBound = DEV_RE.test([a.full, a.name, a.intro || a.desc || ''].join(' ')) ? 1 : 0;
    const generic = (a.platforms || []).some(p => GENERIC.includes(p)) ? 0 : 1;
    return [Number(!!a.archived), Number(CLOSED_SET.has(a.full)), devBound, generic,
      Number(!!a.no_release), (a.update && a.update < '2024-01-01') ? 1 : 0,
      -Math.min(Math.max(a.stars || 0, 0), 200000)];
  }
  function byDev(x, y) {
    const r1 = rank(x), r2 = rank(y);
    for (let i = 0; i < r1.length; i++) if (r1[i] !== r2[i]) return r1[i] - r2[i];
    return String(x.name || '').localeCompare(String(y.name || ''));
  }

  function doSearch(q, forceAll) {
    lastQ = q;
    if (forceAll) shownAll = true;
    else shownAll = false;
    q = (q || '').trim().toLowerCase();
    if (!q) {
      cnt.textContent = INDEX.length + ' 项收录';
      hint.style.display = 'block';
      res.innerHTML = '<div class="ss-empty-min">输入关键词检索全站项目、分类与标签。' +
        '<div class="ss-quick">' + ['Ollama', 'Docker', 'Rust', 'Hugo', 'Caddy', 'F-Droid']
          .map(t => `<button type="button" data-q="${t}">${t}</button>`).join('') + '</div></div>';
      return;
    }
    hint.style.display = 'none';
    const hits = INDEX.filter(it => it.text.includes(q)).sort((x, y) => score(y, q) - score(x, q) || byDev(x.a, y.a));
    cnt.textContent = '命中 ' + hits.length + ' 项';
    if (!hits.length) {
      res.innerHTML = '<div class="ss-none">没有匹配的项目，试试更短的关键词。</div>';
      return;
    }
    const list = shownAll ? hits : hits.slice(0, LIMIT);
    res.innerHTML = list.map(rowHTML).join('') +
      (!shownAll && hits.length > LIMIT
        ? `<button class="ss-more" type="button">展开其余 ${hits.length - LIMIT} 项</button>` : '');
  }

  function open(showInput) {
    ov.hidden = false;
    document.body.classList.add('ss-open');
    doSearch(inp.value);
    if (showInput !== false) setTimeout(() => inp.focus(), 0);
  }
  function close() {
    ov.hidden = true;
    document.body.classList.remove('ss-open');
  }

  inp.addEventListener('input', () => {
    if (sbInp && sbInp.value !== inp.value) {
      sbInp.value = inp.value;
      sbInp.dispatchEvent(new Event('input', { bubbles: true }));
    }
    doSearch(inp.value);
  });
  if (sbInp) {
    sbInp.addEventListener('input', () => {
      if (inp.value !== sbInp.value) inp.value = sbInp.value;
      if (sbInp.value.trim()) open(false); else close();
      doSearch(inp.value);
    });
  }
  if (btn) btn.addEventListener('click', () => { if (ov.hidden) open(true); else close(); });
  document.getElementById('ssClose').addEventListener('click', () => { close(); if (sbInp) sbInp.focus(); });
  ov.addEventListener('click', e => {
    if (e.target === ov) { close(); return; }
    const qbtn = e.target.closest('.ss-quick button');
    if (qbtn) { inp.value = qbtn.dataset.q; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); return; }
    if (e.target.closest('.ss-more')) { doSearch(lastQ, true); return; }
    if (e.target.closest('a')) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !ov.hidden) { close(); return; }
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '')) {
      e.preventDefault(); e.stopPropagation(); open(true);
    }
  }, true);

  doSearch('');
})();
