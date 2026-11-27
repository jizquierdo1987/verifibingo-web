window.API = (function () {
  const SESS_TOKEN_KEY = 'vb_sess_token';
  const SESS_USER_KEY = 'vb_sess_user';
  const SESS_MFA_KEY = 'vb_sess_mfa';
  const DEVICE_ID_KEY = 'vb_device_id_v1';

  let inactivityTimer = null;
  let lastActivityTouch = 0;

  function getToken() {
    return sessionStorage.getItem(SESS_TOKEN_KEY) || '';
  }

  function getUser() {
    const raw = sessionStorage.getItem(SESS_USER_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function getMfaState() {
    return sessionStorage.getItem(SESS_MFA_KEY) || 'OK';
  }

  function setSession(token, user, mfaState) {
    if (token !== undefined && token !== null) {
      sessionStorage.setItem(SESS_TOKEN_KEY, token);
    }
    if (user !== undefined && user !== null) {
      sessionStorage.setItem(SESS_USER_KEY, JSON.stringify(user));
    }
    if (mfaState !== undefined && mfaState !== null) {
      sessionStorage.setItem(SESS_MFA_KEY, mfaState);
    }
    resetInactivityTimer();
  }

  function clearSession() {
    sessionStorage.removeItem(SESS_TOKEN_KEY);
    sessionStorage.removeItem(SESS_USER_KEY);
    sessionStorage.removeItem(SESS_MFA_KEY);
    if (inactivityTimer) {
      clearTimeout(inactivityTimer);
      inactivityTimer = null;
    }
  }

  function getOrCreateDeviceId() {
    let devId = localStorage.getItem(DEVICE_ID_KEY);
    if (!devId) {
      const arr = new Uint8Array(4);
      crypto.getRandomValues(arr);
      const hex = Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      devId = 'DEV-' + hex;
      localStorage.setItem(DEVICE_ID_KEY, devId);
    }
    return devId;
  }

  function getDeviceMetadata() {
    const ua = navigator.userAgent || '';
    let os = 'SO';
    if (ua.includes('Win')) os = 'Windows';
    else if (ua.includes('Mac')) os = 'macOS';
    else if (ua.includes('Android')) os = 'Android';
    else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';
    else if (ua.includes('Linux')) os = 'Linux';

    let browser = 'Web';
    if (ua.includes('Edg/')) browser = 'Edge';
    else if (ua.includes('Chrome/')) browser = 'Chrome';
    else if (ua.includes('Firefox/')) browser = 'Firefox';
    else if (ua.includes('Safari/') && !ua.includes('Chrome/')) browser = 'Safari';

    const screenRes = window.screen.width + 'x' + window.screen.height;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    return `${os} (${browser}) | ${screenRes} | ${tz}`;
  }

  function resolveEndpoint(action) {
    const user = getUser();
    const publicActions = ['public_config', 'public_solicitud', 'auth_login'];
    if (user && user.api_shard_url && !publicActions.includes(action)) {
      return user.api_shard_url;
    }
    return window.APP_CONFIG.API_BASE_URL;
  }

  async function call(action, payload = {}, opts = {}) {
    const url = resolveEndpoint(action);
    const body = {
      action: action,
      token: getToken(),
      payload: payload
    };

    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
      redirect: 'follow'
    });

    const text = await resp.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      throw new Error('Respuesta no válida del servidor. Verifica la URL /exec en config.js.');
    }

    // Intercepción automática de HTTP 428 (Step-Up MFA)
    if (data && data.status === 428) {
      if (data.code === 'MFA_SETUP_REQUIRED') {
        if (window.APP) window.APP.navigate('/mfa/configurar');
        throw new Error(data.error || 'Debes activar MFA primero.');
      }
      if (data.code === 'STEP_UP_REQUIRED' && !opts._retriedStepUp && window.MFAUI) {
        const verified = await window.MFAUI.promptStepUp();
        if (verified) {
          return call(action, payload, { ...opts, _retriedStepUp: true });
        }
        throw new Error('Verificación MFA cancelada.');
      }
    }

    if (data && data.status === 401 && !opts.ignoreAuthRedirect) {
      clearSession();
      if (window.APP) {
        window.APP.toast(data.error || 'Tu sesión expiró.', 'warning');
        window.APP.navigate('/login');
      }
      throw new Error(data.error || 'Sesión expirada.');
    }

    if (!data || data.ok === false) {
      const err = new Error((data && data.error) || 'Error en la operación.');
      err.code = data && data.code;
      err.raw = data;
      throw err;
    }

    return data;
  }

  function resetInactivityTimer() {
    if (!getToken()) return;
    const mins = (window.APP_CONFIG && window.APP_CONFIG.INACTIVITY_MINUTES) || 15;
    if (inactivityTimer) clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(async () => {
      if (!getToken()) return;
      try { await call('auth_logout', {}, { ignoreAuthRedirect: true }); } catch (e) {}
      clearSession();
      if (window.APP) {
        window.APP.toast('Sesión cerrada automáticamente por 15 min de inactividad.', 'warning');
        window.APP.navigate('/login');
      }
    }, mins * 60 * 1000);
  }

  function initInactivityWatcher() {
    const events = ['mousemove', 'keydown', 'click', 'touchstart'];
    events.forEach(ev => {
      window.addEventListener(ev, () => {
        const now = Date.now();
        if (now - lastActivityTouch > 15000) {
          lastActivityTouch = now;
          resetInactivityTimer();
        }
      }, { passive: true });
    });
  }

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  initInactivityWatcher();

  return {
    getToken,
    getUser,
    getMfaState,
    setSession,
    clearSession,
    getOrCreateDeviceId,
    getDeviceMetadata,
    call,
    esc
  };
})();