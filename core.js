/* core.js - Utilidades compartidas window.MAT6 (Sin dependencias, sin setInterval) */
(function () {
  'use strict';

  var STORAGE_KEY = 'mat6_curso_v1';
  var STATE_VERSION = 1;
  var VALID_STATUS = { disponible: 1, en_curso: 1, completado: 1 };
  var memFallback = null;
  var toastTimer = null;

  var ICON_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  var ICON_GEAR = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

  function defaultState() {
    return { version: STATE_VERSION, theme: 'light', updatedAt: null, modules: {}, diagnostic: null };
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(val) {
    return String(val == null ? '' : val).replace(/[&<>"']/g, function (c) {
      return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;';
    });
  }

  function applyTheme(theme) {
    var t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = t;
    return t;
  }

  function readRaw() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.version === STATE_VERSION) {
          if (!parsed.modules || typeof parsed.modules !== 'object') parsed.modules = {};
          if (parsed.theme !== 'dark') parsed.theme = 'light';
          return parsed;
        }
      }
    } catch (e) {
      if (memFallback) return clone(memFallback);
    }
    return defaultState();
  }

  function writeRaw(state) {
    state.version = STATE_VERSION;
    state.updatedAt = new Date().toISOString();
    memFallback = clone(state);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast('Aviso: el navegador no permitió guardar en localStorage.');
    }
    applyTheme(state.theme);
    document.dispatchEvent(new CustomEvent('mat6:statechange', { detail: clone(state) }));
    return clone(state);
  }

  function getState() {
    return clone(readRaw());
  }

  function saveState(updaterFn) {
    var cur = readRaw();
    var next = typeof updaterFn === 'function' ? updaterFn(clone(cur)) : Object.assign({}, cur, updaterFn || {});
    if (!next || typeof next !== 'object') next = cur;
    if (!next.modules || typeof next.modules !== 'object') next.modules = {};
    return writeRaw(next);
  }

  function setModuleStatus(moduleId, status, metrics) {
    if (!moduleId || !VALID_STATUS[status]) return getState();
    var m = metrics && typeof metrics === 'object' ? metrics : {};
    return saveState(function (s) {
      var prev = s.modules[moduleId] || { status: 'disponible', bestScore: null, total: null, attempts: 0 };
      var nextScore = typeof m.score === 'number' ? m.score : null;
      var nextTotal = typeof m.total === 'number' ? m.total : prev.total;
      var best = prev.bestScore;
      if (nextScore !== null && (best === null || nextScore > best)) best = nextScore;
      var inc = m.incAttempt === true || (m.incAttempt !== false && status === 'completado' && nextScore !== null);
      s.modules[moduleId] = Object.assign({}, prev, {
        status: status,
        bestScore: best,
        lastScore: nextScore !== null ? nextScore : prev.lastScore,
        total: nextTotal,
        attempts: (prev.attempts || 0) + (inc ? 1 : 0),
        lastAt: new Date().toISOString(),
        metrics: Object.assign({}, prev.metrics || {}, m)
      });
      return s;
    });
  }

  function saveDiagnostic(report) {
    if (!report || typeof report !== 'object') return getState();
    saveState(function (s) {
      s.diagnostic = clone(report);
      return s;
    });
    return setModuleStatus('m00', 'completado', {
      score: typeof report.correct === 'number' ? report.correct : 0,
      total: typeof report.total === 'number' ? report.total : 16,
      pct: typeof report.pct === 'number' ? report.pct : 0
    });
  }

  function getDiagnostic() {
    var d = readRaw().diagnostic;
    return d ? clone(d) : null;
  }

  function frac(num, den) {
    var n = esc(num);
    var d = esc(den);
    return '<span class="frac" aria-label="' + n + ' sobre ' + d + '"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  function gcd(a, b) {
    var x = Math.abs(Math.trunc(Number(a)));
    var y = Math.abs(Math.trunc(Number(b)));
    if (!Number.isFinite(x) || !Number.isFinite(y)) return NaN;
    while (y !== 0) {
      var t = x % y;
      x = y;
      y = t;
    }
    return x;
  }

  function normalizeExpected(exp) {
    if (exp === undefined || exp === null || exp === '') return null;
    if (typeof exp === 'object' && typeof exp.num === 'number' && typeof exp.den === 'number') {
      if (exp.den === 0) return null;
      var sign = exp.den < 0 ? -1 : 1;
      var n = exp.num * sign;
      var d = Math.abs(exp.den);
      var g = gcd(n, d) || 1;
      return { sNum: n / g, sDen: d / g };
    }
    var p = parseRational(String(exp));
    return p.valid ? { sNum: p.sNum, sDen: p.sDen } : null;
  }

  function parseRational(str) {
    var raw = String(str == null ? '' : str).trim();
    if (!raw) return { valid: false, error: 'vacio', raw: raw };
    var clean = raw.replace(/\u2212/g, '-').replace(/\u2044/g, '/').replace(',', '.');
    var n, d, kind, isReduced;
    var m;

    if ((m = clean.match(/^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/))) {
      var signM = m[1].charAt(0) === '-' ? -1 : 1;
      var w = Math.abs(parseInt(m[1], 10));
      var p = parseInt(m[2], 10);
      var q = parseInt(m[3], 10);
      if (q === 0) return { valid: false, error: 'denominador_cero', raw: raw };
      n = signM * (w * q + p);
      d = q;
      kind = 'mixed';
      isReduced = p < q && gcd(p, q) === 1;
    } else if ((m = clean.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/))) {
      n = parseInt(m[1], 10);
      d = parseInt(m[2], 10);
      if (d === 0) return { valid: false, error: 'denominador_cero', raw: raw };
      if (d < 0) { n = -n; d = -d; }
      kind = 'frac';
      isReduced = gcd(n, d) === 1;
    } else if ((m = clean.match(/^([+-]?\d+)$/))) {
      n = parseInt(m[1], 10);
      d = 1;
      kind = 'int';
      isReduced = true;
    } else if ((m = clean.match(/^([+-]?)(\d*)\.(\d+)$/))) {
      var signD = m[1] === '-' ? -1 : 1;
      var intPart = m[2] || '0';
      var decPart = m[3];
      if (decPart.length > 9) return { valid: false, error: 'formato', raw: raw };
      d = Math.pow(10, decPart.length);
      n = signD * parseInt(intPart + decPart, 10);
      kind = 'dec';
      isReduced = true;
    } else {
      return { valid: false, error: 'formato', raw: raw };
    }

    if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || Math.abs(n) > 1e9 || d > 1e9) {
      return { valid: false, error: 'rango', raw: raw };
    }

    var g = gcd(n, d) || 1;
    var sNum = n / g;
    var sDen = d / g;
    return {
      valid: true,
      kind: kind,
      raw: raw,
      num: n,
      den: d,
      sNum: sNum,
      sDen: sDen,
      value: sNum / sDen,
      isReduced: isReduced
    };
  }

  function parseFraction(str, expected) {
    var r = parseRational(str);
    if (!r.valid) return r;
    var exp = normalizeExpected(expected);
    if (exp) {
      r.isEquivalent = (r.sNum * exp.sDen === exp.sNum * r.sDen);
      r.isExactReduced = r.isEquivalent && r.isReduced;
    } else {
      r.isEquivalent = null;
      r.isExactReduced = null;
    }
    return r;
  }

  function elapsedSec(startMs) {
    var s = Number(startMs);
    if (!Number.isFinite(s) || s <= 0) return 0;
    return Math.max(0, Math.round((Date.now() - s) / 100) / 10);
  }

  function toast(msg) {
    var el = document.getElementById('mat6-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mat6-toast';
      el.className = 'toast no-print';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.hidden = true;
      document.body.appendChild(el);
    }
    el.textContent = String(msg || '');
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2800);
  }

  function exportProgress() {
    var state = getState();
    var stamp = new Date().toISOString().slice(0, 10);
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'progreso-mat6-' + stamp + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
    toast('Progreso exportado en JSON.');
    return state;
  }

  function importProgress(file) {
    return new Promise(function (resolve) {
      if (!file) { resolve({ ok: false, error: 'Archivo no seleccionado.' }); return; }
      var reader = new FileReader();
      reader.onerror = function () {
        toast('No se pudo leer el archivo.');
        resolve({ ok: false, error: 'Error de lectura.' });
      };
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result || ''));
          if (!data || typeof data !== 'object' || data.version !== STATE_VERSION || !data.modules || typeof data.modules !== 'object') {
            toast('JSON inválido o versión incompatible.');
            resolve({ ok: false, error: 'Formato inválido.' });
            return;
          }
          var payload = {
            version: STATE_VERSION,
            theme: data.theme === 'dark' ? 'dark' : 'light',
            modules: data.modules,
            diagnostic: data.diagnostic && typeof data.diagnostic === 'object' ? data.diagnostic : null
          };
          if (data.verification && typeof data.verification === 'object') payload.verification = data.verification;
          if (data.diagDraft && typeof data.diagDraft === 'object') payload.diagDraft = data.diagDraft;
          if (data.verifDraft && typeof data.verifDraft === 'object') payload.verifDraft = data.verifDraft;
          var saved = writeRaw(payload);
          toast('Progreso importado correctamente.');
          resolve({ ok: true, state: saved });
        } catch (e) {
          toast('El archivo no contiene JSON válido.');
          resolve({ ok: false, error: 'JSON malformado.' });
        }
      };
      reader.readAsText(file);
    });
  }

  function resetProgress() {
    memFallback = defaultState();
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    applyTheme('light');
    var s = defaultState();
    document.dispatchEvent(new CustomEvent('mat6:statechange', { detail: clone(s) }));
    toast('Datos reiniciados.');
    return s;
  }

  function mountShell(opts) {
    var cfg = opts && typeof opts === 'object' ? opts : {};
    var prev = document.getElementById('mat6-shell');
    if (prev) prev.remove();

    var state = readRaw();
    applyTheme(state.theme);

    var header = document.createElement('header');
    header.id = 'mat6-shell';
    header.className = 'topbar no-print';

    var backHtml = cfg.backTo
      ? '<a class="back-link" href="' + esc(cfg.backTo) + '" aria-label="Volver al índice">' + ICON_BACK + '<span class="back-label">Índice</span></a>'
      : '';
    var subHtml = cfg.subtitle ? '<div class="brand-sub">' + esc(cfg.subtitle) + '</div>' : '';
    var themeLabel = state.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

    header.innerHTML =
      '<div class="topbar-in">' +
        backHtml +
        '<div class="brand">' +
          '<div class="brand-title">' + esc(cfg.title || 'Matemática 6.°') + '</div>' +
          subHtml +
        '</div>' +
        '<div class="settings-wrap">' +
          '<button type="button" class="icon-btn" id="mat6-gear" aria-label="Ajustes" aria-expanded="false" aria-controls="mat6-settings">' + ICON_GEAR + '</button>' +
          '<div class="settings-panel" id="mat6-settings" hidden>' +
            '<div class="settings-title">Ajustes del curso</div>' +
            '<div class="settings-row">' +
              '<button type="button" class="btn btn-sm" data-act="theme" id="mat6-theme-btn">' + esc(themeLabel) + '</button>' +
              '<button type="button" class="btn btn-sm" data-act="export">Exportar progreso (JSON)</button>' +
              '<button type="button" class="btn btn-sm" data-act="import">Importar progreso (JSON)</button>' +
              '<input type="file" id="mat6-import-file" accept=".json,application/json" hidden>' +
              '<button type="button" class="btn btn-sm" data-act="reset-ask">Reiniciar datos</button>' +
            '</div>' +
            '<div class="settings-confirm" id="mat6-reset-box" hidden>' +
              '<span>Se borrará todo el avance y el diagnóstico en este navegador.</span>' +
              '<div class="row">' +
                '<button type="button" class="btn btn-danger btn-sm" data-act="reset-yes">Confirmar</button>' +
                '<button type="button" class="btn btn-sm" data-act="reset-no">Cancelar</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(header, document.body.firstChild);

    var gear = header.querySelector('#mat6-gear');
    var panel = header.querySelector('#mat6-settings');
    var themeBtn = header.querySelector('#mat6-theme-btn');
    var fileInput = header.querySelector('#mat6-import-file');
    var resetBox = header.querySelector('#mat6-reset-box');

    function setOpen(open) {
      panel.hidden = !open;
      gear.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) resetBox.hidden = true;
    }

    function syncThemeBtn(t) {
      themeBtn.textContent = t === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    }

    header.addEventListener('click', function (ev) {
      var btn = ev.target.closest('button');
      if (!btn) return;
      if (btn.id === 'mat6-gear') {
        setOpen(panel.hidden);
        return;
      }
      var act = btn.dataset.act;
      if (act === 'theme') {
        var next = saveState(function (s) {
          s.theme = s.theme === 'dark' ? 'light' : 'dark';
          return s;
        });
        syncThemeBtn(next.theme);
      } else if (act === 'export') {
        exportProgress();
        setOpen(false);
      } else if (act === 'import') {
        fileInput.value = '';
        fileInput.click();
      } else if (act === 'reset-ask') {
        resetBox.hidden = false;
      } else if (act === 'reset-no') {
        resetBox.hidden = true;
      } else if (act === 'reset-yes') {
        resetProgress();
        syncThemeBtn('light');
        setOpen(false);
      }
    });

    fileInput.addEventListener('change', function () {
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      importProgress(f).then(function (res) {
        if (res.ok) syncThemeBtn(res.state.theme);
        setOpen(false);
      });
    });

    document.addEventListener('click', function (ev) {
      if (!panel.hidden && !header.contains(ev.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !panel.hidden) { setOpen(false); gear.focus(); }
    });

    return header;
  }

  applyTheme(readRaw().theme);

  window.MAT6 = {
    getState: getState,
    saveState: saveState,
    mountShell: mountShell,
    setModuleStatus: setModuleStatus,
    saveDiagnostic: saveDiagnostic,
    getDiagnostic: getDiagnostic,
    frac: frac,
    gcd: gcd,
    parseFraction: parseFraction,
    exportProgress: exportProgress,
    importProgress: importProgress,
    resetProgress: resetProgress,
    elapsedSec: elapsedSec,
    esc: esc,
    toast: toast
  };
})();