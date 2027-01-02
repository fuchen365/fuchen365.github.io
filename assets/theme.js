/* 主题切换：默认开发者暗色，可切换浅色；选择存 localStorage */
(function () {
  var KEY = 'fx-theme';
  var root = document.documentElement;
  function get() {
    try { return localStorage.getItem(KEY) || 'dark'; } catch (e) { return 'dark'; }
  }
  function apply(t) {
    root.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
  }
  apply(get());
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>';
  function mount() {
    if (document.getElementById('btnTheme')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'btnTheme'; b.className = 'tbtn tbtn-theme';
    b.setAttribute('aria-label', '切换深浅主题');
    var tools = document.querySelector('.tb-tools');
    if (tools) {
      tools.insertBefore(b, tools.firstChild);
      b.style.marginRight = '6px';
    } else {
      b.style.cssText = 'position:fixed;top:14px;right:104px;z-index:40';
      document.body.appendChild(b);
    }
    function paint() {
      var light = root.getAttribute('data-theme') === 'light';
      b.innerHTML = light ? MOON : SUN;
      b.title = light ? '切换到暗色主题' : '切换到浅色主题';
    }
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next); paint();
    });
    paint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

/* 顶栏：按当前路径高亮 / 「更多」下拉二级菜单 */
(function () {
  function init() {
    var nav = document.querySelector('.tb-nav');
    if (!nav) return;
    var here = location.pathname.replace(/\/index\.html$/, '/');
    var more = document.getElementById('tbMore');
    var btn = document.getElementById('tbMoreBtn');
    var anyInner = false;
    nav.querySelectorAll('a[href]').forEach(function (a) {
      var u = new URL(a.getAttribute('href'), location.href);
      var p = u.pathname.replace(/\/index\.html$/, '/');
      if (p === here) {
        a.classList.add('on');
        if (a.closest('.tb-menu')) anyInner = true;
      } else {
        a.classList.remove('on');
      }
    });
    if (more && btn) {
      more.classList.toggle('has-active', anyInner);
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = more.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) {
        if (!more.contains(e.target)) {
          more.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          more.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
