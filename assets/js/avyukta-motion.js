/* =========================================================================
   AVYUKTA GLOBAL KINETIC LETTER-BY-LETTER & SCROLL-REVEAL MOTION SYSTEM
   Uses CSS `translate` + `@keyframes` (`fill-mode: both`) so existing card
   `transform` / `box-shadow` hover transitions and marquee animations stay intact.
   ========================================================================= */
(function (global, doc) {
  'use strict';

  var STYLE_ID = 'avy-motion-styles';
  var REDUCED_MOTION = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HEADING_SELECTOR = '.avy-hero-title, .avy-svc-heading, .avy-why-title, .avy-mrv-heading, .avy-fx-heading, .avy-demo-title, .avy-sd-title';

  function injectStyles() {
    if (doc.getElementById(STYLE_ID)) return;
    var style = doc.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '@keyframes avyFadeInUp {',
      '  0% { opacity: 0; translate: 0 22px; }',
      '  100% { opacity: 1; translate: 0 0; }',
      '}',
      '@keyframes avyCharIn {',
      '  0% { opacity: 0; translate: 0 10px; }',
      '  100% { opacity: 1; translate: 0 0; }',
      '}',
      'html.avy-motion-on .avy-reveal {',
      '  opacity: 0;',
      '  translate: 0 14px;',
      '}',
      'html.avy-motion-on .avy-reveal.is-inview {',
      '  animation: avyFadeInUp 0.36s cubic-bezier(0.22, 1, 0.36, 1) var(--avy-delay, 0ms) both;',
      '}',
      '.avy-word {',
      '  display: inline-block;',
      '  white-space: nowrap;',
      '}',
      '.avy-char {',
      '  display: inline-block;',
      '}',
      'html.avy-motion-on .avy-split-heading:not(.is-inview) .avy-char {',
      '  opacity: 0;',
      '  translate: 0 10px;',
      '}',
      'html.avy-motion-on .avy-split-heading.is-inview .avy-char {',
      '  animation: avyCharIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) var(--char-delay, 0ms) both;',
      '}',
      'html.avy-motion-on .avy-split-heading .avy-mrv-highlight,',
      'html.avy-motion-on .avy-split-heading .avy-fx-highlight {',
      '  background: none;',
      '  -webkit-background-clip: border-box;',
      '  background-clip: border-box;',
      '  -webkit-text-fill-color: currentColor;',
      '}',
      'html.avy-motion-on .avy-split-heading .avy-mrv-highlight .avy-char,',
      'html.avy-motion-on .avy-split-heading .avy-fx-highlight .avy-char {',
      '  background: linear-gradient(120deg, #057f99 0%, #0aaac4 100%);',
      '  -webkit-background-clip: text;',
      '  background-clip: text;',
      '  -webkit-text-fill-color: transparent;',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  html.avy-motion-on .avy-reveal,',
      '  html.avy-motion-on .avy-reveal.is-inview,',
      '  html.avy-motion-on .avy-split-heading:not(.is-inview) .avy-char,',
      '  html.avy-motion-on .avy-split-heading.is-inview .avy-char {',
      '    opacity: 1 !important;',
      '    translate: none !important;',
      '    filter: none !important;',
      '    animation: none !important;',
      '  }',
      '}'
    ].join('\n');
    (doc.head || doc.documentElement).appendChild(style);
  }

  var STAGGER_GROUPS = [
    { selector: '.avy-hero-subtitle, .avy-hero-search-row', step: 55, max: 110 },
    { selector: '.avy-bento-grid .avy-bento-card, .avy-bento-grid .avy-stat-card', step: 50, max: 160 },
    { selector: '.avy-svc-section .avy-svc-eyebrow, .avy-svc-section .avy-svc-header-right, .avy-svc-section .avy-svc-cta', step: 50, max: 100 },
    { selector: '.avy-svc-section .avy-svc-card', step: 45, max: 150 },
    { selector: '.avy-why-wrap .avy-why-eyebrow, .avy-why-wrap .avy-why-footer-row', step: 50, max: 100 },
    { selector: '.avy-why-wrap .avy-why-card', step: 50, max: 150 },
    { selector: '.avy-mrv-section .avy-mrv-eyebrow, .avy-mrv-section .avy-mrv-header-right, .avy-mrv-section .avy-mrv-marquee-outer', step: 50, max: 110 },
    { selector: '#matrixTable .avy-fx-eyebrow, #matrixTable .avy-fx-header-right', step: 45, max: 90 },
    { selector: '#matrixTable .avy-fx-svc-card', step: 40, max: 160 },
    { selector: '#ai-crm-showcase .avy-aicrm-shell', step: 0, max: 0 },
    { selector: '#ai-crm-showcase .avy-aicrm-row', step: 45, max: 135 },
    { selector: '#ai-crm-showcase .avy-aicrm-bottom', step: 60, max: 60 },
    { selector: '#book-demo .avy-demo-eyebrow, #book-demo .avy-demo-bottom, #book-demo .avy-demo-footer', step: 45, max: 120 },
    { selector: '.avy-sd-kicker, .avy-sd-summary, .avy-sd-specs, .avy-sd-actions, .avy-sd-panel, .avy-sd-others h2', step: 45, max: 140 },
    { selector: '#avySdGrid .avy-sd-tile', step: 25, max: 160 },
    { selector: '#avySdOtherGrid .avy-sd-other-card', step: 35, max: 150 }
  ];

  var io = null;
  var isMutatingHeading = false;

  function revealEl(el) {
    if (!el || el.classList.contains('is-inview')) return;
    el.classList.add('is-inview');
    if (io) io.unobserve(el);
  }

  function splitHeadingIntoChars(heading) {
    if (!heading || REDUCED_MOTION) return false;
    var plain = (heading.textContent || '').replace(/\s+/g, ' ').trim();
    if (!plain || plain.indexOf('Loading service') === 0) return false;

    isMutatingHeading = true;
    try {
      heading.setAttribute('aria-label', plain);
      var counter = { idx: 0 };

      function transformChildren(parent) {
        var nodes = Array.prototype.slice.call(parent.childNodes);
        for (var i = 0; i < nodes.length; i++) {
          var node = nodes[i];
          if (node.nodeType === 3) {
            var raw = node.nodeValue || '';
            var trimmed = raw.replace(/\s+/g, ' ');
            if (!trimmed || trimmed === ' ') {
              var hasPrev = node.previousSibling && node.previousSibling.nodeName !== 'BR';
              var hasNext = node.nextSibling && node.nextSibling.nodeName !== 'BR';
              if (trimmed === ' ' && hasPrev && hasNext) {
                node.nodeValue = ' ';
              } else {
                parent.removeChild(node);
              }
              continue;
            }

            var frag = doc.createDocumentFragment();
            var parts = trimmed.split(/(\s+)/);
            for (var p = 0; p < parts.length; p++) {
              var part = parts[p];
              if (!part) continue;
              if (/^\s+$/.test(part)) {
                var keepEdgeSpace = (p > 0 && p < parts.length - 1) ||
                  (p === 0 && node.previousSibling && node.previousSibling.nodeName !== 'BR') ||
                  (p === parts.length - 1 && node.nextSibling && node.nextSibling.nodeName !== 'BR');
                if (keepEdgeSpace) {
                  frag.appendChild(doc.createTextNode(' '));
                }
                continue;
              }
              var wordSpan = doc.createElement('span');
              wordSpan.className = 'avy-word';
              wordSpan.setAttribute('aria-hidden', 'true');
              var chars = Array.from(part);
              for (var c = 0; c < chars.length; c++) {
                var chSpan = doc.createElement('span');
                chSpan.className = 'avy-char';
                chSpan.style.setProperty('--char-delay', Math.min(counter.idx * 24, 680) + 'ms');
                chSpan.textContent = chars[c];
                wordSpan.appendChild(chSpan);
                counter.idx++;
              }
              frag.appendChild(wordSpan);
            }
            parent.replaceChild(frag, node);
          } else if (node.nodeType === 1) {
            if (node.classList && node.classList.contains('avy-hero-inline-icon')) {
              node.classList.add('avy-char');
              node.style.setProperty('--char-delay', Math.min(counter.idx * 24, 680) + 'ms');
              counter.idx += 2;
            } else if (node.nodeName !== 'BR' && !node.classList.contains('avy-word')) {
              transformChildren(node);
            }
          }
        }
      }

      transformChildren(heading);
      heading.classList.add('avy-split-heading');
      heading.setAttribute('data-avy-split', '1');
      return true;
    } finally {
      isMutatingHeading = false;
    }
  }

  function tagTargets(root) {
    var scope = root || doc;
    var newlyAdded = [];

    var headings = scope.querySelectorAll(HEADING_SELECTOR);
    for (var h = 0; h < headings.length; h++) {
      var hEl = headings[h];
      if (!hEl.getAttribute('data-avy-split')) {
        if (splitHeadingIntoChars(hEl)) {
          newlyAdded.push(hEl);
        }
      }
    }

    for (var g = 0; g < STAGGER_GROUPS.length; g++) {
      var group = STAGGER_GROUPS[g];
      var nodes = scope.querySelectorAll(group.selector);
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (!el.classList.contains('avy-reveal')) {
          var delay = group.step ? Math.min(i * group.step, group.max) : 0;
          el.style.setProperty('--avy-delay', delay + 'ms');
          el.classList.add('avy-reveal');
          newlyAdded.push(el);
        }
      }
    }
    return newlyAdded;
  }

  function observeOrReveal(elements) {
    var vh = global.innerHeight || doc.documentElement.clientHeight || 800;
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      if (REDUCED_MOTION) {
        revealEl(el);
        continue;
      }
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        revealEl(el);
      } else if (io) {
        io.observe(el);
      } else {
        revealEl(el);
      }
    }
  }

  function sweepPassedElements() {
    var vh = global.innerHeight || doc.documentElement.clientHeight || 800;
    var pending = doc.querySelectorAll('.avy-reveal:not(.is-inview), .avy-split-heading:not(.is-inview)');
    for (var i = 0; i < pending.length; i++) {
      var rect = pending[i].getBoundingClientRect();
      if (rect.top < vh * 1.15) {
        revealEl(pending[i]);
      }
    }
  }

  function watchDynamicContent() {
    if (typeof MutationObserver !== 'function') return;
    var gridIds = ['avySdGrid', 'avySdOtherGrid'];
    for (var i = 0; i < gridIds.length; i++) {
      var node = doc.getElementById(gridIds[i]);
      if (!node) continue;
      (function (container) {
        var mo = new MutationObserver(function () {
          var added = tagTargets(container.parentNode || doc);
          observeOrReveal(added);
        });
        mo.observe(container, { childList: true });
      })(node);
    }

    var sdTitle = doc.getElementById('avySdTitle');
    if (sdTitle) {
      var titleMo = new MutationObserver(function () {
        if (isMutatingHeading) return;
        if (!sdTitle.querySelector('.avy-char')) {
          sdTitle.removeAttribute('data-avy-split');
          sdTitle.classList.remove('is-inview');
          if (splitHeadingIntoChars(sdTitle)) {
            observeOrReveal([sdTitle]);
          }
        }
      });
      titleMo.observe(sdTitle, { childList: true, characterData: true, subtree: true });
    }
  }

  function initAvyMotion() {
    injectStyles();
    if (!REDUCED_MOTION) {
      doc.documentElement.classList.add('avy-motion-on');
    }

    if (!REDUCED_MOTION && typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            revealEl(entries[i].target);
          }
        }
      }, {
        threshold: 0.01,
        rootMargin: '140px 0px 140px 0px'
      });
    }

    var initial = tagTargets(doc);
    observeOrReveal(initial);
    watchDynamicContent();

    var sweepTimer = null;
    function scheduleSweep() {
      sweepPassedElements();
      if (sweepTimer) clearTimeout(sweepTimer);
      sweepTimer = setTimeout(sweepPassedElements, 140);
    }

    global.addEventListener('scroll', scheduleSweep, { passive: true });
    global.addEventListener('resize', scheduleSweep, { passive: true });
    global.addEventListener('touchend', scheduleSweep, { passive: true });
    global.addEventListener('keyup', scheduleSweep, { passive: true });
    global.addEventListener('hashchange', function () {
      setTimeout(sweepPassedElements, 120);
    });
    setTimeout(sweepPassedElements, 400);
    setTimeout(sweepPassedElements, 1200);
  }

  global.avyRefreshMotion = function () {
    var added = tagTargets(doc);
    observeOrReveal(added);
  };

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', initAvyMotion);
  } else {
    initAvyMotion();
  }
})(window, document);
