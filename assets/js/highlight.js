/*
 * A very small CSS syntax highlighter, enough for the snippets in this gallery (no Prism needed).
 * It works line by line and escapes everything, so the text it returns is safe to assign to innerHTML.
 * The highlighted text is character-for-character the input: only <span> wrappers are added.
 */
(function () {
  'use strict';

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function wrap(cls, text) {
    return '<span class="tok-' + cls + '">' + esc(text) + '</span>';
  }

  // Values: functions, hex colours, numbers with units, quoted strings, custom properties.
  var VALUE = /(\/\*[\s\S]*?\*\/)|('[^']*'|"[^"]*")|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|ch|%|s|ms|deg|vh|vw)?(?![\w.]))|(var\(--[\w-]+\))|([a-z-]+)(?=\()/g;

  function highlightValue(text) {
    var out = '';
    var last = 0;
    var m;
    VALUE.lastIndex = 0;
    while ((m = VALUE.exec(text))) {
      out += esc(text.slice(last, m.index));
      if (m[1]) out += wrap('comment', m[1]);
      else if (m[2]) out += wrap('string', m[2]);
      else if (m[3]) out += wrap('color', m[3]);
      else if (m[4]) out += wrap('number', m[4]);
      else if (m[5]) out += wrap('var', m[5]);
      else out += wrap('fn', m[6]);
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }

  function highlightSelector(text) {
    // .class names, ::pseudo, @at-rule names, keyframe steps (0%, from, to).
    return esc(text)
      .replace(/(@[\w-]+)(\s+)([\w-]+)/, '<span class="tok-atrule">$1</span>$2<span class="tok-name">$3</span>')
      .replace(/(\.[\w-]+)/g, '<span class="tok-sel">$1</span>')
      .replace(/(::?[\w-]+(?:\([^)]*\))?)/g, '<span class="tok-pseudo">$1</span>')
      .replace(/(^|[\s,])((?:\d+%|from|to))(?=[\s,{])/g, '$1<span class="tok-step">$2</span>');
  }

  function highlightCss(code) {
    var inComment = false;
    return code
      .split('\n')
      .map(function (line) {
        if (inComment || /^\s*\/\*/.test(line)) {
          inComment = !/\*\//.test(line);
          return wrap('comment', line);
        }
        var prop = /^(\s*)(--[\w-]+|[a-z-]+)(\s*:\s*)(.*)$/.exec(line);
        if (prop && !/\{\s*$/.test(line)) {
          return esc(prop[1]) + wrap('prop', prop[2]) + esc(prop[3]) + highlightValue(prop[4]);
        }
        if (/\{\s*$/.test(line) || /^\s*[\w.:#@%, -]+,\s*$/.test(line) || /^\s*[}]\s*$/.test(line)) {
          return highlightSelector(line);
        }
        // Continuation lines of multi-line values (gradients, multiple animations, shadows).
        return highlightValue(line);
      })
      .join('\n');
  }

  window.AnimotionHighlight = { css: highlightCss, escape: esc };
})();
