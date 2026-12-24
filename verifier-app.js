window.VerifierApp = (function () {
  const defaultPatterns75 = {
    'carton-lleno': { id: 'carton-lleno', name: 'Cartón Lleno', grid: [[1,1,1,1,1],[1,1,1,1,1],[1,1,1,1,1],[1,1,1,1,1],[1,1,1,1,1]] },
    '4-esquinas': { id: '4-esquinas', name: '4 Esquinas', grid: [[1,0,0,0,1],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]] },
    'letra-a': { id: 'letra-a', name: 'Letra A', grid: [[1,1,1,1,1],[1,0,0,0,1],[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1]] },
    'letra-b': { id: 'letra-b', name: 'Letra B', grid: [[1,1,1,1,1],[1,0,0,0,1],[1,1,1,1,0],[1,0,0,0,1],[1,1,1,1,1]] },
    'letra-c': { id: 'letra-c', name: 'Letra C', grid: [[1,1,1,1,1],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,1]] },
    'letra-d': { id: 'letra-d', name: 'Letra D', grid: [[1,1,1,1,0],[0,1,0,0,1],[0,1,0,0,1],[0,1,0,0,1],[1,1,1,1,0]] },
    'letra-e': { id: 'letra-e', name: 'Letra E', grid: [[1,1,1,1,1],[1,0,0,0,0],[1,1,1,1,1],[1,0,0,0,0],[1,1,1,1,1]] },
    'letra-f': { id: 'letra-f', name: 'Letra F', grid: [[1,1,1,1,1],[1,0,0,0,0],[1,1,1,1,1],[1,0,0,0,0],[1,0,0,0,0]] },
    'letra-g': { id: 'letra-g', name: 'Letra G', grid: [[1,1,1,1,1],[1,0,0,0,0],[1,0,1,1,1],[1,0,0,0,1],[1,1,1,1,1]] },
    'letra-h': { id: 'letra-h', name: 'Letra H', grid: [[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1]] },
    'letra-i': { id: 'letra-i', name: 'Letra I', grid: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[1,1,1,1,1]] },
    'letra-j': { id: 'letra-j', name: 'Letra J', grid: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[1,0,1,0,0],[1,1,1,0,0]] },
    'letra-k': { id: 'letra-k', name: 'Letra K', grid: [[1,0,0,0,1],[1,0,0,1,0],[1,1,1,0,0],[1,0,0,1,0],[1,0,0,0,1]] },
    'letra-l': { id: 'letra-l', name: 'Letra L', grid: [[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,1]] },
    'letra-m': { id: 'letra-m', name: 'Letra M', grid: [[1,0,0,0,1],[1,1,0,1,1],[1,0,1,0,1],[1,0,1,0,1],[1,0,0,0,1]] },
    'letra-n': { id: 'letra-n', name: 'Letra N', grid: [[1,0,0,0,1],[1,1,0,0,1],[1,0,1,0,1],[1,0,0,1,1],[1,0,0,0,1]] },
    'letra-o': { id: 'letra-o', name: 'Letra O', grid: [[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,1]] },
    'letra-p': { id: 'letra-p', name: 'Letra P', grid: [[1,1,1,1,1],[1,0,0,0,1],[1,1,1,1,1],[1,0,0,0,0],[1,0,0,0,0]] },
    'letra-q': { id: 'letra-q', name: 'Letra Q', grid: [[1,1,1,1,1],[1,0,0,0,1],[1,0,1,0,1],[1,0,0,1,1],[1,1,1,1,1]] },
    'letra-r': { id: 'letra-r', name: 'Letra R', grid: [[1,1,1,1,1],[1,0,0,0,1],[1,1,1,1,0],[1,0,0,1,0],[1,0,0,0,1]] },
    'letra-s': { id: 'letra-s', name: 'Letra S', grid: [[1,1,1,1,1],[1,0,0,0,0],[1,1,1,1,1],[0,0,0,0,1],[1,1,1,1,1]] },
    'letra-t': { id: 'letra-t', name: 'Letra T', grid: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]] },
    'letra-u': { id: 'letra-u', name: 'Letra U', grid: [[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,1]] },
    'letra-v': { id: 'letra-v', name: 'Letra V', grid: [[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0]] },
    'letra-w': { id: 'letra-w', name: 'Letra W', grid: [[1,0,0,0,1],[1,0,1,0,1],[1,0,1,0,1],[1,1,0,1,1],[1,0,0,0,1]] },
    'letra-x': { id: 'letra-x', name: 'Letra X', grid: [[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,1,0,1,0],[1,0,0,0,1]] },
    'letra-y': { id: 'letra-y', name: 'Letra Y', grid: [[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]] },
    'letra-z': { id: 'letra-z', name: 'Letra Z', grid: [[1,1,1,1,1],[0,0,0,1,0],[0,0,1,0,0],[0,1,0,0,0],[1,1,1,1,1]] }
  };

  const defaultPatterns90 = {
    '90-1-linea': { id: '90-1-linea', name: '1 Línea (Cualquiera)', type90: 'line1' },
    '90-2-lineas': { id: '90-2-lineas', name: '2 Líneas (Cualesquiera)', type90: 'line2' },
    '90-bingo': { id: '90-bingo', name: 'Cartón Lleno (15 Números)', type90: 'full' }
  };

  let bingoMode = '75';
  let currentEventName = 'Partida Manual';
  let preloadedJsonCards = null;
  let calledNumbers = new Set();
  let calledNumbersOrder = [];
  let bingoCards = [];
  let activePatterns = [];
  let patterns = {};
  let alertedWins = new Set();
  let winAuditLog = [];
  let currentPage = 1;
  const CARDS_PER_PAGE = 60;

  let boardClickEnabled = localStorage.getItem('vb_board_click_v1') !== 'false';
  let sortClosestEnabled = localStorage.getItem('vb_sort_closest_v1') !== 'false';
  let soundEnabled = localStorage.getItem('vb_sound_v1') !== 'false';
  let hasWarnedNoPattern = false;
  let audioCtx = null;

  let wakeLockSentinel = null;
  let wakeLockDesired = false;
  let globalListenersBound = false;

  let cloudVault = { settings: { colorHeader: '#2c5282', colorMarker: '#fbd38d' }, packs: [] };
  const sessionId = 'SES-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  let accessLogged = false;

  // --- MODALES UX PERSONALIZADOS (REEMPLAZAN confirm() / prompt() DEL NAVEGADOR) ---
  function showConfirmModal(title, messageHtml, confirmLabel, confirmCls, onConfirm) {
    window.APP.showModal(title, `<div class="small lh-base">${messageHtml}</div>`, [
      { label: 'Cancelar', cls: 'btn-outline-secondary', dismiss: true },
      {
        label: confirmLabel || 'Confirmar',
        cls: confirmCls || 'btn-emerald fw-bold',
        onClick: (close) => {
          close();
          if (typeof onConfirm === 'function') onConfirm();
        }
      }
    ]);
  }

  function showPromptModal(title, labelText, defaultValue, confirmLabel, onSubmit) {
    const body = `
      <form id="vbPromptForm">
        <label for="vbPromptInput" class="form-label small fw-semibold">${window.API.esc(labelText)}</label>
        <input type="text" id="vbPromptInput" class="form-control" value="${window.API.esc(defaultValue || '')}" maxlength="80" placeholder="Ej: Bingo Viernes 75 Bolas" required>
      </form>
    `;
    window.APP.showModal(title, body, [
      { label: 'Cancelar', cls: 'btn-outline-secondary', dismiss: true },
      {
        label: confirmLabel || 'Guardar',
        cls: 'btn-emerald fw-bold',
        onClick: (close) => {
          const inp = document.getElementById('vbPromptInput');
          const val = (inp ? inp.value : '').trim();
          if (!val) {
            if (inp) inp.focus();
            return window.APP.toast('Ingresa un nombre válido.', 'warning');
          }
          close();
          if (typeof onSubmit === 'function') onSubmit(val);
        }
      }
    ]);
    setTimeout(() => {
      const inp = document.getElementById('vbPromptInput');
      if (inp) { inp.focus(); inp.select(); }
      const form = document.getElementById('vbPromptForm');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const btn = document.querySelector('#liteModalFooter .btn-emerald');
          if (btn) btn.click();
        });
      }
    }, 180);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // --- AUDIO SINTÉTICO (WEB AUDIO API) ---
  function playTone(type) {
    if (!soundEnabled) return;
    try {
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCls) return;
      if (!audioCtx) audioCtx = new AudioContextCls();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const playNote = (freq, start, dur, vol, wave) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave || 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(vol, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };

      if (type === 'tick') {
        playNote(580, now, 0.08, 0.07, 'triangle');
      } else if (type === 'almost') {
        playNote(740, now, 0.12, 0.09, 'sine');
        playNote(987, now + 0.11, 0.16, 0.09, 'sine');
      } else if (type === 'bingo') {
        playNote(523.25, now, 0.14, 0.12, 'triangle');
        playNote(659.25, now + 0.12, 0.14, 0.12, 'triangle');
        playNote(783.99, now + 0.24, 0.16, 0.12, 'triangle');
        playNote(1046.5, now + 0.38, 0.35, 0.14, 'triangle');
      }
    } catch (e) {}
  }

  // --- WAKE LOCK (MANTENER PANTALLA ENCENDIDA EN MÓVIL) ---
  function updateWakeLockUI() {
    const btn = document.getElementById('vb-wake-btn');
    if (!btn) return;
    const isOn = Boolean(wakeLockSentinel);
    btn.classList.toggle('is-wake-on', isOn);
    const icon = btn.querySelector('i');
    if (icon) icon.className = isOn ? 'bi bi-brightness-high-fill' : 'bi bi-brightness-high';
  }

  async function requestWakeLock() {
    if (!('wakeLock' in navigator)) return false;
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        updateWakeLockUI();
      });
      updateWakeLockUI();
      return true;
    } catch (e) {
      wakeLockSentinel = null;
      updateWakeLockUI();
      return false;
    }
  }

  async function releaseWakeLock() {
    wakeLockDesired = false;
    if (wakeLockSentinel) {
      try { await wakeLockSentinel.release(); } catch (e) {}
      wakeLockSentinel = null;
    }
    updateWakeLockUI();
  }

  async function toggleWakeLock() {
    if (!('wakeLock' in navigator)) {
      return window.APP.toast('Tu navegador no permite bloquear el apagado automático de pantalla.', 'info');
    }
    if (wakeLockSentinel) {
      await releaseWakeLock();
      window.APP.toast('Bloqueo de pantalla restaurado a normal.', 'info');
    } else {
      wakeLockDesired = true;
      const ok = await requestWakeLock();
      if (ok) window.APP.toast('Pantalla fija activada: no se apagará durante el bingo.', 'success');
      else {
        wakeLockDesired = false;
        window.APP.toast('No se pudo activar pantalla fija.', 'warning');
      }
    }
  }

  function bindGlobalListenersOnce() {
    if (globalListenersBound) return;
    globalListenersBound = true;

    let scrollTick = false;
    window.addEventListener('scroll', () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        scrollTick = false;
        syncMobileDockActiveOnScroll();
      });
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      const gameView = document.getElementById('vb-game-view');
      if (document.visibilityState === 'visible' && wakeLockDesired && gameView && !gameView.classList.contains('d-none')) {
        requestWakeLock();
      }
    });
  }

  function cloneDefaults(mode) {
    const src = mode === '90' ? defaultPatterns90 : defaultPatterns75;
    return JSON.parse(JSON.stringify(src));
  }

  function getPatternKeys() {
    return bingoMode === '90'
      ? { pKey: 'vb_patterns90_v1', aKey: 'vb_active90_v1' }
      : { pKey: 'vb_patterns75_v1', aKey: 'vb_active75_v1' };
  }

  function loadPatterns() {
    const { pKey, aKey } = getPatternKeys();
    const saved = localStorage.getItem(pKey);
    patterns = saved ? JSON.parse(saved) : cloneDefaults(bingoMode);
    const savedActive = localStorage.getItem(aKey);
    activePatterns = savedActive ? JSON.parse(savedActive) : (bingoMode === '90' ? ['90-1-linea', '90-bingo'] : ['carton-lleno']);
  }

  function savePatterns() {
    const { pKey, aKey } = getPatternKeys();
    localStorage.setItem(pKey, JSON.stringify(patterns));
    localStorage.setItem(aKey, JSON.stringify(activePatterns));
  }

  function getActivePatternObjs() {
    return activePatterns.map(k => patterns[k]).filter(Boolean);
  }

  function applyColors(headerColor, markerColor) {
    const h = headerColor || '#2c5282';
    const m = markerColor || '#fbd38d';
    document.documentElement.style.setProperty('--color-header', h);
    document.documentElement.style.setProperty('--color-marker', m);
    localStorage.setItem('vb_colors_v1', JSON.stringify({ header: h, marker: m }));
    const hPick = document.getElementById('vb-color-header');
    const mPick = document.getElementById('vb-color-marker');
    if (hPick) hPick.value = h;
    if (mPick) mPick.value = m;
  }

  function sendTelemetry(action, details) {
    window.API.call('telemetry_log', {
      action: action,
      deviceId: window.API.getOrCreateDeviceId(),
      deviceInfo: window.API.getDeviceMetadata(),
      details: details || '',
      sessionId: sessionId
    }, { ignoreAuthRedirect: true }).then((res) => {
      if (res && res.blocked) {
        const root = document.getElementById('app-root');
        root.innerHTML = `
          <div class="container py-5" style="max-width: 560px;">
            <div class="app-card p-5 text-center border-top border-4 border-danger">
              <div class="display-4 mb-2">⚠️</div>
              <h3 class="fw-bold text-danger">Límite de Dispositivos Excedido</h3>
              <p class="text-muted-app">Se detectó el uso de esta cuenta en <strong>${res.devicesToday} dispositivos</strong> el día de hoy.</p>
              <p class="small text-muted-app">Tu licencia es de uso personal. Contacta al administrador por WhatsApp si necesitas ampliar equipos.</p>
            </div>
          </div>
        `;
      }
    }).catch(() => {});
  }

  function saveGameState() {
    try {
      const isHuge = bingoCards.length > 500;
      const state = {
        bingoMode,
        currentEventName,
        isGameActive: !document.getElementById('vb-game-view').classList.contains('d-none'),
        rawInput: isHuge ? '' : (document.getElementById('vb-card-input')?.value || ''),
        bingoCards: bingoCards.map(c => ({ id: c.id, rows: c.rows, wonPatterns: Array.from(c.wonPatterns) })),
        calledNumbers: Array.from(calledNumbers),
        calledNumbersOrder,
        alertedWins: Array.from(alertedWins),
        winAuditLog
      };
      localStorage.setItem('vb_game_state_v1', JSON.stringify(state));
    } catch (e) {}
  }

  function clearGameState() {
    localStorage.removeItem('vb_game_state_v1');
  }

  async function render(root) {
    const user = window.API.getUser();
    if (!user) return window.APP.navigate('/login');

    const isOwner = user.rol === 'platform_owner';
    const warnDays = !isOwner && user.dias_restantes <= 5 && user.dias_restantes >= 0;
    const supportsWakeLock = 'wakeLock' in navigator;

    root.innerHTML = `
      <div class="container-fluid py-3 py-lg-4 px-3 px-lg-4">
        <!-- VISTA CONFIGURACION -->
        <div id="vb-setup-view" class="mx-auto app-card p-4 p-md-5" style="max-width: 880px;">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div>
              <h2 class="fw-bold mb-1">👋 ¡Hola, ${window.API.esc(user.nombre)}!</h2>
              <p class="small text-muted-app mb-0">Configura tu modalidad, personaliza tus colores y carga tus cartones para empezar.</p>
            </div>
            <div class="d-flex gap-2">
              ${isOwner ? `<button class="btn btn-dark btn-sm fw-semibold" onclick="window.APP.navigate('/admin')"><i class="bi bi-gear-fill me-1"></i>Panel Admin</button>` : ''}
              <span class="badge bg-subtle-app text-body border d-flex align-items-center px-3">
                Plan: ${window.API.esc(user.tipo_plan || 'Activo')}
              </span>
            </div>
          </div>

          ${warnDays ? `
            <div class="alert alert-warning small py-2 mb-3">
              <i class="bi bi-hourglass-split me-1"></i>Tu plan <strong>${window.API.esc(user.tipo_plan)}</strong> vence ${user.dias_restantes === 0 ? '<strong>hoy</strong>' : `en <strong>${user.dias_restantes} día(s)</strong>`} (${window.API.esc(user.fecha_vencimiento)}). Renueva a tiempo para no interrumpir tus sorteos.
            </div>
          ` : ''}

          <!-- Selector Modalidad -->
          <div class="row g-3 mb-4">
            <div class="col-sm-6">
              <button type="button" id="vb-mode-75" class="btn vb-mode-btn w-100 p-3 text-center border-2">
                <div class="fw-bold fs-6">🎱 Bingo 75 Bolas</div>
                <div class="small text-muted-app">Matriz 5×5 (Normal y Figuras ESP-)</div>
              </button>
            </div>
            <div class="col-sm-6">
              <button type="button" id="vb-mode-90" class="btn vb-mode-btn w-100 p-3 text-center border-2">
                <div class="fw-bold fs-6">🎯 Bingo 90 Bolas</div>
                <div class="small text-muted-app">Matriz 3×9 (15 números por cartón)</div>
              </button>
            </div>
          </div>

          <!-- Colores -->
          <div class="row g-3 p-3 rounded-3 bg-subtle-app border mb-4 align-items-center">
            <div class="col-sm-5">
              <label class="form-label small fw-bold mb-1">Color de Encabezados</label>
              <input type="color" id="vb-color-header" value="#2c5282" class="form-control form-control-color w-100">
            </div>
            <div class="col-sm-5">
              <label class="form-label small fw-bold mb-1">Color de Bolitas</label>
              <input type="color" id="vb-color-marker" value="#fbd38d" class="form-control form-control-color w-100">
            </div>
            <div class="col-sm-2 d-grid">
              <button type="button" id="vb-save-colors-cloud" class="btn btn-outline-secondary btn-sm mt-sm-4" title="Guardar colores en tu nube">
                <i class="bi bi-cloud-arrow-up"></i>
              </button>
            </div>
          </div>

          <!-- Bóveda en la Nube -->
          <div class="p-3 rounded-3 border mb-4">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
              <span class="small fw-bold"><i class="bi bi-cloud-check text-emerald me-1"></i>Paquetes guardados en tu nube</span>
              <button type="button" id="vb-save-pack-btn" class="btn btn-outline-primary btn-sm">
                <i class="bi bi-cloud-plus me-1"></i>Guardar lote actual
              </button>
            </div>
            <div id="vb-cloud-packs-list" class="d-flex flex-wrap gap-2 small text-muted-app">Cargando bóveda...</div>
          </div>

          <!-- Carga de Cartones -->
          <div class="mb-3">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
              <label class="fw-semibold small mb-0">Pega tus cartones o importa un archivo JSON:</label>
              <div class="d-flex flex-wrap gap-2">
                <input type="file" id="vb-json-file" accept=".json" class="d-none">
                <button type="button" id="vb-btn-import-json" class="btn btn-emerald btn-sm fw-semibold">
                  <i class="bi bi-filetype-json me-1"></i>Importar JSON
                </button>
                <button type="button" id="vb-btn-gen75" class="btn btn-outline-primary btn-sm fw-semibold">
                  <i class="bi bi-dice-5 me-1"></i>Generar Prueba (6 Cartones)
                </button>
                <button type="button" id="vb-btn-gen90" class="btn btn-outline-primary btn-sm fw-semibold d-none">
                  <i class="bi bi-dice-5 me-1"></i>Generar Serie (6 Cartones)
                </button>
                <button type="button" id="vb-btn-clear" class="btn btn-outline-secondary btn-sm">Limpiar</button>
              </div>
            </div>

            <div id="vb-json-banner" class="alert alert-success py-2 small d-none justify-content-between align-items-center">
              <span id="vb-json-info"></span>
              <button type="button" id="vb-json-remove" class="btn btn-link btn-sm text-danger fw-bold p-0">Quitar</button>
            </div>

            <div id="vb-inst-75" class="p-3 rounded-3 bg-subtle-app border small mb-2">
              <div><strong>Normales (5×5):</strong> <code>#ID: 15,26,43,48,61, 13...</code> (25 valores, <code>Free</code> al centro).</div>
              <div class="mt-1"><strong>Especiales (Figuras):</strong> Usa prefijo <strong class="text-danger">ESP-</strong> y <strong class="text-danger">X</strong> para casillas vacías (<code>#ESP-01: X,X,X...</code>).</div>
            </div>

            <div id="vb-inst-90" class="p-3 rounded-3 bg-subtle-app border small mb-2 d-none">
              <div><strong>Cartón 90 Bolas (3×9 = 27 valores):</strong> 5 números y 4 vacíos (<code>X</code>) por fila, 15 números en total, decenas ordenadas por columna (mín. 1, máx. 2 por columna).</div>
            </div>

            <textarea id="vb-card-input" rows="7" class="form-control font-monospace small" placeholder="#0273157: 15,26,43,48,61, 13,27,37,53,73, 11,29,Free,46,68, 10,18,45,56,67, 4,25,44,59,75"></textarea>
          </div>

          <div class="text-center pt-2">
            <button type="button" id="vb-start-btn" class="btn btn-emerald btn-lg fw-bold px-5 shadow-sm">
              <i class="bi bi-rocket-takeoff-fill me-2"></i>Cargar Cartones e Iniciar Juego
            </button>
          </div>
        </div>

        <!-- VISTA DE JUEGO -->
        <div id="vb-game-view" class="row g-3 g-lg-4 d-none">
          <div class="col-lg-3">
            <div id="vb-controls-card" class="app-card p-3 vb-sticky-sidebar vb-scroll">
              <div class="d-flex justify-content-between align-items-center gap-1 mb-2">
                <div>
                  <h5 class="fw-bold mb-0">Controles</h5>
                  <span id="vb-mode-badge" class="badge bg-primary-subtle text-primary">Modo 75 Bolas</span>
                </div>
                <div class="d-flex gap-1 flex-shrink-0">
                  <button type="button" id="vb-new-round-btn" class="btn btn-outline-primary btn-sm px-2 text-nowrap" title="Limpiar bolas y premios conservando los mismos cartones">
                    <i class="bi bi-arrow-counterclockwise me-1"></i>Ronda
                  </button>
                  <button type="button" id="vb-reset-btn" class="btn btn-outline-danger btn-sm px-2" title="Volver al inicio para cargar otros cartones">
                    <i class="bi bi-box-arrow-left"></i>
                  </button>
                </div>
              </div>

              <!-- Aviso cuando no hay patrones activos -->
              <div id="vb-no-pattern-alert" class="alert alert-warning py-2 px-2 mb-2 small d-none align-items-center justify-content-between gap-2">
                <div class="lh-sm">
                  <i class="bi bi-exclamation-triangle-fill me-1"></i><strong>Sin patrón activo.</strong> Selecciona al menos una jugada para detectar ganadores.
                </div>
                <button type="button" class="btn btn-warning btn-sm py-0 px-2 fw-bold text-nowrap vb-jump-patterns">Elegir</button>
              </div>

              <!-- Ingresar / Deshacer / Borrar número (los inputs manuales se ocultan en modo Clic) -->
              <div class="mb-2">
                <div id="vb-manual-entry-wrap">
                  <div class="d-flex justify-content-between align-items-center mb-1">
                    <label class="small fw-semibold mb-0">Cantar / Corregir</label>
                  </div>
                  <div class="input-group mb-2">
                    <input type="number" id="vb-num-input" class="form-control text-center fw-bold fs-5" placeholder="Nº">
                    <button type="button" id="vb-add-num-btn" class="btn custom-header-bg fw-semibold">Cantado</button>
                  </div>
                </div>
                <div class="d-flex align-items-center gap-2">
                  <button type="button" id="vb-undo-btn" class="btn btn-outline-secondary btn-sm flex-grow-1 fw-semibold" disabled>
                    <i class="bi bi-arrow-90deg-left me-1"></i>Deshacer última
                  </button>
                  <span id="vb-drawn-counter" class="badge bg-primary py-2 px-2">0/75</span>
                </div>
                <div id="vb-manual-del-wrap" class="input-group input-group-sm mt-2">
                  <input type="number" id="vb-del-input" class="form-control text-center" placeholder="Borrar Nº específico">
                  <button type="button" id="vb-del-num-btn" class="btn btn-outline-danger fw-semibold">Borrar</button>
                </div>
              </div>

              <!-- Panel Principal (con clic directo) -->
              <div id="vb-board-card" class="border rounded-3 mb-3 overflow-hidden">
                <div class="d-flex justify-content-between align-items-center bg-subtle-app px-3 py-2">
                  <button type="button" class="btn btn-sm p-0 fw-bold text-start flex-grow-1" data-bs-toggle="collapse" data-bs-target="#vb-board-collapse">
                    PANEL PRINCIPAL
                  </button>
                  <div class="form-check form-switch m-0 d-flex align-items-center gap-1" title="Activar clic directo sobre las bolitas (oculta el teclado manual)">
                    <input class="form-check-input m-0" type="checkbox" id="vb-board-click-toggle" ${boardClickEnabled ? 'checked' : ''} style="cursor:pointer;">
                    <label class="form-check-label text-muted-app" for="vb-board-click-toggle" style="font-size:0.7rem;cursor:pointer;">Clic</label>
                  </div>
                </div>
                <div id="vb-board-collapse" class="collapse show p-2">
                  <div id="vb-master-board"></div>
                  <div id="vb-board-hint" class="text-center text-muted-app mt-1" style="font-size:0.68rem;">
                    Toca una bola para cantarla (o desmarcarla)
                  </div>
                </div>
              </div>

              <!-- Patrones -->
              <div id="vb-patterns-card" class="border rounded-3 mb-3 overflow-hidden">
                <div class="d-flex justify-content-between align-items-center bg-subtle-app px-3 py-2">
                  <button type="button" class="btn btn-sm p-0 fw-bold text-start flex-grow-1" data-bs-toggle="collapse" data-bs-target="#vb-patterns-collapse">
                    PATRONES / PREMIOS
                  </button>
                  <button type="button" id="vb-restore-patterns" class="btn btn-link btn-sm p-0 text-decoration-none text-muted-app">Restaurar</button>
                </div>
                <div id="vb-patterns-collapse" class="collapse show p-2">
                  <div id="vb-pattern-list" class="vb-scroll mb-2" style="max-height: 220px; overflow-y: auto;"></div>
                  <button type="button" id="vb-new-pattern-btn" class="btn btn-outline-secondary btn-sm w-100 fw-semibold">+ Crear Nueva Jugada</button>
                </div>
              </div>

              <!-- Ganadores -->
              <div id="vb-winners-panel" class="border border-success rounded-3 overflow-hidden d-none">
                <div class="d-flex justify-content-between align-items-center bg-success-subtle px-2 py-2">
                  <span class="small fw-bold text-success">🏆 Ganadores <span id="vb-winners-count" class="badge bg-success ms-1">0</span></span>
                  <button type="button" id="vb-download-txt" class="btn btn-light btn-sm py-0 px-2 border fw-semibold" style="font-size: 0.72rem;">📄 TXT</button>
                </div>
                <div id="vb-winners-list" class="p-2 vb-scroll d-flex flex-column gap-2" style="max-height: 200px; overflow-y: auto;"></div>
              </div>
            </div>
          </div>

          <div id="vb-cards-section" class="col-lg-9">
            <div class="app-card p-3 mb-3 vb-cards-toolbar">
              <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                <div class="d-flex align-items-center justify-content-between gap-2 flex-grow-1 flex-lg-grow-0">
                  <div class="d-flex align-items-center gap-2">
                    <h4 class="fw-bold mb-0">Mis Cartones</h4>
                    <span id="vb-total-badge" class="badge bg-subtle-app text-body border">0</span>
                  </div>
                  <button type="button" id="vb-sound-btn" class="btn btn-outline-secondary btn-sm d-lg-none" title="Activar o silenciar alertas sonoras">
                    <i class="vb-sound-icon bi ${soundEnabled ? 'bi-volume-up-fill text-emerald' : 'bi-volume-mute-fill'}"></i>
                  </button>
                </div>
                <div class="d-flex align-items-center gap-2 flex-grow-1 overflow-auto vb-scroll py-1">
                  <span class="small text-muted-app fw-semibold text-uppercase flex-shrink-0">Historial:</span>
                  <div id="vb-history" class="d-flex align-items-center gap-2"></div>
                </div>
                <button type="button" id="vb-sound-btn-desk" class="btn btn-outline-secondary btn-sm d-none d-lg-inline-flex flex-shrink-0" title="Activar o silenciar alertas sonoras">
                  <i class="vb-sound-icon bi ${soundEnabled ? 'bi-volume-up-fill text-emerald' : 'bi-volume-mute-fill'}"></i>
                </button>
              </div>

              <!-- Chips de jugadas activas siempre visibles -->
              <div class="d-flex align-items-center gap-1 overflow-auto vb-scroll pb-2 mb-2 border-bottom">
                <span class="text-muted-app fw-semibold text-uppercase me-1 flex-shrink-0" style="font-size:0.68rem;">Jugando:</span>
                <div id="vb-active-patterns-bar" class="d-flex align-items-center gap-1"></div>
              </div>

              <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 small">
                <div class="d-flex flex-wrap align-items-center gap-2">
                  <input type="text" id="vb-search-card" class="form-control form-control-sm" style="width: 195px;" placeholder="🔍 Buscar cartón o serie...">
                  <label class="form-check-label d-flex align-items-center gap-1 px-2 py-1 rounded bg-subtle-app border fw-semibold" style="cursor:pointer;" title="Sube primero los ganadores y los cartones a punto de ganar">
                    <input type="checkbox" id="vb-sort-closest" class="form-check-input mt-0" ${sortClosestEnabled ? 'checked' : ''}> Más cercanos 🔥
                  </label>
                  <label class="form-check-label d-flex align-items-center gap-1 px-2 py-1 rounded bg-success-subtle text-success fw-semibold" style="cursor:pointer;">
                    <input type="checkbox" id="vb-filter-winners" class="form-check-input mt-0"> Solo Ganadores 🏆
                  </label>
                </div>
                <div id="vb-pagination-wrap" class="d-flex align-items-center gap-2">
                  <button type="button" id="vb-prev-page" class="btn btn-outline-secondary btn-sm py-0">◀ Ant</button>
                  <span id="vb-page-label" class="fw-semibold text-muted-app">Pág 1 de 1</span>
                  <button type="button" id="vb-next-page" class="btn btn-outline-secondary btn-sm py-0">Sig ▶</button>
                </div>
              </div>
            </div>

            <div id="vb-cards-container" class="row g-3"></div>
          </div>

          <!-- BARRA FLOTANTE DE SALTO RÁPIDO (SOLO MÓVIL) -->
          <div id="vb-mobile-dock" class="vb-mobile-dock d-lg-none" role="navigation" aria-label="Navegación rápida del verificador">
            <button type="button" class="vb-dock-btn is-active" data-jump="board">
              <span id="vb-dock-board-badge" class="vb-dock-badge bg-danger text-white d-none"></span>
              <i class="bi bi-grid-3x3-gap-fill"></i>
              <span>Tablero</span>
            </button>
            <button type="button" class="vb-dock-btn" data-jump="patterns">
              <span id="vb-dock-patterns-badge" class="vb-dock-badge bg-secondary text-white">0</span>
              <i class="bi bi-ui-checks-grid"></i>
              <span>Patrones</span>
            </button>
            <button type="button" class="vb-dock-btn" data-jump="cards">
              <span id="vb-dock-cards-badge" class="vb-dock-badge bg-primary text-white">0</span>
              <i class="bi bi-card-list"></i>
              <span>Cartones</span>
            </button>
            ${supportsWakeLock ? `
              <button type="button" id="vb-wake-btn" class="vb-dock-btn" title="Mantener pantalla encendida">
                <i class="bi bi-brightness-high"></i>
                <span>Pantalla</span>
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    bindGlobalListenersOnce();
    bindSetupEvents();
    bindGameEvents();
    loadLocalColors();
    setMode('75');
    restoreGameStateIfAny();
    loadCloudVault();
    updateWakeLockUI();

    if (!accessLogged) {
      accessLogged = true;
      sendTelemetry('ACCESO_APP', 'Abrió VerifiBingo Web');
    }
  }

  function scrollToElementWithOffset(el) {
    if (!el) return;
    const navH = document.getElementById('app-navbar')?.offsetHeight || 64;
    const top = el.getBoundingClientRect().top + window.scrollY - navH - 10;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  function setDockActive(targetName) {
    const dock = document.getElementById('vb-mobile-dock');
    if (!dock) return;
    dock.querySelectorAll('.vb-dock-btn[data-jump]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.jump === targetName);
    });
  }

  function syncMobileDockActiveOnScroll() {
    const dock = document.getElementById('vb-mobile-dock');
    const gameView = document.getElementById('vb-game-view');
    if (!dock || !gameView || gameView.classList.contains('d-none')) return;
    if (window.innerWidth >= 992) return;

    const navH = (document.getElementById('app-navbar')?.offsetHeight || 64) + 40;
    const cardsEl = document.getElementById('vb-cards-section');
    const patternsEl = document.getElementById('vb-patterns-card');

    if (cardsEl && cardsEl.getBoundingClientRect().top <= navH + 80) {
      setDockActive('cards');
    } else if (patternsEl && patternsEl.getBoundingClientRect().top <= navH + 80) {
      setDockActive('patterns');
    } else {
      setDockActive('board');
    }
  }

  function updateMobileDockBadges() {
    const boardBadge = document.getElementById('vb-dock-board-badge');
    const patBadge = document.getElementById('vb-dock-patterns-badge');
    const cardsBadge = document.getElementById('vb-dock-cards-badge');
    if (!boardBadge || !patBadge || !cardsBadge) return;

    if (calledNumbersOrder.length > 0) {
      boardBadge.textContent = calledNumbersOrder[calledNumbersOrder.length - 1];
      boardBadge.classList.remove('d-none');
    } else {
      boardBadge.classList.add('d-none');
    }

    const patCount = getActivePatternObjs().length;
    if (patCount === 0) {
      patBadge.textContent = '!';
      patBadge.className = 'vb-dock-badge bg-warning text-dark';
    } else {
      patBadge.textContent = String(patCount);
      patBadge.className = 'vb-dock-badge bg-success text-white';
    }

    const winnersCount = bingoCards.filter(c => c.wonPatterns.size > 0).length;
    const almostCount = bingoCards.filter(c => c.wonPatterns.size === 0 && c._closest && c._closest.missing === 1).length;

    if (winnersCount > 0) {
      cardsBadge.textContent = `🏆${winnersCount}`;
      cardsBadge.className = 'vb-dock-badge bg-success text-white';
    } else if (almostCount > 0) {
      cardsBadge.textContent = `🔥${almostCount}`;
      cardsBadge.className = 'vb-dock-badge bg-warning text-dark';
    } else {
      cardsBadge.textContent = String(bingoCards.length);
      cardsBadge.className = 'vb-dock-badge bg-primary text-white';
    }
  }

  function loadLocalColors() {
    const raw = localStorage.getItem('vb_colors_v1');
    if (raw) {
      try {
        const c = JSON.parse(raw);
        applyColors(c.header, c.marker);
      } catch (e) {}
    }
  }

  async function loadCloudVault() {
    const box = document.getElementById('vb-cloud-packs-list');
    try {
      const res = await window.API.call('vault_get');
      cloudVault = res.vault || { settings: {}, packs: [] };
      if (cloudVault.settings && cloudVault.settings.colorHeader) {
        applyColors(cloudVault.settings.colorHeader, cloudVault.settings.colorMarker);
      }
      renderCloudPacks();
    } catch (err) {
      if (box) box.innerHTML = `<span class="text-muted-app">Bóveda no disponible temporalmente.</span>`;
    }
  }

  function renderCloudPacks() {
    const box = document.getElementById('vb-cloud-packs-list');
    if (!box) return;
    const packs = (cloudVault && cloudVault.packs) || [];
    if (!packs.length) {
      box.innerHTML = '<span>Aún no tienes paquetes guardados. Carga cartones y pulsa "Guardar lote actual".</span>';
      return;
    }
    box.innerHTML = packs.map(p => `
      <div class="btn-group btn-group-sm">
        <button type="button" class="btn btn-outline-secondary vb-load-pack" data-pack-id="${window.API.esc(p.id)}">
          <i class="bi bi-folder2-open me-1"></i>${window.API.esc(p.name)} (${p.count} · ${p.mode}B)
        </button>
        <button type="button" class="btn btn-outline-danger vb-del-pack" data-pack-id="${window.API.esc(p.id)}" data-pack-name="${window.API.esc(p.name)}" title="Eliminar">×</button>
      </div>
    `).join('');

    box.querySelectorAll('.vb-load-pack').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = packs.find(x => x.id === btn.dataset.packId);
        if (!p) return;
        setMode(p.mode || '75');
        currentEventName = p.name;
        preloadedJsonCards = p.cards;
        const inp = document.getElementById('vb-card-input');
        const banner = document.getElementById('vb-json-banner');
        document.getElementById('vb-json-info').textContent = `Paquete nube: ${p.name} • ${p.cards.length} cartones (${p.mode} Bolas)`;
        banner.classList.remove('d-none');
        banner.classList.add('d-flex');
        if (p.cards.length <= 250) {
          inp.value = p.cards.map(c => `${c.id}: ${c.rows.flat().map(v => v === '' ? 'X' : v).join(',')}`).join('\n');
          inp.disabled = false;
        } else {
          inp.value = `[PAQUETE EN MEMORIA]\n${p.name} (${p.cards.length} cartones · ${p.mode} Bolas)\nPulsa "Cargar Cartones e Iniciar Juego".`;
          inp.disabled = true;
        }
        window.APP.toast(`Paquete "${p.name}" cargado.`, 'success');
      });
    });

    box.querySelectorAll('.vb-del-pack').forEach(btn => {
      btn.addEventListener('click', () => {
        const packId = btn.dataset.packId;
        const packName = btn.dataset.packName || 'este paquete';
        showConfirmModal(
          'Eliminar paquete de la nube',
          `¿Deseas eliminar definitivamente <strong>${window.API.esc(packName)}</strong> de tu bóveda?`,
          'Sí, eliminar',
          'btn-danger fw-bold',
          async () => {
            try {
              await window.API.call('vault_delete_pack', { id: packId });
              cloudVault.packs = cloudVault.packs.filter(x => x.id !== packId);
              renderCloudPacks();
              window.APP.toast('Paquete eliminado.', 'info');
            } catch (err) {
              window.APP.toast(err.message, 'danger');
            }
          }
        );
      });
    });
  }

  function setMode(mode) {
    bingoMode = mode === '90' ? '90' : '75';
    const b75 = document.getElementById('vb-mode-75');
    const b90 = document.getElementById('vb-mode-90');
    const i75 = document.getElementById('vb-inst-75');
    const i90 = document.getElementById('vb-inst-90');
    const g75 = document.getElementById('vb-btn-gen75');
    const g90 = document.getElementById('vb-btn-gen90');
    const ta = document.getElementById('vb-card-input');
    if (!b75) return;

    if (bingoMode === '90') {
      b90.className = 'btn vb-mode-btn w-100 p-3 text-center border-2 active';
      b75.className = 'btn vb-mode-btn w-100 p-3 text-center border-2 btn-outline-secondary';
      i75.classList.add('d-none');
      i90.classList.remove('d-none');
      if (g75) g75.classList.add('d-none');
      if (g90) g90.classList.remove('d-none');
      ta.placeholder = '#C90-01: 3,X,22,35,X,51,X,74,X, X,14,X,38,42,X,65,X,82, 7,19,X,X,49,X,68,X,90';
    } else {
      b75.className = 'btn vb-mode-btn w-100 p-3 text-center border-2 active';
      b90.className = 'btn vb-mode-btn w-100 p-3 text-center border-2 btn-outline-secondary';
      i90.classList.add('d-none');
      i75.classList.remove('d-none');
      if (g75) g75.classList.remove('d-none');
      if (g90) g90.classList.add('d-none');
      ta.placeholder = '#0273157: 15,26,43,48,61, 13,27,37,53,73, 11,29,Free,46,68, 10,18,45,56,67, 4,25,44,59,75\n\n#ESP-01: X,X,X,X,X, X,23,44,50,X, X,25,Free,60,X, X,20,35,59,X, X,24,38,48,63';
    }
    loadPatterns();
    renderPatternCheckboxes();
    renderActivePatternsBar();
  }

  function clearInput() {
    preloadedJsonCards = null;
    currentEventName = 'Partida Manual';
    const ta = document.getElementById('vb-card-input');
    const banner = document.getElementById('vb-json-banner');
    const fileInp = document.getElementById('vb-json-file');
    if (ta) { ta.value = ''; ta.disabled = false; }
    if (banner) { banner.classList.add('d-none'); banner.classList.remove('d-flex'); }
    if (fileInp) fileInp.value = '';
  }

  function bindSetupEvents() {
    document.getElementById('vb-mode-75').addEventListener('click', () => setMode('75'));
    document.getElementById('vb-mode-90').addEventListener('click', () => setMode('90'));
    document.getElementById('vb-btn-clear').addEventListener('click', clearInput);
    document.getElementById('vb-json-remove').addEventListener('click', clearInput);
    document.getElementById('vb-btn-import-json').addEventListener('click', () => document.getElementById('vb-json-file').click());
    document.getElementById('vb-json-file').addEventListener('change', handleJsonUpload);
    document.getElementById('vb-btn-gen75').addEventListener('click', generateValid75Sample);
    document.getElementById('vb-btn-gen90').addEventListener('click', generateValid90Series);

    const hPick = document.getElementById('vb-color-header');
    const mPick = document.getElementById('vb-color-marker');
    hPick.addEventListener('input', () => applyColors(hPick.value, mPick.value));
    mPick.addEventListener('input', () => applyColors(hPick.value, mPick.value));

    document.getElementById('vb-save-colors-cloud').addEventListener('click', async () => {
      try {
        await window.API.call('vault_save_settings', { colorHeader: hPick.value, colorMarker: mPick.value });
        window.APP.toast('Colores guardados en tu nube.', 'success');
      } catch (err) {
        window.APP.toast(err.message, 'danger');
      }
    });

    document.getElementById('vb-save-pack-btn').addEventListener('click', () => {
      let cards;
      try {
        cards = getPreparedCards();
      } catch (err) {
        return window.APP.showModal('Corrige tus cartones', err.message);
      }
      if (!cards.length) return window.APP.toast('Primero pega o importa cartones para guardarlos.', 'warning');

      showPromptModal(
        'Guardar lote en tu nube',
        'Escribe un nombre para identificar este paquete:',
        currentEventName && currentEventName !== 'Partida Manual' ? currentEventName : `Lote ${bingoMode} Bolas`,
        'Guardar paquete',
        async (packName) => {
          try {
            await window.API.call('vault_save_pack', { name: packName, mode: bingoMode, cards: cards });
            window.APP.toast('Paquete guardado en tu bóveda.', 'success');
            await loadCloudVault();
          } catch (err) {
            window.APP.toast(err.message, 'danger');
          }
        }
      );
    });

    document.getElementById('vb-start-btn').addEventListener('click', startGame);
  }

  function updateBoardClickUI() {
    const board = document.getElementById('vb-master-board');
    const hint = document.getElementById('vb-board-hint');
    const manualWrap = document.getElementById('vb-manual-entry-wrap');
    const manualDelWrap = document.getElementById('vb-manual-del-wrap');

    if (board) board.classList.toggle('board-clickable', boardClickEnabled);
    if (manualWrap) manualWrap.classList.toggle('d-none', boardClickEnabled);
    if (manualDelWrap) manualDelWrap.classList.toggle('d-none', boardClickEnabled);
    if (hint) {
      hint.textContent = boardClickEnabled
        ? 'Toca una bola para cantarla (o desmarcarla) · Apaga "Clic" para escribir'
        : 'Tablero bloqueado (usa el teclado arriba)';
    }
  }

  function updateNoPatternAlert() {
    const alertBox = document.getElementById('vb-no-pattern-alert');
    const hasPatterns = getActivePatternObjs().length > 0;
    if (alertBox) {
      alertBox.classList.toggle('d-none', hasPatterns);
      alertBox.classList.toggle('d-flex', !hasPatterns);
    }
    if (hasPatterns) {
      hasWarnedNoPattern = false;
    }
    updateMobileDockBadges();
  }

  function jumpToPatterns() {
    const collapseEl = document.getElementById('vb-patterns-collapse');
    if (collapseEl && !collapseEl.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(collapseEl).show();
    }
    const cardEl = document.getElementById('vb-patterns-card');
    if (cardEl) {
      scrollToElementWithOffset(cardEl);
      setDockActive('patterns');
      cardEl.classList.add('vb-pulse-highlight');
      setTimeout(() => cardEl.classList.remove('vb-pulse-highlight'), 1400);
    }
  }

  function jumpToBoard() {
    const collapseEl = document.getElementById('vb-board-collapse');
    if (collapseEl && !collapseEl.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(collapseEl).show();
    }
    const el = document.getElementById('vb-controls-card');
    scrollToElementWithOffset(el);
    setDockActive('board');
  }

  function jumpToCards() {
    const el = document.getElementById('vb-cards-section');
    scrollToElementWithOffset(el);
    setDockActive('cards');
  }

  function updateUndoButton() {
    const btn = document.getElementById('vb-undo-btn');
    if (!btn) return;
    if (!calledNumbersOrder.length) {
      btn.disabled = true;
      btn.innerHTML = '<i class="bi bi-arrow-90deg-left me-1"></i>Deshacer última';
    } else {
      const last = calledNumbersOrder[calledNumbersOrder.length - 1];
      btn.disabled = false;
      btn.innerHTML = `<i class="bi bi-arrow-90deg-left me-1"></i>Deshacer bola <strong>${last}</strong>`;
    }
  }

  function renderActivePatternsBar() {
    const bar = document.getElementById('vb-active-patterns-bar');
    const activeObjs = getActivePatternObjs();
    if (bar) {
      if (!activeObjs.length) {
        bar.innerHTML = `
          <button type="button" class="btn btn-warning btn-sm py-0 px-2 fw-bold vb-jump-patterns text-nowrap" style="font-size:0.72rem;">
            <i class="bi bi-exclamation-triangle-fill me-1"></i>Sin patrón elegido · Seleccionar
          </button>`;
      } else {
        bar.innerHTML = activeObjs.map(p => `<span class="vb-active-pat-chip">${window.API.esc(p.name)}${p.isSpecial ? ' (ESP)' : ''}</span>`).join('');
      }
    }
    updateNoPatternAlert();
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    localStorage.setItem('vb_sound_v1', String(soundEnabled));
    document.querySelectorAll('.vb-sound-icon').forEach(icon => {
      icon.className = soundEnabled ? 'vb-sound-icon bi bi-volume-up-fill text-emerald' : 'vb-sound-icon bi bi-volume-mute-fill';
    });
    if (soundEnabled) playTone('tick');
  }

  function bindGameEvents() {
    document.getElementById('vb-add-num-btn').addEventListener('click', handleAddNumber);
    document.getElementById('vb-num-input').addEventListener('keypress', (e) => { if (e.key === 'Enter') handleAddNumber(); });
    document.getElementById('vb-undo-btn').addEventListener('click', handleUndoLast);
    document.getElementById('vb-del-num-btn').addEventListener('click', handleDeleteNumber);
    document.getElementById('vb-new-round-btn').addEventListener('click', handleNewRound);

    document.getElementById('vb-sound-btn').addEventListener('click', toggleSound);
    document.getElementById('vb-sound-btn-desk').addEventListener('click', toggleSound);

    const wakeBtn = document.getElementById('vb-wake-btn');
    if (wakeBtn) wakeBtn.addEventListener('click', toggleWakeLock);

    const dock = document.getElementById('vb-mobile-dock');
    if (dock) {
      dock.addEventListener('click', (e) => {
        const btn = e.target.closest('.vb-dock-btn[data-jump]');
        if (!btn) return;
        const target = btn.dataset.jump;
        if (target === 'board') jumpToBoard();
        else if (target === 'patterns') jumpToPatterns();
        else if (target === 'cards') jumpToCards();
      });
    }

    document.getElementById('vb-game-view').addEventListener('click', (e) => {
      if (e.target.closest('.vb-jump-patterns')) {
        jumpToPatterns();
      }
    });

    document.getElementById('vb-board-click-toggle').addEventListener('change', (e) => {
      boardClickEnabled = e.target.checked;
      localStorage.setItem('vb_board_click_v1', String(boardClickEnabled));
      updateBoardClickUI();
    });

    document.getElementById('vb-sort-closest').addEventListener('change', (e) => {
      sortClosestEnabled = e.target.checked;
      localStorage.setItem('vb_sort_closest_v1', String(sortClosestEnabled));
      currentPage = 1;
      renderAllCards();
    });

    document.getElementById('vb-master-board').addEventListener('click', (e) => {
      if (!boardClickEnabled) return;
      const cell = e.target.closest('.board-num, .board-num-90');
      if (!cell || !cell.dataset.num) return;
      const num = parseInt(cell.dataset.num, 10);
      if (isNaN(num)) return;
      if (calledNumbers.has(num)) {
        removeNumber(num, false);
      } else {
        callNumber(num);
      }
    });

    document.getElementById('vb-reset-btn').addEventListener('click', () => {
      showConfirmModal(
        'Volver a la pantalla inicial',
        '¿Deseas salir de la partida actual para cargar otros cartones o cambiar de modalidad? <br><span class="text-muted-app">Se limpiará el avance de esta mesa.</span>',
        'Salir al inicio',
        'btn-danger fw-bold',
        () => {
          releaseWakeLock();
          document.getElementById('vb-game-view').classList.add('d-none');
          document.getElementById('vb-setup-view').classList.remove('d-none');
          clearInput();
          clearGameState();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      );
    });

    document.getElementById('vb-restore-patterns').addEventListener('click', () => {
      showConfirmModal(
        'Restaurar patrones originales',
        '¿Restaurar la lista predeterminada de jugadas para esta modalidad? <br><span class="text-muted-app">Se eliminarán las jugadas personalizadas que hayas creado.</span>',
        'Sí, restaurar',
        'btn-warning fw-bold',
        () => {
          patterns = cloneDefaults(bingoMode);
          activePatterns = bingoMode === '90' ? ['90-1-linea', '90-bingo'] : ['carton-lleno'];
          savePatterns();
          renderPatternCheckboxes();
          renderActivePatternsBar();
          recalculateWins(true);
          window.APP.toast('Patrones restaurados.', 'info');
        }
      );
    });

    document.getElementById('vb-new-pattern-btn').addEventListener('click', () => openPatternModal(null));
    document.getElementById('vb-download-txt').addEventListener('click', downloadAuditTxt);
    document.getElementById('vb-search-card').addEventListener('input', () => { currentPage = 1; renderAllCards(); });
    document.getElementById('vb-filter-winners').addEventListener('change', () => { currentPage = 1; renderAllCards(); });
    document.getElementById('vb-prev-page').addEventListener('click', () => { currentPage--; renderAllCards(); jumpToCards(); });
    document.getElementById('vb-next-page').addEventListener('click', () => { currentPage++; renderAllCards(); jumpToCards(); });
  }

  // --- PARSEO Y VALIDACIÓN (75 Y 90 BOLAS) ---

  function getCol90Range(c) {
    if (c === 0) return [1, 9];
    if (c === 8) return [80, 90];
    return [c * 10, c * 10 + 9];
  }

  function handleJsonUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!data.cards || !Array.isArray(data.cards) || !data.cards.length) {
          throw new Error("El archivo JSON no contiene un arreglo válido de 'cards'.");
        }
        let detectedMode = String(data.modalidad || '');
        const firstM = data.cards[0].matrix;
        if (!detectedMode && Array.isArray(firstM)) {
          if (firstM.length === 3 && firstM[0].length === 9) detectedMode = '90';
          else if (firstM.length === 5 && firstM[0].length === 5) detectedMode = '75';
        }
        if (detectedMode === '90' || detectedMode === '75') setMode(detectedMode);

        currentEventName = data.evento || file.name.replace(/\.json$/i, '');
        const parsed = data.cards.map((c, idx) => {
          const serial = c.serial !== undefined ? c.serial : (idx + 1);
          const padded = String(serial).padStart(4, '0');
          const serie = c.serie !== undefined ? ` (S${c.serie})` : '';
          const prefix = (c.isSpecial || c.especial) ? '#ESP-' : '#';
          const cardId = `${prefix}${padded}${serie}`;
          const m = c.matrix;
          if (!Array.isArray(m)) throw new Error(`Cartón ${serial} sin matriz.`);
          if (bingoMode === '90') {
            if (m.length !== 3 || m[0].length !== 9) throw new Error(`Cartón ${serial} no es 3×9.`);
            return { id: cardId, rows: m.map(r => r.map(v => (v === null || v === '' || v === 'X') ? '' : Number(v))) };
          }
          if (m.length !== 5 || m[0].length !== 5) throw new Error(`Cartón ${serial} no es 5×5.`);
          return {
            id: cardId,
            rows: m.map((r, rIdx) => r.map((v, cIdx) => {
              if (rIdx === 2 && cIdx === 2) return 'Free';
              if (v === null || v === '' || v === 'X' || v === 0) return '';
              return Number(v);
            }))
          };
        });

        preloadedJsonCards = parsed;
        const banner = document.getElementById('vb-json-banner');
        document.getElementById('vb-json-info').textContent = `${currentEventName} • ${parsed.length} cartones (${bingoMode} Bolas)`;
        banner.classList.remove('d-none');
        banner.classList.add('d-flex');

        const ta = document.getElementById('vb-card-input');
        if (parsed.length <= 250) {
          ta.value = parsed.map(c => `${c.id}: ${c.rows.flat().map(v => v === '' ? 'X' : v).join(',')}`).join('\n');
          ta.disabled = false;
        } else {
          ta.value = `[MODO ALTO RENDIMIENTO]\n${parsed.length} cartones en memoria desde "${file.name}".\nPulsa "Cargar Cartones e Iniciar Juego".`;
          ta.disabled = true;
        }
      } catch (err) {
        window.APP.showModal('Error al importar JSON', window.API.esc(err.message));
      }
    };
    reader.readAsText(file);
  }

  function getPreparedCards() {
    const ta = document.getElementById('vb-card-input');
    if (preloadedJsonCards && preloadedJsonCards.length && ta.disabled) {
      return preloadedJsonCards;
    }
    const text = (ta.value || '').trim();
    if (!text) return [];
    if (text.startsWith('{') && text.endsWith('}')) {
      const data = JSON.parse(text);
      if (data.cards && Array.isArray(data.cards)) {
        return data.cards.map((c, idx) => ({
          id: `#${String(c.serial !== undefined ? c.serial : idx + 1).padStart(4, '0')}${c.serie ? ` (S${c.serie})` : ''}`,
          rows: c.matrix.map(r => r.map(v => v === null ? '' : v))
        }));
      }
    }
    return bingoMode === '90' ? parseCards90(text) : parseCards75(text);
  }

  function parseCards75(text) {
    const rawCards = text.split(/(?=#)/).filter(b => b.trim().length > 0);
    const out = [];
    const errs = [];
    const letras = ['B', 'I', 'N', 'G', 'O'];

    for (const raw of rawCards) {
      let id = 'Desconocido';
      try {
        const parts = raw.split(':');
        if (parts.length < 2) throw new Error("Falta el separador ':'.");
        id = parts[0].trim();
        if (!id.startsWith('#')) throw new Error("El ID debe iniciar con '#'.");
        const nums = parts.slice(1).join(':').replace(/\s+/g, ' ').split(',').map(n => n.trim()).filter(Boolean);
        if (nums.length !== 25) throw new Error(`Tiene ${nums.length} valores en lugar de 25.`);
        const rows = [];
        for (let r = 0; r < 5; r++) {
          const row = [];
          for (let c = 0; c < 5; c++) {
            const val = nums[r * 5 + c];
            if (val.toLowerCase() === 'free') row.push('Free');
            else if (val.toUpperCase() === 'X' || val === '-') row.push('');
            else {
              const num = parseInt(val, 10);
              if (isNaN(num)) throw new Error(`Valor no numérico: '${val}'.`);
              const min = c * 15 + 1;
              const max = (c + 1) * 15;
              if (num < min || num > max) throw new Error(`Número ${num} en columna ${letras[c]} fuera de rango (${min}-${max}).`);
              row.push(num);
            }
          }
          rows.push(row);
        }
        rows[2][2] = 'Free';
        out.push({ id, rows });
      } catch (e) {
        errs.push(`<li><strong>${window.API.esc(id)}:</strong> ${window.API.esc(e.message)}</li>`);
      }
    }
    if (errs.length) throw new Error(`<ul class="mb-0 ps-3">${errs.join('')}</ul>`);
    return out;
  }

  function parseCards90(text) {
    const rawCards = text.split(/(?=#)/).filter(b => b.trim().length > 0);
    const out = [];
    const errs = [];
    const seen = new Set();

    for (const raw of rawCards) {
      let id = 'Desconocido';
      try {
        const parts = raw.split(':');
        if (parts.length < 2) throw new Error("Falta el separador ':'.");
        id = parts[0].trim();
        if (!id.startsWith('#')) throw new Error("El ID debe iniciar con '#'.");
        const tokens = parts.slice(1).join(':').replace(/\s+/g, ' ').split(',').map(n => n.trim()).filter(Boolean);
        if (tokens.length !== 27) throw new Error(`Tiene ${tokens.length} posiciones en lugar de 27.`);

        const rows = [];
        const cardNums = new Set();
        let total = 0;

        for (let r = 0; r < 3; r++) {
          const row = [];
          let inRow = 0;
          for (let c = 0; c < 9; c++) {
            const val = tokens[r * 9 + c];
            if (val.toUpperCase() === 'X' || val === '-' || val.toLowerCase() === 'null' || val.toLowerCase() === 'free') {
              row.push('');
            } else {
              const num = parseInt(val, 10);
              if (isNaN(num)) throw new Error(`Valor inválido '${val}' en Fila ${r + 1}, Col ${c + 1}.`);
              const [min, max] = getCol90Range(c);
              if (num < min || num > max) throw new Error(`Número ${num} en Col ${c + 1} fuera de ${min}-${max}.`);
              if (cardNums.has(num)) throw new Error(`Número ${num} repetido.`);
              cardNums.add(num);
              row.push(num);
              inRow++;
              total++;
            }
          }
          if (inRow !== 5) throw new Error(`Fila ${r + 1} tiene ${inRow} números (deben ser 5).`);
          rows.push(row);
        }
        if (total !== 15) throw new Error(`Tiene ${total} números en lugar de 15.`);

        for (let c = 0; c < 9; c++) {
          const colNums = [];
          for (let r = 0; r < 3; r++) if (rows[r][c] !== '') colNums.push(rows[r][c]);
          if (colNums.length === 0) throw new Error(`Columna ${c + 1} vacía.`);
          if (colNums.length === 3) throw new Error(`Columna ${c + 1} llena (máx. 2 números).`);
          if (colNums.length === 2 && colNums[0] >= colNums[1]) throw new Error(`Columna ${c + 1} desordenada.`);
        }

        const sig = rows.flat().map(x => x === '' ? 'X' : x).join(',');
        if (seen.has(sig)) throw new Error('Cartón duplicado en la lista.');
        seen.add(sig);
        out.push({ id, rows });
      } catch (e) {
        errs.push(`<li><strong>${window.API.esc(id)}:</strong> ${window.API.esc(e.message)}</li>`);
      }
    }
    if (errs.length) throw new Error(`<ul class="mb-0 ps-3">${errs.join('')}</ul>`);
    return out;
  }

  // --- GENERADOR DE CARTONES DE PRUEBA (75 BOLAS: 6 CARTONES VÁLIDOS) ---
  function generateValid75Sample() {
    clearInput();
    const prefix = Math.floor(100 + Math.random() * 900);
    const lines = [];

    for (let i = 0; i < 6; i++) {
      const cols = [];
      for (let c = 0; c < 5; c++) {
        const min = c * 15 + 1;
        const pool = [];
        for (let n = min; n < min + 15; n++) pool.push(n);
        cols.push(shuffleArray(pool).slice(0, 5));
      }
      const rows = [];
      for (let r = 0; r < 5; r++) {
        const row = [];
        for (let c = 0; c < 5; c++) {
          row.push(r === 2 && c === 2 ? 'Free' : cols[c][r]);
        }
        rows.push(row.join(','));
      }
      lines.push(`#P75-${prefix}${i + 1}: ${rows.join(', ')}`);
    }

    currentEventName = `Prueba 75 Bolas (${prefix})`;
    document.getElementById('vb-card-input').value = lines.join('\n\n');
    window.APP.toast('6 cartones de prueba (75 bolas) generados.', 'success');
  }

  // --- GENERADOR EXACTO DE SERIE VÁLIDA (90 BOLAS: 6 CARTONES / 90 NÚMEROS EXACTOS) ---
  function generateValid90Series() {
    clearInput();

    // Cada tarjeta tiene 3 columnas de 1 número y 6 columnas de 2 números (= 15 números).
    // Suma por columna en la serie completa: [9, 10, 10, 10, 10, 10, 10, 10, 11] = 90 bolas exactas.
    const singleColsByCard = [
      [0, 1, 2],
      [0, 3, 4],
      [0, 5, 6],
      [1, 4, 7],
      [2, 5, 8],
      [3, 6, 7]
    ];

    const colPools = [];
    for (let c = 0; c < 9; c++) {
      const [min, max] = getCol90Range(c);
      const nums = [];
      for (let n = min; n <= max; n++) nums.push(n);
      colPools.push(shuffleArray(nums));
    }

    const prefix = Math.floor(100 + Math.random() * 900);
    const lines = [];

    for (let i = 0; i < 6; i++) {
      const singleSet = new Set(singleColsByCard[i]);
      const singleCols = shuffleArray(singleColsByCard[i]);
      const doubleCols = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7, 8].filter(c => !singleSet.has(c)));

      const grid = Array.from({ length: 3 }, () => Array(9).fill('X'));

      // 3 columnas simples -> 1 número en cada fila
      const singleRows = shuffleArray([0, 1, 2]);
      singleCols.forEach((c, idx) => {
        grid[singleRows[idx]][c] = colPools[c].pop();
      });

      // 6 columnas dobles -> 4 números adicionales en cada fila (total exacto: 5 por fila)
      const rowPairs = shuffleArray([[0, 1], [0, 1], [0, 2], [0, 2], [1, 2], [1, 2]]);
      doubleCols.forEach((c, idx) => {
        const pair = rowPairs[idx];
        const picked = [colPools[c].pop(), colPools[c].pop()].sort((a, b) => a - b);
        grid[pair[0]][c] = picked[0];
        grid[pair[1]][c] = picked[1];
      });

      lines.push(`#C90-${prefix}${i + 1}: ${grid.map(r => r.join(',')).join(', ')}`);
    }

    currentEventName = `Serie 90 Bolas (${prefix})`;
    document.getElementById('vb-card-input').value = lines.join('\n\n');
    window.APP.toast('Serie válida de 6 cartones (90 bolas) generada.', 'success');
  }

  // --- CÁLCULO DE CERCANÍA ("CASI BINGO") ---

  function getMissingForPattern(card, pat) {
    if (bingoMode === '90') {
      if (pat.type90) {
        const rowMissing = [0, 0, 0];
        for (let r = 0; r < 3; r++) {
          let miss = 0;
          for (let c = 0; c < 9; c++) {
            if (card.rows[r][c] !== '' && !card.marked[r][c]) miss++;
          }
          rowMissing[r] = miss;
        }
        rowMissing.sort((a, b) => a - b);
        if (pat.type90 === 'line1') return rowMissing[0];
        if (pat.type90 === 'line2') return rowMissing[0] + rowMissing[1];
        if (pat.type90 === 'full') return rowMissing[0] + rowMissing[1] + rowMissing[2];
      }
      if (pat.grid) {
        let miss = 0;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 9; c++) {
            if (pat.grid[r][c] && !card.marked[r][c]) miss++;
          }
        }
        return miss;
      }
      return 999;
    }

    let miss = 0;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (pat.grid && pat.grid[r][c] && !card.marked[r][c]) miss++;
      }
    }
    return miss;
  }

  function getCardClosestProgress(card) {
    const isCardEsp = card.id.toUpperCase().includes('ESP-');
    let best = null;
    for (const pk of activePatterns) {
      if (card.wonPatterns.has(pk)) continue;
      const pat = patterns[pk];
      if (!pat) continue;
      if (bingoMode === '75' && (isCardEsp !== Boolean(pat.isSpecial))) continue;
      const missing = getMissingForPattern(card, pat);
      if (best === null || missing < best.missing) {
        best = { missing, patternName: pat.name };
      }
    }
    return best;
  }

  // --- MOTOR DE PARTIDA ---

  function startGame() {
    let parsed;
    try {
      parsed = getPreparedCards();
    } catch (err) {
      return window.APP.showModal('Corrige tus cartones', err.message);
    }
    if (!parsed.length) return window.APP.toast('Ingresa o importa al menos un cartón.', 'warning');

    calledNumbers = new Set();
    calledNumbersOrder = [];
    alertedWins = new Set();
    winAuditLog = [];
    hasWarnedNoPattern = false;
    currentPage = 1;

    bingoCards = parsed.map((cd, idx) => {
      if (bingoMode === '90') {
        return { id: cd.id, origIdx: idx, rows: cd.rows, marked: Array.from({ length: 3 }, () => Array(9).fill(false)), wonPatterns: new Set(), wasAlmost: false };
      }
      const m = Array.from({ length: 5 }, () => Array(5).fill(false));
      m[2][2] = true;
      return { id: cd.id, origIdx: idx, rows: cd.rows, marked: m, wonPatterns: new Set(), wasAlmost: false };
    });

    enterGameView();
    saveGameState();
    sendTelemetry('INICIO_JUEGO', `Evento: ${currentEventName} | Modo: ${bingoMode}B | Cartones: ${bingoCards.length}`);
  }

  function handleNewRound() {
    if (!calledNumbersOrder.length) {
      return window.APP.toast('El tablero ya está limpio para iniciar la ronda.', 'info');
    }
    showConfirmModal(
      'Iniciar nueva ronda',
      'Se limpiarán todas las bolas cantadas, el historial y los ganadores. <br><strong>Tus cartones cargados y jugadas seleccionadas se conservarán intactos.</strong>',
      'Iniciar nueva ronda',
      'btn-emerald fw-bold',
      () => {
        calledNumbers = new Set();
        calledNumbersOrder = [];
        alertedWins = new Set();
        winAuditLog = [];
        hasWarnedNoPattern = false;
        currentPage = 1;

        const rMax = bingoMode === '90' ? 3 : 5;
        const cMax = bingoMode === '90' ? 9 : 5;
        bingoCards.forEach(card => {
          card.marked = Array.from({ length: rMax }, () => Array(cMax).fill(false));
          if (bingoMode === '75') card.marked[2][2] = true;
          card.wonPatterns = new Set();
          card.wasAlmost = false;
        });

        const fw = document.getElementById('vb-filter-winners');
        if (fw) fw.checked = false;

        const maxBalls = bingoMode === '90' ? 90 : 75;
        document.getElementById('vb-drawn-counter').textContent = `0/${maxBalls}`;
        refreshMasterBoard();
        renderHistory();
        updateUndoButton();
        renderActivePatternsBar();
        recalculateWins(true);
        saveGameState();
        window.APP.toast('Nueva ronda lista con los mismos cartones.', 'success');
        sendTelemetry('NUEVA_RONDA', `Evento: ${currentEventName} | Modo: ${bingoMode}B | Cartones: ${bingoCards.length}`);
      }
    );
  }

  function enterGameView() {
    const maxBalls = bingoMode === '90' ? 90 : 75;
    document.getElementById('vb-drawn-counter').textContent = `${calledNumbers.size}/${maxBalls}`;
    document.getElementById('vb-total-badge').textContent = `${bingoCards.length} cartones`;
    document.getElementById('vb-mode-badge').textContent = bingoMode === '90' ? 'Modo 90 Bolas (3×9)' : 'Modo 75 Bolas (5×5)';

    initMasterBoard();
    updateBoardClickUI();
    refreshMasterBoard();
    renderPatternCheckboxes();
    renderActivePatternsBar();
    renderHistory();
    updateUndoButton();
    recalculateWins(true);
    setDockActive('board');

    document.getElementById('vb-setup-view').classList.add('d-none');
    document.getElementById('vb-game-view').classList.remove('d-none');
  }

  function restoreGameStateIfAny() {
    const raw = localStorage.getItem('vb_game_state_v1');
    if (!raw) return;
    try {
      const s = JSON.parse(raw);
      if (!s.isGameActive || !s.bingoCards || !s.bingoCards.length) return;
      setMode(s.bingoMode || '75');
      currentEventName = s.currentEventName || 'Partida Manual';
      calledNumbers = new Set(s.calledNumbers || []);
      calledNumbersOrder = s.calledNumbersOrder || [];
      alertedWins = new Set(s.alertedWins || []);
      winAuditLog = s.winAuditLog || [];
      bingoCards = s.bingoCards.map((c, idx) => {
        const rCount = bingoMode === '90' ? 3 : 5;
        const cCount = bingoMode === '90' ? 9 : 5;
        const m = Array.from({ length: rCount }, () => Array(cCount).fill(false));
        if (bingoMode === '75') m[2][2] = true;
        for (let r = 0; r < rCount; r++) {
          for (let col = 0; col < cCount; col++) {
            if (calledNumbers.has(c.rows[r][col])) m[r][col] = true;
          }
        }
        return { id: c.id, origIdx: idx, rows: c.rows, marked: m, wonPatterns: new Set(c.wonPatterns || []), wasAlmost: false };
      });
      enterGameView();
    } catch (e) {}
  }

  function initMasterBoard() {
    const board = document.getElementById('vb-master-board');
    if (!board) return;
    board.innerHTML = '';
    if (bingoMode === '90') {
      board.className = 'master-board-grid-90';
      for (let n = 1; n <= 90; n++) {
        board.insertAdjacentHTML('beforeend', `<div class="board-num-90" id="vb-bnum-${n}" data-num="${n}">${n}</div>`);
      }
    } else {
      board.className = 'master-board-grid-75';
      ['B', 'I', 'N', 'G', 'O'].forEach((letter, i) => {
        let col = `<div><div class="board-letter">${letter}</div>`;
        for (let j = 1; j <= 15; j++) {
          const n = i * 15 + j;
          col += `<div class="board-num" id="vb-bnum-${n}" data-num="${n}">${n}</div>`;
        }
        col += '</div>';
        board.insertAdjacentHTML('beforeend', col);
      });
    }
    updateBoardClickUI();
  }

  function refreshMasterBoard() {
    document.querySelectorAll('.board-num, .board-num-90').forEach(el => el.classList.remove('is-called', 'is-last-called'));
    const last = calledNumbersOrder.length ? calledNumbersOrder[calledNumbersOrder.length - 1] : null;
    calledNumbers.forEach(n => {
      const el = document.getElementById(`vb-bnum-${n}`);
      if (el) {
        el.classList.add('is-called');
        if (n === last) el.classList.add('is-last-called');
      }
    });
  }

  function renderPatternCheckboxes() {
    const box = document.getElementById('vb-pattern-list');
    if (!box) return;
    box.innerHTML = Object.keys(patterns).map(key => {
      const p = patterns[key];
      const checked = activePatterns.includes(key) ? 'checked' : '';
      const esp = p.isSpecial ? '<span class="badge bg-danger ms-1" style="font-size:0.62rem;">ESP</span>' : '';
      const editBtn = p.type90 ? '' : `<button type="button" class="btn btn-link btn-sm p-0 text-muted-app vb-edit-pat" data-key="${window.API.esc(key)}"><i class="bi bi-pencil"></i></button>`;
      return `
        <div class="d-flex justify-content-between align-items-center py-1 px-1 rounded">
          <label class="form-check-label small d-flex align-items-center gap-2 text-truncate" style="cursor:pointer;">
            <input type="checkbox" class="form-check-input mt-0 vb-pat-cb" value="${window.API.esc(key)}" ${checked}>
            <span class="text-truncate">${window.API.esc(p.name)}${esp}</span>
          </label>
          ${editBtn}
        </div>
      `;
    }).join('');

    box.querySelectorAll('.vb-pat-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        activePatterns = Array.from(box.querySelectorAll('.vb-pat-cb:checked')).map(x => x.value);
        savePatterns();
        renderActivePatternsBar();
        recalculateWins();
      });
    });
    box.querySelectorAll('.vb-edit-pat').forEach(btn => {
      btn.addEventListener('click', () => openPatternModal(btn.dataset.key));
    });
  }

  function checkCardWin(card, pat) {
    return getMissingForPattern(card, pat) === 0;
  }

  function recalculateWins(silent = false, historicalWins = []) {
    const newWins = [];
    let newlyAlmostCount = 0;
    const lastBall = calledNumbersOrder.length ? calledNumbersOrder[calledNumbersOrder.length - 1] : '-';
    const turn = calledNumbersOrder.length;
    const nowTime = new Date().toLocaleTimeString();

    bingoCards.forEach((card, idx) => {
      const toCheck = new Set(activePatterns);
      if (historicalWins[idx]) historicalWins[idx].forEach(p => toCheck.add(p));
      const isCardEsp = card.id.toUpperCase().includes('ESP-');

      toCheck.forEach(pk => {
        const pat = patterns[pk];
        if (!pat) return;
        if (bingoMode === '75' && (isCardEsp !== Boolean(pat.isSpecial))) return;
        if (!card.wonPatterns.has(pk) && checkCardWin(card, pat)) {
          card.wonPatterns.add(pk);
          const winKey = `${card.id}-${pk}`;
          if (!alertedWins.has(winKey)) {
            alertedWins.add(winKey);
            if (!silent) newWins.push({ card, pattern: pat });
            if (!winAuditLog.some(x => x.winKey === winKey)) {
              winAuditLog.push({ winKey, cardId: card.id, patternName: pat.name, ball: lastBall, turn, timestamp: nowTime });
            }
          }
        }
      });

      const prog = getCardClosestProgress(card);
      card._closest = prog;
      const isNowAlmost = Boolean(prog && prog.missing === 1);
      if (!silent && isNowAlmost && !card.wasAlmost) {
        newlyAlmostCount++;
      }
      card.wasAlmost = isNowAlmost;
    });

    renderAllCards();
    renderWinnersList();
    updateMobileDockBadges();

    if (newWins.length) {
      playTone('bingo');
      announceWinners(newWins);
    } else if (!silent && newlyAlmostCount > 0) {
      playTone('almost');
      window.APP.toast(
        newlyAlmostCount === 1 ? '🔥 ¡Un cartón quedó a solo 1 bola de ganar!' : `🔥 ¡${newlyAlmostCount} cartones quedaron a 1 bola de ganar!`,
        'warning'
      );
    } else if (!silent) {
      playTone('tick');
    }

    if (!document.getElementById('vb-game-view').classList.contains('d-none')) saveGameState();
  }

  function announceWinners(wins) {
    const grouped = {};
    const wonPatternsMap = new Map();

    wins.forEach(w => {
      if (!grouped[w.card.id]) grouped[w.card.id] = [];
      grouped[w.card.id].push(w.pattern.name);
      if (w.pattern && w.pattern.id) {
        wonPatternsMap.set(w.pattern.id, w.pattern.name);
      }
    });

    const cardsHtml = Object.keys(grouped).map(cid => `
      <div class="p-3 rounded-3 bg-success-subtle border border-success mb-2">
        <div class="fw-bold fs-5 text-success">🎉 Cartón ${window.API.esc(cid)}</div>
        <div class="small fw-semibold">${grouped[cid].map(window.API.esc).join(' • ')}</div>
      </div>
    `).join('');

    const patternChecksHtml = Array.from(wonPatternsMap.entries()).map(([pid, pname]) => `
      <label class="form-check-label d-flex align-items-center gap-2 py-1 small" style="cursor:pointer;">
        <input type="checkbox" class="form-check-input mt-0 vb-uncheck-win-pat" value="${window.API.esc(pid)}" checked>
        <span>Desactivar jugada <strong>${window.API.esc(pname)}</strong></span>
      </label>
    `).join('');

    const html = `
      ${cardsHtml}
      <div class="mt-3 p-3 rounded-3 bg-subtle-app border">
        <div class="small fw-bold mb-1">¿Desmarcar figuras que ya salieron ganadoras?</div>
        <div class="text-muted-app mb-2" style="font-size:0.75rem;">
          Los premios ganados se mantienen en el cartón y en el acta TXT, pero dejarán de verificarse para el resto de la ronda.
        </div>
        ${patternChecksHtml}
      </div>
    `;

    window.APP.showModal('¡BINGO!', html, [
      { label: 'Mantener activas', cls: 'btn-outline-secondary', dismiss: true },
      {
        label: 'Desmarcar y continuar',
        cls: 'btn-emerald fw-bold',
        onClick: (close) => {
          const toDisable = Array.from(document.querySelectorAll('.vb-uncheck-win-pat:checked')).map(cb => cb.value);
          if (toDisable.length) {
            activePatterns = activePatterns.filter(pk => !toDisable.includes(pk));
            savePatterns();
            renderPatternCheckboxes();
            renderActivePatternsBar();
            recalculateWins(true);
            window.APP.toast(
              toDisable.length === 1 ? 'Jugada ganadora desmarcada.' : `${toDisable.length} jugadas ganadoras desmarcadas.`,
              'info'
            );
          }
          close();
        }
      }
    ]);
  }

  function renderWinnersList() {
    const panel = document.getElementById('vb-winners-panel');
    const list = document.getElementById('vb-winners-list');
    const count = document.getElementById('vb-winners-count');
    const winners = bingoCards.filter(c => c.wonPatterns.size > 0);
    if (!winners.length) {
      panel.classList.add('d-none');
      return;
    }
    panel.classList.remove('d-none');
    count.textContent = winners.length;
    list.innerHTML = winners.map(c => {
      const names = Array.from(c.wonPatterns).map(pk => patterns[pk] ? patterns[pk].name : pk).join(' • ');
      return `
        <div class="p-2 rounded bg-success-subtle border border-success-subtle vb-win-jump" data-cid="${window.API.esc(c.id)}" style="cursor:pointer;">
          <div class="d-flex justify-content-between align-items-center">
            <strong class="small">${window.API.esc(c.id)}</strong>
            <span class="badge bg-success" style="font-size:0.65rem;">¡Bingo!</span>
          </div>
          <div class="small text-muted-app text-truncate">${window.API.esc(names)}</div>
        </div>
      `;
    }).join('');

    list.querySelectorAll('.vb-win-jump').forEach(el => {
      el.addEventListener('click', () => {
        document.getElementById('vb-search-card').value = el.dataset.cid;
        currentPage = 1;
        renderAllCards();
        jumpToCards();
      });
    });
  }

  function renderAllCards() {
    const container = document.getElementById('vb-cards-container');
    if (!container) return;
    const q = (document.getElementById('vb-search-card')?.value || '').trim().toLowerCase();
    const onlyWin = document.getElementById('vb-filter-winners')?.checked || false;

    const filtered = bingoCards.filter(c => {
      if (onlyWin && c.wonPatterns.size === 0) return false;
      if (q && !c.id.toLowerCase().includes(q)) return false;
      return true;
    });

    if (sortClosestEnabled) {
      filtered.sort((a, b) => {
        const aWin = a.wonPatterns.size > 0 ? 1 : 0;
        const bWin = b.wonPatterns.size > 0 ? 1 : 0;
        if (aWin !== bWin) return bWin - aWin;
        const aMiss = a._closest ? a._closest.missing : 999;
        const bMiss = b._closest ? b._closest.missing : 999;
        if (aMiss !== bMiss) return aMiss - bMiss;
        return (a.origIdx || 0) - (b.origIdx || 0);
      });
    } else {
      filtered.sort((a, b) => (a.origIdx || 0) - (b.origIdx || 0));
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / CARDS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;
    const slice = filtered.slice((currentPage - 1) * CARDS_PER_PAGE, currentPage * CARDS_PER_PAGE);

    const lastNum = calledNumbersOrder.length ? calledNumbersOrder[calledNumbersOrder.length - 1] : null;
    const colCls = bingoMode === '90' ? 'col-12 col-xl-6' : 'col-12 col-md-6 col-xl-4';

    container.innerHTML = slice.map(card => {
      const prog = card._closest || getCardClosestProgress(card);
      const isWinner = card.wonPatterns.size > 0;
      const isAlmost = !isWinner && prog && prog.missing === 1;

      let statusBadge = '';
      if (isWinner) {
        statusBadge = '<span class="vb-almost-badge bg-success text-white">🏆 ¡Bingo!</span>';
      } else if (prog && prog.missing === 1) {
        statusBadge = `<span class="vb-almost-badge vb-almost-hot" title="${window.API.esc(prog.patternName)}">🔥 Falta 1</span>`;
      } else if (prog && prog.missing <= 4) {
        statusBadge = `<span class="vb-almost-badge bg-subtle-app text-body border" title="${window.API.esc(prog.patternName)}">Faltan ${prog.missing}</span>`;
      } else if (prog && prog.missing < 999) {
        statusBadge = `<span class="vb-almost-badge text-muted-app" title="${window.API.esc(prog.patternName)}">-${prog.missing}</span>`;
      }

      let body = '';
      if (bingoMode === '90') {
        const hdr = ['1-9','10-19','20-29','30-39','40-49','50-59','60-69','70-79','80-90'];
        body += `<div class="bingo-grid-90 text-center custom-header-bg fw-bold py-1" style="font-size:0.65rem;">${hdr.map(h => `<div>${h}</div>`).join('')}</div>`;
        body += '<div class="p-2"><div class="bingo-grid-90">';
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 9; c++) {
            const v = card.rows[r][c];
            const isM = card.marked[r][c];
            const isLast = v !== '' && v === lastNum;
            body += `<div class="bingo-cell-90 ${v === '' ? 'is-empty' : ''} ${isM ? 'is-marked' : ''} ${isLast ? 'is-last-marked' : ''}"><span>${v}</span></div>`;
          }
        }
        body += '</div></div>';
      } else {
        body += '<div class="bingo-grid-75 text-center custom-header-bg fw-bold py-1"><div>B</div><div>I</div><div>N</div><div>G</div><div>O</div></div>';
        body += '<div class="p-2"><div class="bingo-grid-75">';
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            const v = card.rows[r][c];
            const isM = card.marked[r][c];
            const isF = v === 'Free';
            const isLast = v === lastNum;
            body += `<div class="bingo-cell ${isF ? 'is-free' : ''} ${v === '' ? 'is-empty' : ''} ${isM ? 'is-marked' : ''} ${isLast ? 'is-last-marked' : ''}"><span>${v}</span></div>`;
          }
        }
        body += '</div></div>';
      }

      let footer = '';
      if (isWinner) {
        const badges = Array.from(card.wonPatterns).map(pk => `<span class="badge bg-success">${window.API.esc(patterns[pk] ? patterns[pk].name : pk)}</span>`).join(' ');
        footer = `<div class="p-2 bg-success-subtle border-top d-flex flex-wrap gap-1">${badges}</div>`;
      } else if (isAlmost && prog) {
        footer = `<div class="px-2 py-1 bg-warning-subtle border-top text-center small fw-semibold text-warning-emphasis">A 1 bola de: ${window.API.esc(prog.patternName)}</div>`;
      }

      return `
        <div class="${colCls}">
          <div class="vb-card-wrapper ${isWinner ? 'is-winner' : (isAlmost ? 'is-almost' : '')}">
            <div class="d-flex justify-content-between align-items-center px-3 py-2 bg-subtle-app border-bottom">
              <span class="fw-bold">${window.API.esc(card.id)}</span>
              ${statusBadge}
            </div>
            ${body}
            ${footer}
          </div>
        </div>
      `;
    }).join('');

    const pagWrap = document.getElementById('vb-pagination-wrap');
    if (pagWrap) pagWrap.classList.toggle('d-none', totalPages <= 1);
    document.getElementById('vb-page-label').textContent = `Pág ${currentPage} de ${totalPages} (${filtered.length})`;
    document.getElementById('vb-prev-page').disabled = currentPage <= 1;
    document.getElementById('vb-next-page').disabled = currentPage >= totalPages;
  }

  function renderHistory() {
    const box = document.getElementById('vb-history');
    if (!box) return;
    const rev = [...calledNumbersOrder].reverse();
    box.innerHTML = rev.map((num, idx) => {
      const cls = idx === 0 ? 'ball-pill-last' : (idx < 5 ? 'ball-pill-recent' : 'ball-pill-old');
      return `<div class="ball-pill ${cls}" data-num="${num}" title="Doble clic para borrar">${num}</div>`;
    }).join('');

    box.querySelectorAll('.ball-pill').forEach(el => {
      el.addEventListener('dblclick', () => removeNumber(parseInt(el.dataset.num, 10), false));
    });
  }

  function callNumber(num) {
    const maxBalls = bingoMode === '90' ? 90 : 75;
    if (isNaN(num) || num < 1 || num > maxBalls) {
      return window.APP.toast(`Ingresa un número del 1 al ${maxBalls}.`, 'warning');
    }
    if (calledNumbers.has(num)) {
      return window.APP.toast(`El número ${num} ya fue cantado.`, 'warning');
    }

    if (getActivePatternObjs().length === 0 && !hasWarnedNoPattern) {
      hasWarnedNoPattern = true;
      window.APP.toast('⚠️ No has seleccionado ningún patrón a jugar. Elige al menos uno en PATRONES / PREMIOS.', 'warning');
    }

    calledNumbers.add(num);
    calledNumbersOrder.push(num);
    document.getElementById('vb-drawn-counter').textContent = `${calledNumbers.size}/${maxBalls}`;

    const rMax = bingoMode === '90' ? 3 : 5;
    const cMax = bingoMode === '90' ? 9 : 5;
    bingoCards.forEach(card => {
      for (let r = 0; r < rMax; r++) {
        for (let c = 0; c < cMax; c++) {
          if (card.rows[r][c] === num) { card.marked[r][c] = true; break; }
        }
      }
    });

    refreshMasterBoard();
    renderHistory();
    updateUndoButton();
    recalculateWins();
  }

  function handleAddNumber() {
    const inp = document.getElementById('vb-num-input');
    const num = parseInt(inp.value, 10);
    inp.value = '';
    callNumber(num);
    inp.focus();
  }

  function handleUndoLast() {
    if (!calledNumbersOrder.length) return;
    const last = calledNumbersOrder[calledNumbersOrder.length - 1];
    removeNumber(last, true);
    window.APP.toast(`Bola ${last} deshecha.`, 'info');
  }

  function handleDeleteNumber() {
    const inp = document.getElementById('vb-del-input');
    const num = parseInt(inp.value, 10);
    inp.value = '';
    if (isNaN(num)) {
      if (!calledNumbersOrder.length) return window.APP.toast('No hay números para borrar.', 'info');
      return handleUndoLast();
    }
    removeNumber(num, false);
  }

  function performRemoveNumber(num) {
    const histWins = bingoCards.map(c => Array.from(c.wonPatterns));
    calledNumbers.delete(num);
    calledNumbersOrder = calledNumbersOrder.filter(n => n !== num);

    const rMax = bingoMode === '90' ? 3 : 5;
    const cMax = bingoMode === '90' ? 9 : 5;
    bingoCards.forEach(card => {
      card.marked = Array.from({ length: rMax }, () => Array(cMax).fill(false));
      if (bingoMode === '75') card.marked[2][2] = true;
      card.wonPatterns = new Set();
      calledNumbersOrder.forEach(n => {
        for (let r = 0; r < rMax; r++) {
          for (let c = 0; c < cMax; c++) if (card.rows[r][c] === n) card.marked[r][c] = true;
        }
      });
    });

    alertedWins.clear();
    const maxBalls = bingoMode === '90' ? 90 : 75;
    document.getElementById('vb-drawn-counter').textContent = `${calledNumbers.size}/${maxBalls}`;
    refreshMasterBoard();
    renderHistory();
    updateUndoButton();
    recalculateWins(true, histWins);
    winAuditLog = winAuditLog.filter(entry => alertedWins.has(entry.winKey));
    saveGameState();
  }

  function removeNumber(num, skipConfirm) {
    if (!calledNumbers.has(num)) return window.APP.toast(`El número ${num} no ha sido cantado.`, 'warning');
    if (skipConfirm) {
      performRemoveNumber(num);
      return;
    }
    showConfirmModal(
      'Desmarcar bola',
      `¿Deseas quitar la bola <strong>${num}</strong> del tablero y recalcular tus cartones?`,
      `Quitar bola ${num}`,
      'btn-danger fw-bold',
      () => {
        performRemoveNumber(num);
        window.APP.toast(`Bola ${num} eliminada del historial.`, 'info');
      }
    );
  }

  // --- EDITOR DE PATRONES EN MODAL ---

  function openPatternModal(patternId) {
    const existing = patternId ? patterns[patternId] : null;
    const rMax = bingoMode === '90' ? 3 : 5;
    const cMax = bingoMode === '90' ? 9 : 5;
    const grid = existing && existing.grid
      ? existing.grid.map(r => r.map(v => Boolean(v)))
      : Array.from({ length: rMax }, () => Array(cMax).fill(false));
    if (bingoMode === '75') grid[2][2] = true;

    const hdr = bingoMode === '90'
      ? '<div class="bingo-grid-90 text-center custom-header-bg fw-bold py-1 small"><div>C1</div><div>C2</div><div>C3</div><div>C4</div><div>C5</div><div>C6</div><div>C7</div><div>C8</div><div>C9</div></div>'
      : '<div class="bingo-grid-75 text-center custom-header-bg fw-bold py-1"><div>B</div><div>I</div><div>N</div><div>G</div><div>O</div></div>';

    const cellsHtml = [];
    for (let r = 0; r < rMax; r++) {
      for (let c = 0; c < cMax; c++) {
        const isFree = bingoMode === '75' && r === 2 && c === 2;
        cellsHtml.push(`
          <div class="bingo-cell vb-edit-cell ${isFree ? 'is-free is-marked' : (grid[r][c] ? 'is-marked' : '')}" data-r="${r}" data-c="${c}" style="cursor:pointer;height:40px;">
            <span>${isFree ? 'FREE' : ''}</span>
          </div>
        `);
      }
    }

    const body = `
      <div class="mb-3">
        <label class="form-label small fw-semibold">Nombre de la jugada</label>
        <input type="text" id="patNameInput" class="form-control" value="${window.API.esc(existing ? existing.name : '')}" placeholder="Ej: Letra X o Marco">
      </div>
      ${bingoMode === '75' ? `
        <div class="form-check mb-3">
          <input type="checkbox" id="patEspInput" class="form-check-input" ${existing && existing.isSpecial ? 'checked' : ''}>
          <label for="patEspInput" class="form-check-label small fw-semibold text-danger">Solo para Cartones Especiales (#ESP-)</label>
        </div>
      ` : ''}
      <div class="border rounded-3 overflow-hidden mx-auto" style="max-width:${bingoMode === '90' ? '440px' : '270px'};">
        ${hdr}
        <div class="${bingoMode === '90' ? 'bingo-grid-90' : 'bingo-grid-75'}">${cellsHtml.join('')}</div>
      </div>
    `;

    const buttons = [];
    if (existing) {
      buttons.push({
        label: 'Eliminar',
        cls: 'btn-outline-danger me-auto',
        onClick: () => {
          showConfirmModal(
            'Eliminar jugada',
            `¿Seguro que deseas eliminar la jugada <strong>${window.API.esc(existing.name)}</strong>?`,
            'Sí, eliminar',
            'btn-danger fw-bold',
            () => {
              delete patterns[patternId];
              activePatterns = activePatterns.filter(id => id !== patternId);
              savePatterns();
              renderPatternCheckboxes();
              renderActivePatternsBar();
              recalculateWins(true);
              window.APP.toast('Jugada eliminada.', 'info');
            }
          );
        }
      });
    }
    buttons.push({ label: 'Cancelar', cls: 'btn-outline-secondary', dismiss: true });
    buttons.push({
      label: 'Guardar',
      cls: 'btn-emerald fw-bold',
      onClick: (close) => {
        const name = (document.getElementById('patNameInput').value || '').trim() || 'Jugada Personalizada';
        const isEsp = bingoMode === '75' ? document.getElementById('patEspInput').checked : false;
        let hasSel = false;
        for (let r = 0; r < rMax; r++) {
          for (let c = 0; c < cMax; c++) {
            if (grid[r][c] && !(bingoMode === '75' && r === 2 && c === 2)) hasSel = true;
          }
        }
        if (!hasSel) return window.APP.toast('Selecciona al menos una casilla.', 'warning');

        if (existing) {
          patterns[patternId].name = name;
          patterns[patternId].grid = grid;
          patterns[patternId].isSpecial = isEsp;
        } else {
          const newId = 'custom-' + Date.now();
          patterns[newId] = { id: newId, name, grid, isSpecial: isEsp };
          activePatterns.push(newId);
        }
        savePatterns();
        renderPatternCheckboxes();
        renderActivePatternsBar();
        recalculateWins();
        close();
      }
    });

    window.APP.showModal(existing ? 'Editar Jugada' : 'Crear Nueva Jugada', body, buttons);

    document.querySelectorAll('.vb-edit-cell').forEach(cell => {
      const r = parseInt(cell.dataset.r, 10);
      const c = parseInt(cell.dataset.c, 10);
      if (bingoMode === '75' && r === 2 && c === 2) return;
      cell.addEventListener('click', () => {
        grid[r][c] = !grid[r][c];
        cell.classList.toggle('is-marked', grid[r][c]);
      });
    });
  }

  function downloadAuditTxt() {
    const now = new Date();
    const lines = [
      '==========================================================',
      '           ACTA DE AUDITORÍA Y RESUMEN DE BINGO           ',
      '==========================================================',
      `Evento / Sorteo       : ${currentEventName}`,
      `Modalidad             : Bingo ${bingoMode} Bolas`,
      `Fecha y Hora Reporte  : ${now.toLocaleDateString()} ${now.toLocaleTimeString()}`,
      `Total Cartones Jugados: ${bingoCards.length}`,
      `Total Bolas Cantadas  : ${calledNumbersOrder.length} de ${bingoMode}`,
      '----------------------------------------------------------',
      'SECUENCIA DE BOLAS CANTADAS:',
      calledNumbersOrder.length ? calledNumbersOrder.join(', ') : 'Ninguna.',
      '----------------------------------------------------------',
      'REGISTRO CRONOLÓGICO DE GANADORES:'
    ];
    if (!winAuditLog.length) {
      lines.push('Sin ganadores registrados.');
    } else {
      winAuditLog.forEach((e, i) => {
        lines.push(`${i + 1}. Cartón: ${e.cardId} | Premio: ${e.patternName} | Bola: ${e.ball} (Turno #${e.turn}) | Hora: ${e.timestamp}`);
      });
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Auditoria_VerifiBingo_${now.toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    sendTelemetry('DESCARGA_TXT', `Evento: ${currentEventName} | Bolas: ${calledNumbersOrder.length} | Ganadores: ${winAuditLog.length}`);
  }

  return { render };
})();