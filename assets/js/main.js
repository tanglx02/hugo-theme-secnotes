(function () {
  'use strict';

  var html = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var I18N = window.SECNOTES_I18N || {};

  /* ---------------- 头像图片失败兜底：换成单字（不外链破版） ---------------- */
  Array.prototype.forEach.call(document.querySelectorAll('img.big, img.avatar, img.nav-avatar'), function (img) {
    var fallback = function () {
      if (!img.parentNode) return;
      var s = document.createElement('span');
      s.className = img.className;
      s.setAttribute('aria-hidden', 'true');
      s.textContent = img.getAttribute('data-fallback') || '墨';
      img.parentNode.replaceChild(s, img);
    };
    if (img.complete && img.naturalWidth === 0) { fallback(); return; }
    img.addEventListener('error', fallback);
  });

  /* ---------------- 主题切换（sun / moon，本地持久化） ---------------- */
  var themeBtn = document.getElementById('theme-btn');
  function applyTheme(t) {
    html.dataset.theme = t;
    html.style.colorScheme = t;
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', t === 'dark' ? (I18N.toLight || 'Switch to light mode') : (I18N.toDark || 'Switch to dark mode'));
      themeBtn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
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

  /* ---------------- Toast（role=status 常驻，内容变化播报；2000ms 清除） ---------------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
  }

  /* ---------------- 复制文本（textarea + execCommand 优先，clipboard 兜底） ---------------- */
  function copyText(text, onOk, onFail) {
    var copied = false;
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
      ta.remove();
    } catch (e) { copied = false; }
    if (copied) { onOk(); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onOk, onFail);
    } else {
      onFail();
    }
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
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      var t = e.target;
      if (t && t.closest && (t.closest('#main-nav') || t.closest('#hamburger'))) return;
      setNav(false);
    });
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
    shareBtn.addEventListener('click', function () {
      var ok = function () { showToast(I18N.linkCopied || 'Link copied'); };
      var fail = function () { showToast(I18N.copyFailed || 'Copy failed'); };
      if (navigator.share) {
        navigator.share({ title: document.title, url: location.href }).catch(function () {
          copyText(location.href, ok, fail);
        });
      } else {
        copyText(location.href, ok, fail);
      }
    });
  }

  /* ---------------- 标题锚点复制（h2/h3 尾部 #） ---------------- */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.h-anchor') : null;
    if (!a) return;
    e.preventDefault();
    var href = a.getAttribute('href') || '';
    var url;
    try { url = new URL(href, location.href).href; } catch (err) { url = location.href.split('#')[0] + href; }
    copyText(url, function () {
      showToast(I18N.linkCopied || 'Link copied');
      try { history.replaceState(null, '', href); } catch (err2) {}
    }, function () {
      showToast(I18N.copyFailed || 'Copy failed');
    });
  });

  /* ---------------- 代码复制（COPY → COPIED，同时 toast） ---------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.code .copy'), function (btn) {
    var origText = btn.textContent;
    var origLabel = btn.getAttribute('aria-label') || '';
    btn.addEventListener('click', function () {
      var wrap = btn.closest('.code');
      var codeEl = wrap ? wrap.querySelector('code') : null;
      if (!codeEl) return;
      var done = function () {
        btn.textContent = I18N.copiedShort || 'COPIED';
        btn.setAttribute('aria-label', I18N.copied || 'Copied');
        showToast(I18N.codeCopied || 'Code copied');
        setTimeout(function () {
          btn.textContent = origText;
          btn.setAttribute('aria-label', origLabel);
        }, 1500);
      };
      var fail = function () { showToast(I18N.copyFailed || 'Copy failed'); };
      copyText(codeEl.innerText, done, fail);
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
  var countEl = document.getElementById('searchCount');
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

  function tpl(str, token, value) {
    return String(str || '').split(token).join(value);
  }

  function announce(text) {
    if (!countEl) return;
    countEl.textContent = '';
    if (text) countEl.textContent = text;
  }

  function setSearchState(which, msg) {
    if (hint) hint.hidden = which !== 'hint';
    if (resultList) resultList.hidden = which !== 'results';
    if (emptyEl) {
      var showEmpty = which === 'empty' || which === 'error' || which === 'loading';
      emptyEl.hidden = !showEmpty;
      if (msg !== undefined) emptyEl.textContent = msg;
    }
  }

  function emptyMessage(raw) {
    return tpl(I18N.searchEmptyFor || '没有匹配「__Q__」的文章。试试更短的关键词。', '__Q__', raw);
  }

  function renderResults(q) {
    if (!resultList || !emptyEl) return;
    var raw = String(q || '').trim();
    var query = raw.toLowerCase();
    if (!query) {
      resultList.replaceChildren();
      setSearchState('hint', '');
      announce('');
      return;
    }
    if (!items) {
      var um = I18N.searchUnavailable || '搜索暂时不可用，请稍后重试';
      setSearchState('error', um);
      announce(um);
      return;
    }
    var terms = query.split(/\s+/).filter(Boolean);
    var all = items.filter(function (it) {
      var hay = ((it.title || '') + ' ' + (it.summary || '') + ' ' +
        (it.tags || []).join(' ') + ' ' + (it.categories || []).join(' ')).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    var matched = all.slice(0, 8);

    resultList.replaceChildren();
    if (!matched.length) {
      var em = emptyMessage(raw);
      setSearchState('empty', em);
      announce(em);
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
    if (all.length > 8) {
      var more = document.createElement('li');
      more.className = 'search-more';
      more.textContent = tpl(I18N.searchMore || '仅显示前 8 条，共 __N__ 条', '__N__', all.length);
      resultList.appendChild(more);
    }
    setSearchState('results', '');
    announce(tpl(I18N.searchCount || '找到 __N__ 篇相关文章', '__N__', all.length));
  }

  function onQuery() {
    var q = input ? input.value : '';
    if (!String(q).trim()) { renderResults(''); return; }
    var mySeq = ++reqSeq;
    if (!items) {
      setSearchState('loading', I18N.searching || '正在搜索…');
      loadIndex().then(function () {
        if (mySeq !== reqSeq) return;
        renderResults(q);
      }).catch(function (err) {
        if (mySeq !== reqSeq) return;
        console.warn('[search] index unavailable:', err);
        indexPromise = null;
        items = null;
        var um = I18N.searchUnavailable || '搜索暂时不可用，请稍后重试';
        setSearchState('error', um);
        announce(um);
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
      if (e.isComposing || e.keyCode === 229) return;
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
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dialog.open) { e.preventDefault(); dialog.close(); }
    });
    dialog.addEventListener('close', function () {
      if (input) input.value = '';
      clearTimeout(debounceTimer);
      reqSeq++;
      if (resultList) resultList.replaceChildren();
      if (emptyEl) emptyEl.textContent = '';
      setSearchState('hint', '');
      announce('');
      if (searchBtn) searchBtn.focus();
    });
  }

  /* ---------------- 目录滚动高亮（桌面 .toc-body + 移动 .toc-m-body 共用） ---------------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-body a[href^="#"], .toc-m-body a[href^="#"]'));
  tocLinks.forEach(function (a) { if (!a.title) a.title = (a.textContent || '').trim(); });
  if (tocLinks.length) {
    var map = {};
    tocLinks.forEach(function (a) {
      var raw = a.getAttribute('href').slice(1);
      var id = raw;
      try { id = decodeURIComponent(raw); } catch (e) {}
      (map[id] = map[id] || []).push(a);
      if (raw !== id) { (map[raw] = map[raw] || []).push(a); }
    });
    var targets = [];
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el && targets.indexOf(el) === -1) targets.push(el);
    });
    function setActive(current) {
      tocLinks.forEach(function (l) { l.classList.remove('active'); l.removeAttribute('aria-current'); });
      if (!current) return;
      var links = map[current.id] || [];
      links.forEach(function (link) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'location');
      });
    }
    function updateToc() {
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
      setActive(current);
    }
    window.addEventListener('scroll', updateToc, { passive: true });
    window.addEventListener('resize', updateToc);
    updateToc();
  }
})();
