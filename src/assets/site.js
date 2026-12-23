// Progressive enhancement only: the site works without this file.
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      setOpen(open);
      if (open) {
        var first = nav.querySelector('a');
        if (first) first.focus();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    // Close the menu if the window grows past the menu breakpoint (72rem, matching site.css).
    var wide = window.matchMedia('(min-width: 72.0625rem)');
    var onChange = function () { if (wide.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onChange);
  }

  // Grow menu: close it on a click outside or on Escape. It works without this as a plain <details>.
  document.querySelectorAll('.nav-group details').forEach(function (group) {
    document.addEventListener('click', function (event) {
      if (group.open && !group.contains(event.target)) group.open = false;
    });
    group.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && group.open) {
        group.open = false;
        group.querySelector('summary').focus();
        event.stopPropagation();
      }
    });
  });

  // Tool results bar (calculator pages, phones only). A calculator dispatches a 'tool-result' event with a
  // one-line summary, or null when there is no result. The bar shows only while that result is below the
  // screen, so it never covers the full results. Its numbers are hidden from screen readers, which already
  // hear the result through the calculator's own live region.
  var dock = document.querySelector('.tool-dock');
  if (dock) {
    var dockText = dock.querySelector('.tool-dock-text');
    var dockTarget = document.getElementById(dock.getAttribute('data-target'));
    var narrow = window.matchMedia('(max-width: 56rem)');
    // Event pages set a fixed summary on the bar itself (data-text); calculators send theirs as results change.
    var summary = dock.getAttribute('data-text') || null;
    if (summary) dockText.textContent = summary;
    var targetBelow = true;
    // Optional data-after: show the bar only once that element (such as a hero button) has scrolled away.
    var afterEl = dock.getAttribute('data-after') ? document.querySelector(dock.getAttribute('data-after')) : null;
    var afterPassed = !afterEl;
    var refreshDock = function () {
      var show = Boolean(summary) && narrow.matches && targetBelow && afterPassed;
      dock.hidden = !show;
      document.body.classList.toggle('has-tool-dock', show);
    };
    document.addEventListener('tool-result', function (event) {
      summary = event.detail && event.detail.text;
      if (summary) dockText.textContent = summary;
      refreshDock();
    });
    if (dockTarget && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var e = entries[0];
        targetBelow = !e.isIntersecting && e.boundingClientRect.top > 0;
        refreshDock();
      }).observe(dockTarget);
    }
    if (afterEl && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var e = entries[0];
        afterPassed = !e.isIntersecting && e.boundingClientRect.top < 0;
        refreshDock();
      }).observe(afterEl);
    }
    if (narrow.addEventListener) narrow.addEventListener('change', refreshDock);
  }

  document.querySelectorAll('.copy-emails').forEach(function (button) {
    var status = button.parentElement.querySelector('.copy-status');
    var original = button.textContent;
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      var done = function () {
        button.textContent = button.getAttribute('data-copied') || 'Copied';
        if (status) status.textContent = 'Copied to your clipboard.';
        setTimeout(function () { button.textContent = original; }, 2500);
      };
      var fail = function () {
        if (status) status.textContent = 'Copy is not available here. Select the addresses above to copy them.';
        var list = button.parentElement.querySelector('ul');
        if (list && window.getSelection) {
          var range = document.createRange();
          range.selectNodeContents(list);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, fail);
        } else {
          fail();
        }
      } catch (e) {
        fail();
      }
    });
  });

  // "Which one sounds like you?" picker (home page). Without this script, every problem shows as a stacked card.
  document.querySelectorAll('[data-picker]').forEach(function (picker) {
    var list = picker.querySelector('.picker-tabs');
    var tabs = Array.prototype.slice.call(picker.querySelectorAll('.picker-tab'));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    if (!list || !tabs.length || panels.indexOf(null) !== -1) return;
    list.hidden = false;
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', 'Pick the problem closest to yours');
    picker.classList.add('is-tabbed');
    var select = function (i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      t.setAttribute('role', 'tab');
      panels[i].setAttribute('role', 'tabpanel');
      panels[i].setAttribute('aria-labelledby', t.id);
      panels[i].tabIndex = 0;
      t.addEventListener('click', function () { select(i, false); });
      t.addEventListener('keydown', function (event) {
        var n = tabs.length;
        var k = event.key;
        var next = k === 'ArrowRight' || k === 'ArrowDown' ? (i + 1) % n
          : k === 'ArrowLeft' || k === 'ArrowUp' ? (i - 1 + n) % n
          : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1;
        if (next !== -1) { event.preventDefault(); select(next, true); }
      });
    });
    select(0, false);
  });

  // Event banners carry data-until (YYYY-MM-DD, Eastern). Hide them after that day even if the site hasn't rebuilt.
  try {
    var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
    document.querySelectorAll('[data-until]').forEach(function (el) {
      if (today > el.getAttribute('data-until')) el.hidden = true;
    });
  } catch (e) { /* older browsers: the banner simply stays */ }

  // Holiday and New Year 2027 (src/season.mjs holds the same boundaries; the page carries them as data attributes).
  // Re-checked on load, every 30 seconds, and when a tab comes back into view, so cached pages and open tabs
  // change on time without a rebuild. Tests replace the clock with Playwright's page.clock.
  (function () {
    var root = document.querySelector('[data-season-root]');
    var promos = document.querySelectorAll('[data-promo], [data-promo-after]');
    if (!root && !promos.length) return;
    var newYear = root ? Date.parse(root.getAttribute('data-new-year')) : NaN;
    var retire = root ? Date.parse(root.getAttribute('data-retire')) : NaN;
    var key = function (state) { return 'mca-season-dismissed-' + state; };
    var state = function (now) {
      if (!isFinite(newYear) || !isFinite(retire)) return 'evergreen';
      return now < newYear ? 'holiday' : now < retire ? 'newyear' : 'evergreen';
    };
    var apply = function () {
      var now = Date.now();
      var st = state(now);
      document.querySelectorAll('[data-season-show]').forEach(function (el) {
        el.hidden = (' ' + el.getAttribute('data-season-show') + ' ').indexOf(' ' + st + ' ') === -1;
      });
      document.querySelectorAll('[data-season-banner]').forEach(function (el) {
        var dismissed = false;
        try { dismissed = window.localStorage.getItem(key(st)) === '1'; } catch (e) { /* storage blocked: keep showing */ }
        if (st === 'evergreen') el.remove();
        else el.hidden = dismissed;
      });
      // Offers: shown only while the clock reads before their cutoff; removed outright after it, text and all.
      document.querySelectorAll('[data-promo]').forEach(function (el) {
        var until = Date.parse(el.getAttribute('data-promo-until'));
        if (isFinite(until) && now < until) el.hidden = false; else el.remove();
      });
      document.querySelectorAll('[data-promo-after]').forEach(function (el) {
        var until = Date.parse(el.getAttribute('data-promo-until'));
        el.hidden = !(isFinite(until) && now >= until);
      });
      document.querySelectorAll('[data-promo-box]').forEach(function (box) {
        box.hidden = !box.querySelector('[data-promo]:not([hidden]), [data-promo-after]:not([hidden])');
      });
    };
    document.addEventListener('click', function (event) {
      var btn = event.target.closest && event.target.closest('[data-season-dismiss]');
      if (!btn) return;
      var banner = btn.closest('[data-season-banner]');
      try { window.localStorage.setItem(key(state(Date.now())), '1'); } catch (e) { /* storage blocked: hide for this view */ }
      if (banner) banner.hidden = true;
      var main = document.getElementById('main');
      if (main && main.focus) main.focus();
    });
    apply();
    setInterval(apply, 30000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) apply(); });
  })();
})();
