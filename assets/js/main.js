(function () {
  'use strict';

  var html = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var I18N = window.SECNOTES_I18N || {};

  /* ---------------- 主题切换（sun / moon，本地持久化） ---------------- */
  var themeBtn = document.getElementById('theme-btn');
  function applyTheme(t) {
    html.dataset.theme = t;
    html.style.colorScheme = t;
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', t === 'dark' ? (I18N.toLight || 'Switch to light mode') : (I18N.toDark || 'Switch to dark mode'));
    }
  }
  if (themeBtn) {
    applyTheme(html.dataset.theme === 'dark' ? 'dark' : 'light');
    themeBtn.addEventListener('click', function () {
      var next = html.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------------- 移动端导航 ---------------- */
  var hamburger = document.getElementById('hamburger');
  var nav = document.getElementById('main-nav');
  function setNav(open) {
    if (!nav || !hamburger) return;
    nav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? (I18N.closeNav || 'Close navigation menu') : (I18N.openNav || 'Open navigation menu'));
  }
  if (hamburger && nav) {
    hamburger.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); hamburger.focus(); }
    });
  }

  /* ---------------- Toast ---------------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1600);
  }

  /* ---------------- 点赞 / 分享 ---------------- */
  var likeBtn = document.getElementById('like-btn');
  var likeN = document.getElementById('like-n');
  if (likeBtn && likeN) {
    var likeBase = parseInt(likeN.textContent, 10) || 0;
    likeBtn.addEventListener('click', function () {
      var pressed = likeBtn.getAttribute('aria-pressed') === 'true';
      likeBtn.setAttribute('aria-pressed', pressed ? 'false' : 'true');
      likeBtn.classList.toggle('liked', !pressed);
      likeBtn.setAttribute('aria-label', pressed ? (I18N.like || 'Like') : (I18N.unlike || 'Unlike'));
      likeN.textContent = String(likeBase + (pressed ? 0 : 1));
      showToast(pressed ? (I18N.unliked || 'Like removed') : (I18N.liked || 'Liked'));
    });
  }

  var shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    var copyLink = function () {
      var copied = function () { showToast(I18N.linkCopied || 'Link copied'); };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = location.href;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); copied(); } catch (e) {}
        ta.remove();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(location.href).then(copied, fallback);
      } else {
        fallback();
      }
    };
    shareBtn.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: document.title, url: location.href }).catch(function () { copyLink(); });
      } else {
        copyLink();
      }
    });
  }

  /* ---------------- 代码复制 ---------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.code .copy'), function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.closest('.code');
      var codeEl = wrap ? wrap.querySelector('code') : null;
      if (!codeEl) return;
      var code = codeEl.innerText;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = I18N.copied || 'Copied';
        showToast(I18N.codeCopied || 'Code copied');
        setTimeout(function () { btn.textContent = old; }, 1500);
      };
      var fail = function () { showToast(I18N.copyFailed || 'Copy failed'); };
      var copied = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = code;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        ta.remove();
      } catch (e) { copied = false; }
      if (copied) { done(); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(done, fail);
      } else {
        fail();
      }
    });
  });

  /* ---------------- 阅读进度 ---------------- */
  var bar = document.getElementById('progressBar');
  function updateProgress() {
    if (!bar) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.width = (p * 100) + '%';
    var pct = document.getElementById('tocPct');
    if (pct) pct.textContent = Math.round(p * 100) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ---------------- 回到顶部 ---------------- */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () { toTop.classList.toggle('show', window.scrollY > 400); }, { passive: true });
    toTop.addEventListener('click', function () {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------------- 搜索（客户端索引 index.json） ---------------- */
  var dialog = document.getElementById('searchDialog');
  var searchBtn = document.getElementById('search-btn');
  var form = document.getElementById('searchForm');
  var input = document.getElementById('searchInput');
  var closeBtn = document.getElementById('searchClose');
  var hint = document.getElementById('searchHint');
  var resultList = document.getElementById('searchResults');
  var emptyEl = document.getElementById('searchEmpty');
  var indexUrl = document.body.getAttribute('data-search-index') || '/index.json';
  var indexPromise = null;
  var items = null;
  var reqSeq = 0;
  var debounceTimer = 0;

  function loadIndex() {
    if (indexPromise) return indexPromise;
    indexPromise = fetch(indexUrl, { credentials: 'same-origin' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        items = Array.isArray(data) ? data : [];
        return items;
      });
    return indexPromise;
  }

  function makeEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function setSearchState(which, msg) {
    if (hint) hint.hidden = which !== 'hint';
    if (resultList) resultList.hidden = which !== 'results';
    if (emptyEl) {
      emptyEl.hidden = which !== 'empty' && which !== 'error';
      if (msg) emptyEl.textContent = msg;
    }
  }

  function renderResults(q) {
    if (!resultList || !emptyEl) return;
    var query = String(q || '').trim().toLowerCase();
    if (!query) {
      resultList.replaceChildren();
      setSearchState('hint');
      return;
    }
    if (!items) {
      setSearchState('error', I18N.searchError || 'Search index is unavailable');
      return;
    }
    var terms = query.split(/\s+/).filter(Boolean);
    var matched = items.filter(function (it) {
      var hay = ((it.title || '') + ' ' + (it.summary || '') + ' ' +
        (it.tags || []).join(' ') + ' ' + (it.categories || []).join(' ')).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    }).slice(0, 8);

    resultList.replaceChildren();
    if (!matched.length) {
      setSearchState('empty', I18N.searchNoResults || 'No matching articles');
      return;
    }
    matched.forEach(function (it) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = it.permalink || '#';
      a.appendChild(makeEl('span', 'search-result-title', it.title || ''));
      var meta = [];
      if (it.date) meta.push(it.date);
      if (it.categories && it.categories.length) meta.push(it.categories[0]);
      if (meta.length) a.appendChild(makeEl('span', 'search-result-meta', meta.join(' · ')));
      if (it.summary) a.appendChild(makeEl('span', 'search-result-summary', it.summary));
      li.appendChild(a);
      resultList.appendChild(li);
    });
    setSearchState('results');
  }

  function onQuery() {
    var q = input ? input.value : '';
    if (!q.trim()) { renderResults(''); return; }
    var mySeq = ++reqSeq;
    if (!items) {
      loadIndex().then(function () {
        if (mySeq === reqSeq) renderResults(q);
      }).catch(function () {
        if (mySeq !== reqSeq) return;
        indexPromise = null;
        items = null;
        setSearchState('error', I18N.searchError || 'Search index is unavailable');
      });
      return;
    }
    renderResults(q);
  }

  function openSearch() {
    if (!dialog || !input) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
      input.focus();
      onQuery();
    }
  }

  if (dialog && searchBtn && input) {
    searchBtn.addEventListener('click', openSearch);
    document.addEventListener('keydown', function (e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target;
      var tag = (t && t.tagName ? t.tagName : '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || (t && t.isContentEditable)) return;
      if (dialog.open) return;
      e.preventDefault();
      openSearch();
    });
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); onQuery(); });
    input.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(onQuery, 120);
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () {
      if (input) input.value = '';
      clearTimeout(debounceTimer);
      reqSeq++;
      if (resultList) resultList.replaceChildren();
      setSearchState('hint');
    });
  }

  /* ---------------- 目录滚动高亮（scroll 驱动） ---------------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-body a[href^="#"]'));
  tocLinks.forEach(function (a) { if (!a.title) a.title = (a.textContent || '').trim(); });
  if (tocLinks.length) {
    var map = {};
    tocLinks.forEach(function (a) {
      var raw = a.getAttribute('href').slice(1);
      var key;
      try { key = decodeURIComponent(raw); } catch (e) { key = raw; }
      if (!map[key]) map[key] = [];
      map[key].push(a);
    });
    // 移动端目录：点条目跳转后自动收起，避免挡住正文
    document.querySelectorAll('.toc-mobile .toc-body a').forEach(function (a) {
      a.addEventListener('click', function () {
        var d = a.closest('details');
        if (d) d.open = false;
      });
    });
    var targets = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var tocTick = false;
    function updateToc() {
      tocTick = false;
      if (!targets.length) return;
      var y = window.scrollY + 160;
      var current = null;
      for (var i = 0; i < targets.length; i++) {
        var top = targets[i].getBoundingClientRect().top + window.scrollY;
        if (top <= y) current = targets[i];
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = targets[targets.length - 1];
      }
      tocLinks.forEach(function (l) { l.classList.remove('active'); l.removeAttribute('aria-current'); });
      if (current) {
        var links = map[current.id] || [];
        links.forEach(function (link) { link.classList.add('active'); link.setAttribute('aria-current', 'location'); });
      }
    }
    function onTocScroll() {
      updateToc();
    }
    window.addEventListener('scroll', onTocScroll, { passive: true });
    window.addEventListener('resize', onTocScroll);
    updateToc();
  }
})();
