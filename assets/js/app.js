/*
 * Animotion gallery: renders the catalogue, runs the demos and wires up search, filters, tweaking and copying.
 * Plain JavaScript, no dependencies, works when opened straight from disk (no modules, no network).
 */
(function () {
  'use strict';

  var Data = window.AnimotionData;
  var Highlight = window.AnimotionHighlight;
  if (!Data || !Highlight) return;

  var ANIMATIONS = Data.ANIMATIONS;
  var EASINGS = Data.EASINGS;
  var CATEGORIES = Data.CATEGORIES;

  var STORE = { saved: 'animotion:saved', theme: 'animotion:theme' };
  var RM_CSS = [
    '@media (prefers-reduced-motion: reduce) {',
    '  [class^="am-"],',
    '  [class^="am-"] *,',
    '  [class^="am-"]::before,',
    '  [class^="am-"]::after {',
    '    animation: none !important;',
    '  }',
    '}',
  ].join('\n');

  /* ------------------------------------------------------------------ helpers */

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function icon(id) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  }

  function readJson(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    } catch (e) {
      /* Storage blocked: the choice still applies for this visit. */
    }
  }

  /* Colour maths: an analogous second colour for the {{color2}} token. */
  function hexToRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join('');
  }

  function analogous(hex) {
    var c = hexToRgb(hex).map(function (v) { return v / 255; });
    var max = Math.max(c[0], c[1], c[2]);
    var min = Math.min(c[0], c[1], c[2]);
    var l = (max + min) / 2;
    var d = max - min;
    var h = 0;
    var s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === c[0]) h = ((c[1] - c[2]) / d) % 6;
      else if (max === c[1]) h = (c[2] - c[0]) / d + 2;
      else h = (c[0] - c[1]) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    h = (h + 40) % 360;
    l = Math.min(0.68, Math.max(0.45, l + 0.06));
    var k = function (n) { return (n + h / 30) % 12; };
    var a = s * Math.min(l, 1 - l);
    var f = function (n) { return l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); };
    return rgbToHex(f(0) * 255, f(8) * 255, f(4) * 255);
  }

  function num(n) {
    return String(+Number(n).toFixed(2));
  }

  function easingValue(id) {
    for (var i = 0; i < EASINGS.length; i++) if (EASINGS[i].id === id) return EASINGS[i].value;
    return EASINGS[0].value;
  }

  function easingLabel(id) {
    for (var i = 0; i < EASINGS.length; i++) if (EASINGS[i].id === id) return EASINGS[i].label;
    return id;
  }

  /** Fills the {{tokens}} of an animation's CSS template with the current settings. */
  function fill(template, p) {
    var rgb = hexToRgb(p.color).join(', ');
    return template
      .replace(/\{\{duration\}\}/g, num(p.duration) + 's')
      .replace(/\{\{easing\}\}/g, easingValue(p.easing))
      .replace(/\{\{color2\}\}/g, analogous(p.color))
      .replace(/\{\{color\}\}/g, p.color.toLowerCase())
      .replace(/\{\{rgb\}\}/g, rgb);
  }

  /** Indents the demo markup so "Copy HTML" gives readable code. */
  function prettyHtml(html) {
    var out = [];
    var depth = 0;
    var re = /<(\w+)([^>]*)>([^<]*)<\/\1>|<(\w+)[^>]*>|<\/(\w+)>/g;
    html.replace(re, function (tok, leafTag, a, b, openTag, closeTag) {
      if (closeTag) depth--;
      out.push(new Array(depth + 1).join('  ') + tok);
      if (openTag && !leafTag) depth++;
      return tok;
    });
    return out.join('\n');
  }

  /* ------------------------------------------------------------------ state */

  var saved = new Set(readJson(STORE.saved, []));
  var state = { q: '', cat: 'all' };
  var params = {}; // per-animation tweak values
  var cards = {}; // id -> card element
  var styleEls = {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  ANIMATIONS.forEach(function (a) {
    params[a.id] = { duration: a.duration, easing: a.easing, color: a.color };
  });

  var grid = $('#grid');
  var toast = $('#toast');
  var toastTimer = 0;

  /* ------------------------------------------------------------------ rendering */

  function cardHtml(a) {
    var p = params[a.id];
    var easingOptions = EASINGS.map(function (e) {
      return '<option value="' + e.id + '"' + (e.id === p.easing ? ' selected' : '') + '>' + e.label + '</option>';
    }).join('');
    var easingOff = a.controlEasing === false;
    return (
      '<header class="card__head">' +
      '<div><h3 class="card__title" id="t-' + a.id + '"><a href="#' + a.id + '">' + a.name + '</a></h3>' +
      '<p class="card__meta"><span class="tag">' + a.category + '</span>' +
      (a.tags.indexOf('bars') > -1 ? '<span class="tag">bars</span>' : '') +
      (a.once ? '<span class="tag tag--once">plays once</span>' : '') +
      '</p></div>' +
      '<button class="icon-btn save" type="button" data-act="save" aria-pressed="false" aria-label="Save ' + a.name + '">' + icon('star') + '</button>' +
      '</header>' +
      '<p class="card__use">' + a.use + '</p>' +
      '<div class="stage" data-stage>' + a.html + '</div>' +
      '<div class="card__actions">' +
      '<button class="btn btn--small" type="button" data-act="toggle">' + icon('pause') + '<span>Pause</span></button>' +
      '<button class="btn btn--small" type="button" data-act="replay">' + icon('replay') + '<span>Replay</span></button>' +
      '</div>' +
      '<details class="tweak"><summary>Tweak<span class="tweak__sum" data-sum></span></summary>' +
      '<div class="tweak__grid">' +
      '<div class="field field--wide"><span class="field__label"><label for="dur-' + a.id + '">Duration</label><output aria-live="off" for="dur-' + a.id + '" data-out="duration"></output></span>' +
      '<input id="dur-' + a.id + '" type="range" min="0.2" max="6" step="0.1" value="' + p.duration + '" data-param="duration"></div>' +
      '<div class="field"><label for="ease-' + a.id + '">Easing</label>' +
      '<select id="ease-' + a.id + '" data-param="easing"' + (easingOff ? ' disabled title="Typing uses steps(), so easing does not apply"' : '') + '>' + easingOptions + '</select></div>' +
      '<div class="field"><label for="col-' + a.id + '">Colour</label>' +
      '<input id="col-' + a.id + '" type="color" value="' + p.color + '" data-param="color"></div>' +
      '<button class="btn btn--small tweak__reset" type="button" data-act="reset">' + icon('undo') + '<span>Reset to original</span></button>' +
      '</div></details>' +
      '<div class="code">' +
      '<div class="code__bar"><span class="code__lang">CSS</span><div class="code__btns">' +
      '<button class="btn" type="button" data-act="copy-css">' + icon('copy') + '<span>Copy CSS</span></button>' +
      '<button class="btn" type="button" data-act="copy-html">' + icon('copy') + '<span>Copy HTML</span></button>' +
      '</div></div>' +
      '<pre tabindex="0"><code data-code></code></pre>' +
      '</div>'
    );
  }

  function buildCards() {
    var frag = document.createDocumentFragment();
    ANIMATIONS.forEach(function (a) {
      var el = document.createElement('article');
      el.className = 'card';
      el.id = a.id;
      el.dataset.id = a.id;
      el.setAttribute('aria-labelledby', 't-' + a.id);
      el.innerHTML = cardHtml(a);
      var style = document.createElement('style');
      style.dataset.demo = a.id;
      document.head.appendChild(style);
      styleEls[a.id] = style;
      cards[a.id] = el;
      frag.appendChild(el);
      render(a);
      syncSave(a.id);
    });
    grid.appendChild(frag);
  }

  /** Re-renders one card's CSS (demo + code) from its current settings. */
  function render(a) {
    var p = params[a.id];
    var css = fill(a.css, p);
    styleEls[a.id].textContent = css;
    var card = cards[a.id];
    $('[data-code]', card).innerHTML = Highlight.css(css);
    card.dataset.css = css;
    $('[data-out="duration"]', card).textContent = num(p.duration) + 's';
    $('[data-sum]', card).textContent =
      num(p.duration) + 's · ' + (a.controlEasing === false ? 'steps' : easingLabel(p.easing)) + ' · ' + p.color.toLowerCase();
  }

  function byId(id) {
    for (var i = 0; i < ANIMATIONS.length; i++) if (ANIMATIONS[i].id === id) return ANIMATIONS[i];
    return null;
  }

  /* ------------------------------------------------------------------ play / pause / replay */

  function setPaused(card, paused) {
    card.dataset.paused = paused ? 'true' : 'false';
    var btn = $('[data-act="toggle"]', card);
    btn.innerHTML = icon(paused ? 'play' : 'pause') + '<span>' + (paused ? 'Play' : 'Pause') + '</span>';
    updateToggleAll();
  }

  function replay(a) {
    var card = cards[a.id];
    // Re-inserting the demo markup restarts every animation in it, including pseudo-elements.
    $('[data-stage]', card).innerHTML = a.html;
    if (card.dataset.paused === 'true') setPaused(card, false);
  }

  function updateToggleAll() {
    var anyRunning = Object.keys(cards).some(function (id) {
      return cards[id].dataset.paused !== 'true';
    });
    var btn = $('#toggle-all');
    btn.innerHTML = icon(anyRunning ? 'pause' : 'play') + '<span>' + (anyRunning ? 'Pause all' : 'Play all') + '</span>';
    btn.dataset.running = anyRunning ? 'true' : 'false';
  }

  function toggleAll() {
    var pause = $('#toggle-all').dataset.running === 'true';
    Object.keys(cards).forEach(function (id) {
      setPaused(cards[id], pause);
    });
  }

  // Off-screen demos are paused automatically so a long page stays light.
  function observeStages() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          e.target.closest('.card').dataset.offscreen = e.isIntersecting ? 'false' : 'true';
        });
      },
      { rootMargin: '120px' },
    );
    $$('[data-stage]').forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------ copy */

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); },
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function selectContents(node) {
    var range = document.createRange();
    range.selectNodeContents(node);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function doCopy(btn, text, label, selectNode) {
    copyText(text).then(function (ok) {
      if (ok) {
        var span = $('span', btn);
        var original = span.textContent;
        span.textContent = 'Copied';
        btn.querySelector('use').setAttribute('href', '#i-check');
        showToast(label + ' copied to the clipboard');
        setTimeout(function () {
          span.textContent = original;
          btn.querySelector('use').setAttribute('href', '#i-copy');
        }, 1600);
      } else {
        // Last resort: select the code so Ctrl/Cmd+C works.
        if (selectNode) selectContents(selectNode);
        showToast('Copy was blocked. The code is selected: press Ctrl or ⌘ + C.');
      }
    });
  }

  /* ------------------------------------------------------------------ save */

  function syncSave(id) {
    var btn = $('[data-act="save"]', cards[id]);
    var on = saved.has(id);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function toggleSave(id) {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    writeStore(STORE.saved, Array.from(saved));
    syncSave(id);
    renderChips();
    applyFilters(false);
    showToast((saved.has(id) ? 'Saved ' : 'Removed ') + byId(id).name);
  }

  /* ------------------------------------------------------------------ filtering */

  function matches(a) {
    if (state.cat === 'saved' && !saved.has(a.id)) return false;
    if (state.cat === 'bars' && a.tags.indexOf('bars') < 0) return false;
    if ((state.cat === 'basic' || state.cat === 'advanced' || state.cat === 'effects') && a.category !== state.cat) return false;
    var words = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return true;
    var hay = (a.name + ' ' + a.category + ' ' + a.tags.join(' ') + ' ' + a.use).toLowerCase();
    return words.every(function (w) { return hay.indexOf(w) > -1; });
  }

  function categoryCount(id) {
    if (id === 'all') return ANIMATIONS.length;
    if (id === 'saved') return saved.size;
    return ANIMATIONS.filter(function (a) {
      return id === 'bars' ? a.tags.indexOf('bars') > -1 : a.category === id;
    }).length;
  }

  function renderChips() {
    var list = CATEGORIES.concat([{ id: 'saved', label: 'Saved' }]);
    $('#chips').innerHTML = list
      .map(function (c) {
        return (
          '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' +
          c.label + '<span class="chip__n">' + categoryCount(c.id) + '</span></button>'
        );
      })
      .join('');
  }

  function syncUrl() {
    try {
      var qs = [];
      if (state.q.trim()) qs.push('q=' + encodeURIComponent(state.q.trim()));
      if (state.cat !== 'all') qs.push('cat=' + encodeURIComponent(state.cat));
      history.replaceState(null, '', location.pathname + (qs.length ? '?' + qs.join('&') : '') + location.hash);
    } catch (e) {
      /* Some file:// contexts refuse this; the filters still work. */
    }
  }

  function applyFilters(updateUrl) {
    var shown = 0;
    ANIMATIONS.forEach(function (a) {
      var ok = matches(a);
      cards[a.id].hidden = !ok;
      if (ok) shown++;
    });
    $('#result-count').textContent =
      shown === ANIMATIONS.length
        ? 'Showing all ' + shown + ' animations'
        : 'Showing ' + shown + ' of ' + ANIMATIONS.length + ' animations';
    var empty = $('#empty');
    empty.hidden = shown !== 0;
    if (shown === 0) {
      var onlySaved = state.cat === 'saved' && !state.q.trim();
      $('#empty-title').textContent = onlySaved ? 'Nothing saved yet' : 'No animations match';
      $('#empty-text').textContent = onlySaved
        ? 'Use the star on any card to keep it here.'
        : 'Try a different word, or clear the filters.';
      $('#clear-filters').hidden = onlySaved;
    }
    $$('.chip').forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.dataset.cat === state.cat ? 'true' : 'false');
    });
    if (updateUrl !== false) syncUrl();
  }

  function clearFilters() {
    state.q = '';
    state.cat = 'all';
    $('#search').value = '';
    applyFilters();
  }

  /* ------------------------------------------------------------------ deep links */

  function goToHash(initial) {
    var id = decodeURIComponent(location.hash.slice(1));
    var card = id && cards[id];
    if (!card) return;
    if (card.hidden) clearFilters();
    var target = $$('.card.is-target');
    target.forEach(function (c) { c.classList.remove('is-target'); });
    card.classList.add('is-target');
    card.scrollIntoView({ block: 'center', behavior: initial || reduceMotion.matches ? 'auto' : 'smooth' });
    setTimeout(function () { card.classList.remove('is-target'); }, 2600);
  }

  /* ------------------------------------------------------------------ theme */

  function syncThemeButton() {
    var dark = document.documentElement.dataset.theme === 'dark';
    $('#theme-toggle').setAttribute('aria-pressed', dark ? 'true' : 'false');
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0f1115' : '#f4f1ea');
  }

  /* ------------------------------------------------------------------ hero bars */

  function buildHeroBars() {
    var host = $('#hero-bars');
    var html = '';
    var n = 30;
    for (var i = 0; i < n; i++) {
      var h = 0.22 + 0.78 * Math.abs(Math.sin(i * 0.52 + 0.6));
      var h2 = Math.max(0.12, 1.05 - h * 0.85);
      var d = (1.1 + ((i * 37) % 7) / 8).toFixed(2);
      html +=
        '<span style="--i:' + i + ';--h:' + h.toFixed(2) + ';--h2:' + h2.toFixed(2) + ';--d:' + d + 's;--o:' + h.toFixed(2) + '"></span>';
    }
    host.innerHTML = html;
  }

  /* ------------------------------------------------------------------ events */

  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var card = btn.closest('.card');
    var a = byId(card.dataset.id);
    switch (btn.dataset.act) {
      case 'toggle':
        setPaused(card, card.dataset.paused !== 'true');
        break;
      case 'replay':
        replay(a);
        break;
      case 'save':
        toggleSave(a.id);
        break;
      case 'reset':
        params[a.id] = { duration: a.duration, easing: a.easing, color: a.color };
        $('[data-param="duration"]', card).value = a.duration;
        $('[data-param="easing"]', card).value = a.easing;
        $('[data-param="color"]', card).value = a.color;
        render(a);
        if (a.once) replay(a);
        break;
      case 'copy-css':
        doCopy(btn, card.dataset.css, a.name + ' CSS', $('pre', card));
        break;
      case 'copy-html':
        doCopy(btn, prettyHtml(a.html), a.name + ' HTML', null);
        break;
    }
  });

  grid.addEventListener('input', function (e) {
    var input = e.target.closest('[data-param]');
    if (!input) return;
    var card = input.closest('.card');
    var a = byId(card.dataset.id);
    var key = input.dataset.param;
    params[a.id][key] = key === 'duration' ? parseFloat(input.value) : input.value;
    render(a);
    // One-shot animations have finished by the time you tweak them, so run them again.
    if (a.once) replay(a);
  });

  $('#chips').addEventListener('click', function (e) {
    var chip = e.target.closest('[data-cat]');
    if (!chip) return;
    state.cat = chip.dataset.cat;
    applyFilters();
  });

  var search = $('#search');
  search.addEventListener('input', function () {
    state.q = search.value;
    applyFilters();
  });
  search.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && search.value) {
      e.preventDefault();
      search.value = '';
      state.q = '';
      applyFilters();
    }
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    var typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      search.focus();
      search.select();
    }
  });

  $('#clear-filters').addEventListener('click', clearFilters);
  $('#toggle-all').addEventListener('click', toggleAll);

  $('#theme-toggle').addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    writeStore(STORE.theme, next);
    syncThemeButton();
  });

  $('#copy-rm').addEventListener('click', function (e) {
    doCopy(e.currentTarget, RM_CSS, 'Reduced-motion CSS', $('#rm-code').parentNode);
  });

  window.addEventListener('hashchange', function () { goToHash(false); });

  reduceMotion.addEventListener('change', function () {
    $('#motion-note').hidden = !reduceMotion.matches;
    if (reduceMotion.matches) Object.keys(cards).forEach(function (id) { setPaused(cards[id], true); });
  });

  /* ------------------------------------------------------------------ start */

  $('#stat-total').textContent = ANIMATIONS.length;
  $('#stat-bars').textContent = categoryCount('bars');
  $('#rm-code').innerHTML = Highlight.css(RM_CSS);
  buildHeroBars();
  buildCards();
  observeStages();
  syncThemeButton();

  // Restore filters from the URL (?q=...&cat=...).
  try {
    var qs = new URLSearchParams(location.search);
    state.q = qs.get('q') || '';
    var cat = qs.get('cat');
    if (cat && (cat === 'saved' || CATEGORIES.some(function (c) { return c.id === cat; }))) state.cat = cat;
    search.value = state.q;
  } catch (e) {
    /* Ignore malformed query strings. */
  }

  renderChips();
  applyFilters(false);

  // Visitors who ask for reduced motion get paused demos; they start the ones they want.
  if (reduceMotion.matches) {
    $('#motion-note').hidden = false;
    Object.keys(cards).forEach(function (id) { setPaused(cards[id], true); });
  } else {
    updateToggleAll();
  }

  if (location.hash) requestAnimationFrame(function () { goToHash(true); });
})();
