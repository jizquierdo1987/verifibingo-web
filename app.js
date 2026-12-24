window.APP = (function () {
  let lastRenderedPath = null;
  const publicConfig = {
    brand_name: window.APP_CONFIG.BRAND_NAME,
    whatsapp_comercial: window.APP_CONFIG.WHATSAPP_FALLBACK,
    whatsapp_mensaje: window.APP_CONFIG.WHATSAPP_DEFAULT_MSG
  };

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.setAttribute('data-bs-theme', t);
    localStorage.setItem('vb_theme', t);
    const icon = document.getElementById('themeToggleIcon');
    if (icon) icon.className = t === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
  }

  function toggleTheme() {
    const curr = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(curr === 'dark' ? 'light' : 'dark');
  }

  function toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const bgMap = { success: 'text-bg-success', danger: 'text-bg-danger', warning: 'text-bg-warning', info: 'text-bg-dark' };
    const el = document.createElement('div');
    el.className = `toast align-items-center border-0 ${bgMap[type] || 'text-bg-dark'}`;
    el.setAttribute('role', 'alert');
    el.innerHTML = `
      <div class="d-flex">
        <div class="toast-body small fw-semibold">${window.API.esc(message)}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `;
    container.appendChild(el);
    const t = new bootstrap.Toast(el, { delay: 3800 });
    t.show();
    el.addEventListener('hidden.bs.toast', () => el.remove());
  }

  function showModal(title, bodyHtml, buttons = []) {
    const modalEl = document.getElementById('liteModal');
    document.getElementById('liteModalTitle').textContent = title;
    document.getElementById('liteModalBody').innerHTML = bodyHtml;
    const footer = document.getElementById('liteModalFooter');
    footer.innerHTML = '';

    const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    const close = () => bsModal.hide();

    if (!buttons.length) {
      buttons = [{ label: 'Entendido', cls: 'btn-emerald', dismiss: true }];
    }

    buttons.forEach(b => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn btn-sm ${b.cls || 'btn-secondary'}`;
      btn.textContent = b.label;
      if (b.dismiss) {
        btn.setAttribute('data-bs-dismiss', 'modal');
      } else if (typeof b.onClick === 'function') {
        btn.addEventListener('click', () => b.onClick(close));
      }
      footer.appendChild(btn);
    });

    bsModal.show();
  }

  function renderNavbar() {
    const nav = document.getElementById('app-navbar');
    if (!nav) return;
    const user = window.API.getUser();
    const isAuth = Boolean(window.API.getToken() && user && window.API.getMfaState() === 'OK');
    const isDark = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';

    nav.innerHTML = `
      <div class="container">
        <a class="navbar-brand d-flex flex-column lh-1" href="/" data-nav>
          <span class="fw-bolder fs-5"><span class="text-body">VERIFI</span><span class="text-emerald">BINGO</span></span>
          <span class="text-muted-app" style="font-size:0.68rem;">${window.API.esc(window.APP_CONFIG.BRAND_SUBTITLE)}</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2 small fw-semibold">
            ${!isAuth ? `
              <li class="nav-item"><a class="nav-link" href="/#inicio">Inicio</a></li>
              <li class="nav-item"><a class="nav-link" href="/#funciones">Funciones</a></li>
              <li class="nav-item"><a class="nav-link" href="/#planes">Planes</a></li>
              <li class="nav-item"><a class="nav-link" href="/#solicitar">Solicitar</a></li>
              <li class="nav-item"><a class="nav-link" href="${window.API.esc(window.APP_CONFIG.BLOG_GUIDE_URL)}" target="_blank" rel="noopener"><i class="bi bi-journal-text me-1"></i>Guía</a></li>
              <li class="nav-item ms-lg-2">
                <a class="btn btn-outline-secondary btn-sm fw-bold px-3" href="/login" data-nav>
                  <i class="bi bi-person-circle me-1"></i>Ingresar
                </a>
              </li>
            ` : `
              <li class="nav-item"><a class="nav-link" href="/app" data-nav><i class="bi bi-grid-3x3-gap me-1"></i>Verificador</a></li>
              ${user.rol === 'platform_owner' ? `<li class="nav-item"><a class="nav-link" href="/admin" data-nav><i class="bi bi-speedometer2 me-1"></i>Admin</a></li>` : ''}
              <li class="nav-item"><a class="nav-link" href="/seguridad" data-nav><i class="bi bi-shield-check me-1"></i>Seguridad</a></li>
              <li class="nav-item"><a class="nav-link" href="${window.API.esc(window.APP_CONFIG.BLOG_GUIDE_URL)}" target="_blank" rel="noopener"><i class="bi bi-journal-text me-1"></i>Guía / Prompts</a></li>
              <li class="nav-item ms-lg-2">
                <button type="button" id="navLogoutBtn" class="btn btn-outline-danger btn-sm fw-semibold">
                  <i class="bi bi-box-arrow-right me-1"></i>Salir
                </button>
              </li>
            `}
            <li class="nav-item ms-lg-1">
              <button type="button" id="themeToggleBtn" class="btn btn-link nav-link px-2" title="Cambiar tema">
                <i id="themeToggleIcon" class="bi ${isDark ? 'bi-sun-fill' : 'bi-moon-stars-fill'}"></i>
              </button>
            </li>
          </ul>
        </div>
      </div>
    `;

    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
    const logoutBtn = document.getElementById('navLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        try { await window.API.call('auth_logout', {}, { ignoreAuthRedirect: true }); } catch (e) {}
        window.API.clearSession();
        toast('Sesión cerrada.', 'info');
        navigate('/');
      });
    }
  }

  function scrollToHash(hash) {
    if (!hash || hash === '#') return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const navH = document.getElementById('app-navbar')?.offsetHeight || 68;
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  function navigate(pathWithHash) {
    const url = new URL(pathWithHash, window.location.origin);
    const samePath = url.pathname === window.location.pathname;
    window.history.pushState({}, '', url.pathname + url.hash);
    if (samePath && url.hash) {
      scrollToHash(url.hash);
      return;
    }
    route();
    if (url.hash) setTimeout(() => scrollToHash(url.hash), 80);
  }

  function route() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    lastRenderedPath = path;
    renderNavbar();

    const root = document.getElementById('app-root');
    const token = window.API.getToken();
    const user = window.API.getUser();
    const mfaState = window.API.getMfaState();

    // Redirecciones por MFA pendiente
    if (token && user) {
      if (mfaState === 'SETUP_REQUIRED' && path !== '/mfa/configurar') {
        return navigate('/mfa/configurar');
      }
      if (mfaState === 'VERIFY_REQUIRED' && path !== '/mfa/verificar') {
        return navigate('/mfa/verificar');
      }
    }

    if (path === '/') {
      window.ViewsPublic.renderLanding(root);
    } else if (path === '/login') {
      if (token && user && mfaState === 'OK') {
        return navigate(user.rol === 'platform_owner' ? '/admin' : '/app');
      }
      window.ViewsPublic.renderLogin(root);
    } else if (path === '/mfa/configurar') {
      if (!token) return navigate('/login');
      window.MFAUI.renderSetup(root);
    } else if (path === '/mfa/verificar') {
      if (!token) return navigate('/login');
      window.MFAUI.renderVerify(root);
    } else if (path === '/seguridad') {
      if (!token) return navigate('/login');
      window.MFAUI.renderSecurity(root);
    } else if (path === '/app') {
      if (!token) return navigate('/login');
      window.VerifierApp.render(root);
    } else if (path === '/admin') {
      if (!token) return navigate('/login');
      window.ViewsAdmin.render(root);
    } else {
      window.ViewsPublic.renderLanding(root);
    }
  }

  // Interceptar clics SPA y anclas # sin recargar
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (a.target === '_blank' || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

    if (href.startsWith('#')) {
      e.preventDefault();
      window.history.replaceState({}, '', window.location.pathname + href);
      scrollToHash(href);
      return;
    }

    if (href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
      const navMenu = document.getElementById('navMenu');
      if (navMenu && navMenu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    }
  });

  window.addEventListener('popstate', () => {
    const currPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currPath === lastRenderedPath && window.location.hash) {
      scrollToHash(window.location.hash);
      return;
    }
    route();
  });

  async function init() {
    applyTheme(localStorage.getItem('vb_theme') || 'light');
    // Cargar WhatsApp comercial desde backend sin bloquear la primera pintura
    window.API.call('public_config', {}, { ignoreAuthRedirect: true })
      .then(res => {
        if (res && res.config) {
          Object.assign(publicConfig, res.config);
          if ((window.location.pathname.replace(/\/+$/, '') || '/') === '/') {
            window.ViewsPublic.renderLanding(document.getElementById('app-root'));
          }
        }
      })
      .catch(() => {});

    // Si hay sesión activa en sessionStorage, refrescar estado del usuario
    if (window.API.getToken()) {
      try {
        const me = await window.API.call('auth_me', {}, { ignoreAuthRedirect: true });
        window.API.setSession(null, me.user, me.mfaState);
      } catch (e) {
        window.API.clearSession();
      }
    }
    route();
  }

  window.addEventListener('DOMContentLoaded', init);

  return { navigate, toast, showModal, publicConfig };
})();