/* ==========================================================================
   21CSC202J Operating Systems Study Hub & Interactive Visual Lab
   Shared Core Module (common.js) -> window.OSHub (+ optional module.exports)
   Constraints: Pure browser-safe IIFE, zero emojis, zero alert/confirm/prompt.
   ========================================================================== */
(function (globalScope) {
  'use strict';

  var KEYS = Object.freeze({
    THEME: 'os_hub_v1_theme',
    POMODORO: 'os_hub_v1_pomodoro',
    PLAN_TICKS: 'os_hub_v1_plan_ticks',
    PYQ_TICKS: 'os_hub_v1_pyq_ticks',
    VIDEO_TICKS: 'os_hub_v1_video_ticks',
    MCQ_STATS: 'os_hub_v1_mcq_stats',
    FLASHCARDS: 'os_hub_v1_flashcards'
  });

  var POMODORO_DURATIONS = Object.freeze({
    focus: 1500,
    short: 300,
    long: 900
  });

  /* ------------------------------------------------------------------------
     Storage Helpers
     ------------------------------------------------------------------------ */
  function getStorage() {
    try {
      if (globalScope && globalScope.localStorage) {
        return globalScope.localStorage;
      }
      if (typeof localStorage !== 'undefined') {
        return localStorage;
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function getStore(key, fallback) {
    if (!key) {
      return fallback;
    }
    var storage = getStorage();
    if (!storage) {
      return fallback;
    }
    var raw;
    try {
      raw = storage.getItem(key);
    } catch (_) {
      return fallback;
    }
    if (raw === null || raw === undefined) {
      return fallback;
    }
    try {
      var parsed = JSON.parse(raw);
      if (parsed === null && fallback !== null && fallback !== undefined) {
        return fallback;
      }
      return parsed;
    } catch (_) {
      if (typeof fallback === 'string') {
        return raw;
      }
      return fallback;
    }
  }

  function setStore(key, value) {
    if (!key) {
      return false;
    }
    var storage = getStorage();
    if (!storage) {
      return false;
    }
    try {
      if (value === undefined) {
        storage.removeItem(key);
        return true;
      }
      storage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Theme Management (OLED Black default + Light Mode via data-theme="light")
     ------------------------------------------------------------------------ */
  var currentTheme = 'dark';
  var activeThemeBtn = null;
  var boundThemeButtons = typeof WeakSet === 'function' ? new WeakSet() : null;
  var themeStorageBound = false;

  function normalizeTheme(value) {
    return value === 'light' ? 'light' : 'dark';
  }

  function applyThemeToDom(theme) {
    if (typeof document === 'undefined' || !document.documentElement) {
      return;
    }
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function updateThemeButton(btn, theme) {
    if (!btn) {
      return;
    }
    if (theme === 'light') {
      btn.textContent = 'OLED Black';
      btn.setAttribute('aria-pressed', 'true');
      btn.setAttribute('aria-label', 'Switch to OLED Black theme');
      btn.setAttribute('data-theme-state', 'light');
    } else {
      btn.textContent = 'Light Mode';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Switch to Light theme');
      btn.setAttribute('data-theme-state', 'dark');
    }
  }

  function getTheme() {
    currentTheme = normalizeTheme(getStore(KEYS.THEME, currentTheme));
    return currentTheme;
  }

  function setTheme(theme) {
    currentTheme = normalizeTheme(theme);
    setStore(KEYS.THEME, currentTheme);
    applyThemeToDom(currentTheme);
    updateThemeButton(activeThemeBtn, currentTheme);
    return currentTheme;
  }

  function parseThemeEventValue(rawValue) {
    if (rawValue === null || rawValue === undefined) {
      return 'dark';
    }
    try {
      return normalizeTheme(JSON.parse(rawValue));
    } catch (_) {
      return normalizeTheme(rawValue);
    }
  }

  function initTheme(toggleBtnEl) {
    currentTheme = normalizeTheme(getStore(KEYS.THEME, 'dark'));
    applyThemeToDom(currentTheme);

    if (toggleBtnEl) {
      activeThemeBtn = toggleBtnEl;
      updateThemeButton(toggleBtnEl, currentTheme);

      var alreadyBound = boundThemeButtons
        ? boundThemeButtons.has(toggleBtnEl)
        : Boolean(toggleBtnEl._osThemeBound);

      if (!alreadyBound) {
        if (boundThemeButtons) {
          boundThemeButtons.add(toggleBtnEl);
        } else {
          toggleBtnEl._osThemeBound = true;
        }
        toggleBtnEl.addEventListener('click', function () {
          setTheme(currentTheme === 'light' ? 'dark' : 'light');
        });
      }
    }

    if (!themeStorageBound && globalScope && typeof globalScope.addEventListener === 'function') {
      themeStorageBound = true;
      globalScope.addEventListener('storage', function (e) {
        if (!e || (e.key !== KEYS.THEME && e.key !== null)) {
          return;
        }
        var next = e.key === KEYS.THEME
          ? parseThemeEventValue(e.newValue)
          : normalizeTheme(getStore(KEYS.THEME, 'dark'));
        currentTheme = next;
        applyThemeToDom(currentTheme);
        updateThemeButton(activeThemeBtn, currentTheme);
      });
    }

    return currentTheme;
  }

  // Pre-paint theme application on script evaluation to prevent FOUC
  currentTheme = normalizeTheme(getStore(KEYS.THEME, 'dark'));
  applyThemeToDom(currentTheme);

  /* ------------------------------------------------------------------------
     Timestamp-Aware Pomodoro Timer (25:00 / 05:00 / 15:00 every 4th focus)
     ------------------------------------------------------------------------ */
  var pomoContainer = null;
  var pomoState = null;
  var pomoIntervalId = null;
  var pomoNoticeTimerId = null;
  var pomoStorageBound = false;
  var pomoVisibilityBound = false;

  function formatTime(seconds) {
    var s = Math.max(0, Math.floor(Number(seconds) || 0));
    var mins = Math.floor(s / 60);
    var secs = s % 60;
    return (mins < 10 ? '0' + mins : String(mins)) + ':' + (secs < 10 ? '0' + secs : String(secs));
  }

  function defaultPomodoroState() {
    return {
      mode: 'focus',
      remainingSec: POMODORO_DURATIONS.focus,
      running: false,
      endAt: null,
      completedSessions: 0
    };
  }

  function isValidPomoMode(mode) {
    return mode === 'focus' || mode === 'short' || mode === 'long';
  }

  function sanitizePomodoroState(raw) {
    if (!raw || typeof raw !== 'object') {
      return defaultPomodoroState();
    }
    var mode = isValidPomoMode(raw.mode) ? raw.mode : 'focus';
    var maxSec = POMODORO_DURATIONS[mode];
    var completed = Math.max(0, Math.floor(Number(raw.completedSessions) || 0));
    var remaining = typeof raw.remainingSec === 'number' && isFinite(raw.remainingSec)
      ? Math.max(0, Math.min(maxSec, Math.floor(raw.remainingSec)))
      : maxSec;
    var running = Boolean(raw.running);
    var endAt = running && typeof raw.endAt === 'number' && isFinite(raw.endAt)
      ? raw.endAt
      : null;

    if (running && endAt === null) {
      running = false;
    }

    return {
      mode: mode,
      remainingSec: remaining,
      running: running,
      endAt: endAt,
      completedSessions: completed
    };
  }

  function playChime() {
    try {
      var AudioCtx = globalScope && (globalScope.AudioContext || globalScope.webkitAudioContext);
      if (!AudioCtx) {
        return;
      }
      var ctx = new AudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      osc.frequency.setValueAtTime(660, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
      var closeId = setTimeout(function () {
        try {
          if (ctx.close) {
            ctx.close();
          }
        } catch (_) {}
      }, 500);
      if (closeId && typeof closeId.unref === 'function') {
        closeId.unref();
      }
    } catch (_) {}
  }

  function reconcilePomodoro(state, allowAudio) {
    if (!state.running || state.endAt === null) {
      return { state: state, completedInfo: null };
    }

    var now = Date.now();
    var diffMs = state.endAt - now;
    if (diffMs > 0) {
      state.remainingSec = Math.min(
        POMODORO_DURATIONS[state.mode],
        Math.max(1, Math.ceil(diffMs / 1000))
      );
      return { state: state, completedInfo: null };
    }

    var nextCompleted = state.completedSessions;
    var nextMode = 'focus';
    var noticeMsg;

    if (state.mode === 'focus') {
      nextCompleted = state.completedSessions + 1;
      nextMode = nextCompleted % 4 === 0 ? 'long' : 'short';
      noticeMsg = nextMode === 'long'
        ? 'Focus session #' + nextCompleted + ' complete. Long break (15:00) ready.'
        : 'Focus session #' + nextCompleted + ' complete. Short break (05:00) ready.';
    } else {
      noticeMsg = 'Break complete. Focus session (25:00) ready.';
    }

    var nextState = {
      mode: nextMode,
      remainingSec: POMODORO_DURATIONS[nextMode],
      running: false,
      endAt: null,
      completedSessions: nextCompleted
    };

    setStore(KEYS.POMODORO, nextState);
    if (allowAudio) {
      playChime();
    }
    return { state: nextState, completedInfo: noticeMsg };
  }

  function hidePomoNotice() {
    if (pomoNoticeTimerId !== null) {
      clearTimeout(pomoNoticeTimerId);
      pomoNoticeTimerId = null;
    }
    if (!pomoContainer) {
      return;
    }
    var noticeEl = pomoContainer.querySelector('[data-pomo-notice]');
    if (noticeEl) {
      noticeEl.hidden = true;
      noticeEl.setAttribute('hidden', '');
    }
  }

  function showPomoNotice(message) {
    if (!pomoContainer || !message) {
      return;
    }
    var noticeEl = pomoContainer.querySelector('[data-pomo-notice]');
    var textEl = pomoContainer.querySelector('[data-pomo-notice-text]');
    if (!noticeEl || !textEl) {
      return;
    }
    textEl.textContent = message;
    noticeEl.hidden = false;
    noticeEl.removeAttribute('hidden');

    if (pomoNoticeTimerId !== null) {
      clearTimeout(pomoNoticeTimerId);
    }
    pomoNoticeTimerId = setTimeout(function () {
      hidePomoNotice();
    }, 8000);
    if (pomoNoticeTimerId && typeof pomoNoticeTimerId.unref === 'function') {
      pomoNoticeTimerId.unref();
    }
  }

  function renderPomodoro() {
    if (!pomoContainer || !pomoState) {
      return;
    }
    var rootEl = pomoContainer.querySelector('[data-pomo-root]');
    if (!rootEl) {
      return;
    }
    rootEl.setAttribute('data-pomo-active-mode', pomoState.mode);

    var modeBtns = rootEl.querySelectorAll('[data-pomo-mode]');
    for (var i = 0; i < modeBtns.length; i++) {
      var btn = modeBtns[i];
      var isActive = btn.getAttribute('data-pomo-mode') === pomoState.mode;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (btn.classList) {
        if (isActive) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      }
    }

    var displayEl = rootEl.querySelector('[data-pomo-display]');
    if (displayEl) {
      displayEl.textContent = formatTime(pomoState.remainingSec);
    }

    var sessionsEl = rootEl.querySelector('[data-pomo-sessions]');
    if (sessionsEl) {
      var cycleCount = pomoState.completedSessions % 4;
      sessionsEl.textContent = 'Done: ' + pomoState.completedSessions + ' (' + cycleCount + '/4)';
    }

    var toggleEl = rootEl.querySelector('[data-pomo-action="toggle"]');
    if (toggleEl) {
      toggleEl.textContent = pomoState.running ? 'Pause' : 'Start';
      toggleEl.setAttribute('aria-pressed', pomoState.running ? 'true' : 'false');
    }
  }

  function stopPomodoroInterval() {
    if (pomoIntervalId !== null) {
      clearInterval(pomoIntervalId);
      pomoIntervalId = null;
    }
  }

  function tickPomodoro() {
    if (!pomoState || !pomoState.running) {
      stopPomodoroInterval();
      return;
    }
    var result = reconcilePomodoro(pomoState, true);
    pomoState = result.state;
    if (!pomoState.running) {
      stopPomodoroInterval();
    }
    renderPomodoro();
    if (result.completedInfo) {
      showPomoNotice(result.completedInfo);
    }
  }

  function syncPomodoroInterval() {
    stopPomodoroInterval();
    if (pomoState && pomoState.running) {
      pomoIntervalId = setInterval(tickPomodoro, 500);
      if (pomoIntervalId && typeof pomoIntervalId.unref === 'function') {
        pomoIntervalId.unref();
      }
    }
  }

  function togglePomodoro() {
    if (!pomoState) {
      pomoState = sanitizePomodoroState(getStore(KEYS.POMODORO, null));
    }
    if (pomoState.running) {
      var leftSec = pomoState.endAt !== null
        ? Math.max(0, Math.ceil((pomoState.endAt - Date.now()) / 1000))
        : pomoState.remainingSec;
      pomoState = {
        mode: pomoState.mode,
        remainingSec: Math.min(POMODORO_DURATIONS[pomoState.mode], leftSec),
        running: false,
        endAt: null,
        completedSessions: pomoState.completedSessions
      };
      setStore(KEYS.POMODORO, pomoState);
      stopPomodoroInterval();
      renderPomodoro();
      return;
    }

    var startSec = pomoState.remainingSec > 0
      ? pomoState.remainingSec
      : POMODORO_DURATIONS[pomoState.mode];
    pomoState = {
      mode: pomoState.mode,
      remainingSec: startSec,
      running: true,
      endAt: Date.now() + startSec * 1000,
      completedSessions: pomoState.completedSessions
    };
    hidePomoNotice();
    setStore(KEYS.POMODORO, pomoState);
    syncPomodoroInterval();
    renderPomodoro();
  }

  function resetPomodoro() {
    if (!pomoState) {
      pomoState = sanitizePomodoroState(getStore(KEYS.POMODORO, null));
    }
    pomoState = {
      mode: pomoState.mode,
      remainingSec: POMODORO_DURATIONS[pomoState.mode],
      running: false,
      endAt: null,
      completedSessions: pomoState.completedSessions
    };
    hidePomoNotice();
    setStore(KEYS.POMODORO, pomoState);
    stopPomodoroInterval();
    renderPomodoro();
  }

  function setPomodoroMode(newMode) {
    if (!isValidPomoMode(newMode)) {
      return;
    }
    if (!pomoState) {
      pomoState = sanitizePomodoroState(getStore(KEYS.POMODORO, null));
    }
    pomoState = {
      mode: newMode,
      remainingSec: POMODORO_DURATIONS[newMode],
      running: false,
      endAt: null,
      completedSessions: pomoState.completedSessions
    };
    hidePomoNotice();
    setStore(KEYS.POMODORO, pomoState);
    stopPomodoroInterval();
    renderPomodoro();
  }

  function bindGlobalPomodoroListeners() {
    if (!pomoVisibilityBound && typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      pomoVisibilityBound = true;
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          return;
        }
        var stored = sanitizePomodoroState(getStore(KEYS.POMODORO, null));
        var res = reconcilePomodoro(stored, true);
        pomoState = res.state;
        syncPomodoroInterval();
        renderPomodoro();
        if (res.completedInfo) {
          showPomoNotice(res.completedInfo);
        }
      });
    }

    if (!pomoStorageBound && globalScope && typeof globalScope.addEventListener === 'function') {
      pomoStorageBound = true;
      globalScope.addEventListener('storage', function (e) {
        if (!e || (e.key !== KEYS.POMODORO && e.key !== null)) {
          return;
        }
        var incoming = null;
        if (e.key === KEYS.POMODORO && typeof e.newValue === 'string') {
          try {
            incoming = JSON.parse(e.newValue);
          } catch (_) {
            incoming = null;
          }
        } else {
          incoming = getStore(KEYS.POMODORO, null);
        }
        var res = reconcilePomodoro(sanitizePomodoroState(incoming), false);
        pomoState = res.state;
        syncPomodoroInterval();
        renderPomodoro();
        if (res.completedInfo) {
          showPomoNotice(res.completedInfo);
        }
      });
    }
  }

  function findActionAttr(target, attrName, stopAt) {
    var cur = target;
    while (cur && cur !== stopAt) {
      if (typeof cur.getAttribute === 'function' && cur.getAttribute(attrName) !== null) {
        return cur;
      }
      cur = cur.parentNode || null;
    }
    return null;
  }

  function initPomodoro(containerEl) {
    var stored = sanitizePomodoroState(getStore(KEYS.POMODORO, null));
    var initial = reconcilePomodoro(stored, false);
    pomoState = initial.state;

    bindGlobalPomodoroListeners();

    if (!containerEl) {
      pomoContainer = null;
      stopPomodoroInterval();
      return null;
    }

    pomoContainer = containerEl;
    containerEl.innerHTML =
      '<div class="pomo-widget" data-pomo-root data-pomo-active-mode="focus">' +
        '<div class="pomo-modes" role="group" aria-label="Pomodoro mode">' +
          '<button type="button" class="pomo-mode-btn" data-pomo-mode="focus" aria-pressed="true">Focus</button>' +
          '<button type="button" class="pomo-mode-btn" data-pomo-mode="short" aria-pressed="false">Short</button>' +
          '<button type="button" class="pomo-mode-btn" data-pomo-mode="long" aria-pressed="false">Long</button>' +
        '</div>' +
        '<span class="pomo-time" data-pomo-display>25:00</span>' +
        '<span class="pomo-sessions" data-pomo-sessions title="Completed focus sessions">Done: 0 (0/4)</span>' +
        '<div class="pomo-actions">' +
          '<button type="button" class="pomo-btn pomo-btn-toggle" data-pomo-action="toggle" aria-pressed="false">Start</button>' +
          '<button type="button" class="pomo-btn pomo-btn-reset" data-pomo-action="reset">Reset</button>' +
        '</div>' +
        '<div class="pomo-notice" data-pomo-notice role="status" aria-live="polite" hidden>' +
          '<span class="pomo-notice-text" data-pomo-notice-text></span>' +
          '<button type="button" class="pomo-notice-dismiss" data-pomo-action="dismiss">Dismiss</button>' +
        '</div>' +
      '</div>';

    var rootEl = containerEl.querySelector('[data-pomo-root]');
    if (rootEl && typeof rootEl.addEventListener === 'function') {
      rootEl.addEventListener('click', function (e) {
        var target = e && e.target ? e.target : null;
        if (!target) {
          return;
        }
        var modeEl = findActionAttr(target, 'data-pomo-mode', rootEl);
        if (modeEl) {
          setPomodoroMode(modeEl.getAttribute('data-pomo-mode'));
          return;
        }
        var actionEl = findActionAttr(target, 'data-pomo-action', rootEl);
        if (actionEl) {
          var action = actionEl.getAttribute('data-pomo-action');
          if (action === 'toggle') {
            togglePomodoro();
          } else if (action === 'reset') {
            resetPomodoro();
          } else if (action === 'dismiss') {
            hidePomoNotice();
          }
        }
      });
    }

    syncPomodoroInterval();
    renderPomodoro();
    if (initial.completedInfo) {
      showPomoNotice(initial.completedInfo);
    }

    return rootEl;
  }

  /* ------------------------------------------------------------------------
     MathJax v3 Typeset Helper
     ------------------------------------------------------------------------ */
  function typesetMath(el) {
    try {
      var mj = globalScope ? globalScope.MathJax : null;
      if (!mj || typeof mj.typesetPromise !== 'function') {
        return Promise.resolve();
      }
      var targets = el ? (Array.isArray(el) ? el : [el]) : undefined;
      if (targets && typeof mj.typesetClear === 'function') {
        try {
          mj.typesetClear(targets);
        } catch (_) {}
      }
      return Promise.resolve(mj.typesetPromise(targets)).catch(function () {
        return undefined;
      });
    } catch (_) {
      return Promise.resolve();
    }
  }

  /* ------------------------------------------------------------------------
     Public API
     ------------------------------------------------------------------------ */
  var OSHub = {
    KEYS: KEYS,
    POMODORO_DURATIONS: POMODORO_DURATIONS,
    getStore: getStore,
    setStore: setStore,
    initTheme: initTheme,
    getTheme: getTheme,
    setTheme: setTheme,
    initPomodoro: initPomodoro,
    typesetMath: typesetMath,
    formatTime: formatTime
  };

  if (globalScope) {
    globalScope.OSHub = OSHub;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = OSHub;
  }
})(typeof window !== 'undefined' ? window : globalThis);
