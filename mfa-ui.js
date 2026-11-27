window.MFAUI = (function () {
  function promptStepUp() {
    return new Promise((resolve) => {
      const modalEl = document.getElementById('stepUpModal');
      const form = document.getElementById('stepUpForm');
      const input = document.getElementById('stepUpCodeInput');
      const errBox = document.getElementById('stepUpError');
      const submitBtn = document.getElementById('stepUpSubmitBtn');
      const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);

      let settled = false;
      input.value = '';
      errBox.classList.add('d-none');
      errBox.textContent = '';

      const onHidden = () => {
        form.removeEventListener('submit', onSubmit);
        modalEl.removeEventListener('hidden.bs.modal', onHidden);
        if (!settled) {
          settled = true;
          resolve(false);
        }
      };

      const onSubmit = async (e) => {
        e.preventDefault();
        const code = input.value.trim();
        if (!code) return;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Verificando...';
        errBox.classList.add('d-none');
        try {
          await window.API.call('mfa_verify_stepup', { code: code }, { _retriedStepUp: true });
          settled = true;
          bsModal.hide();
          resolve(true);
        } catch (err) {
          errBox.textContent = err.message || 'Código inválido.';
          errBox.classList.remove('d-none');
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Confirmar';
        }
      };

      form.addEventListener('submit', onSubmit);
      modalEl.addEventListener('hidden.bs.modal', onHidden);
      bsModal.show();
      setTimeout(() => input.focus(), 250);
    });
  }

  async function renderSetup(root) {
    root.innerHTML = `
      <div class="container py-5" style="max-width: 560px;">
        <div class="app-card p-4 p-md-5">
          <div class="text-center mb-4">
            <span class="hero-badge mb-2"><i class="bi bi-shield-check"></i> Seguridad 2FA</span>
            <h3 class="fw-bold mb-1">Configura tu Autenticador MFA</h3>
            <p class="small text-muted-app">Escanea el código QR con Google Authenticator, Microsoft Authenticator o Authy.</p>
          </div>
          <div id="mfa-setup-stage" class="text-center py-4">
            <div class="spinner-border text-emerald"></div>
            <p class="small text-muted-app mt-2">Generando clave secreta...</p>
          </div>
        </div>
      </div>
    `;

    try {
      const res = await window.API.call('mfa_begin_setup');
      const stage = document.getElementById('mfa-setup-stage');
      stage.innerHTML = `
        <div class="bg-white p-3 d-inline-block rounded-4 border mb-3">
          <canvas id="mfa-qr-canvas"></canvas>
        </div>
        <div class="mb-3">
          <div class="small text-muted-app mb-1">Clave manual (si no puedes escanear):</div>
          <code class="d-inline-block px-3 py-2 rounded bg-subtle-app fw-bold user-select-all">${window.API.esc(res.secret)}</code>
        </div>
        <form id="mfaConfirmForm" class="text-start mt-4">
          <label class="form-label small fw-semibold">Código de 6 dígitos generado por tu app</label>
          <input type="text" id="mfaSetupCode" class="form-control form-control-lg text-center fw-bold tracking-widest mb-3" placeholder="123456" maxlength="6" autocomplete="one-time-code" required>
          <button type="submit" id="mfaConfirmBtn" class="btn btn-emerald w-100 fw-bold py-2">Activar MFA y Continuar</button>
        </form>
      `;

      new QRious({
        element: document.getElementById('mfa-qr-canvas'),
        value: res.otpauthUrl,
        size: 210,
        level: 'M'
      });

      document.getElementById('mfaConfirmForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('mfaConfirmBtn');
        const code = document.getElementById('mfaSetupCode').value.trim();
        btn.disabled = true;
        btn.textContent = 'Validando...';
        try {
          const confirmed = await window.API.call('mfa_confirm_setup', { code: code });
          window.API.setSession(null, confirmed.user, 'OK');
          showRecoveryCodesStage(stage, confirmed.recoveryCodes, confirmed.user);
        } catch (err) {
          window.APP.toast(err.message, 'danger');
          btn.disabled = false;
          btn.textContent = 'Activar MFA y Continuar';
        }
      });
    } catch (err) {
      document.getElementById('mfa-setup-stage').innerHTML = `<div class="alert alert-danger">${window.API.esc(err.message)}</div>`;
    }
  }

  function showRecoveryCodesStage(container, codes, user) {
    const listHtml = (codes || []).map(c => `<div class="col-6"><code class="d-block p-2 rounded bg-subtle-app text-center fw-bold">${window.API.esc(c)}</code></div>`).join('');
    container.innerHTML = `
      <div class="alert alert-warning text-start small">
        <strong><i class="bi bi-exclamation-triangle-fill me-1"></i>Guarda estos 10 códigos de recuperación ahora.</strong>
        Cada código funciona una sola vez si pierdes tu teléfono. No volverán a mostrarse.
      </div>
      <div class="row g-2 mb-4">${listHtml}</div>
      <div class="d-flex gap-2">
        <button type="button" id="copyCodesBtn" class="btn btn-outline-secondary w-50"><i class="bi bi-clipboard me-1"></i>Copiar</button>
        <button type="button" id="finishMfaBtn" class="btn btn-emerald w-50 fw-bold">Entrar al sistema</button>
      </div>
    `;
    document.getElementById('copyCodesBtn').addEventListener('click', () => {
      navigator.clipboard.writeText((codes || []).join('\n'));
      window.APP.toast('Códigos copiados al portapapeles.', 'success');
    });
    document.getElementById('finishMfaBtn').addEventListener('click', () => {
      window.APP.navigate(user && user.rol === 'platform_owner' ? '/admin' : '/app');
    });
  }

  function renderVerify(root) {
    root.innerHTML = `
      <div class="container py-5" style="max-width: 440px;">
        <div class="app-card p-4 p-md-5">
          <div class="text-center mb-4">
            <div class="feature-icon mx-auto mb-3"><i class="bi bi-shield-lock"></i></div>
            <h4 class="fw-bold mb-1">Verificación en 2 pasos</h4>
            <p class="small text-muted-app">Ingresa el código de 6 dígitos de tu autenticador o un código de recuperación.</p>
          </div>
          <form id="mfaVerifyForm">
            <input type="text" id="mfaVerifyCode" class="form-control form-control-lg text-center fw-bold tracking-widest mb-3" placeholder="000000" maxlength="10" autocomplete="one-time-code" required>
            <button type="submit" id="mfaVerifyBtn" class="btn btn-emerald w-100 fw-bold py-2 mb-3">Verificar e Ingresar</button>
            <button type="button" id="mfaBackLoginBtn" class="btn btn-link w-100 text-decoration-none small text-muted-app">Volver al inicio de sesión</button>
          </form>
        </div>
      </div>
    `;

    const input = document.getElementById('mfaVerifyCode');
    setTimeout(() => input.focus(), 100);

    document.getElementById('mfaBackLoginBtn').addEventListener('click', async () => {
      try { await window.API.call('auth_logout', {}, { ignoreAuthRedirect: true }); } catch (e) {}
      window.API.clearSession();
      window.APP.navigate('/login');
    });

    document.getElementById('mfaVerifyForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('mfaVerifyBtn');
      btn.disabled = true;
      btn.textContent = 'Verificando...';
      try {
        const res = await window.API.call('mfa_verify_login', { code: input.value.trim() });
        window.API.setSession(null, res.user, 'OK');
        window.APP.toast('Autenticación completada.', 'success');
        window.APP.navigate(res.user.rol === 'platform_owner' ? '/admin' : '/app');
      } catch (err) {
        window.APP.toast(err.message, 'danger');
        btn.disabled = false;
        btn.textContent = 'Verificar e Ingresar';
      }
    });
  }

  function renderSecurity(root) {
    const user = window.API.getUser();
    if (!user) return window.APP.navigate('/login');

    root.innerHTML = `
      <div class="container py-4" style="max-width: 820px;">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 class="fw-bold mb-0"><i class="bi bi-shield-check text-emerald me-2"></i>Seguridad de la Cuenta</h3>
            <p class="small text-muted-app mb-0">${window.API.esc(user.nombre)} · ${window.API.esc(user.correo)}</p>
          </div>
          <button class="btn btn-outline-secondary btn-sm" onclick="window.APP.navigate('${user.rol === 'platform_owner' ? '/admin' : '/app'}')">
            <i class="bi bi-arrow-left me-1"></i>Volver
          </button>
        </div>

        ${user.must_change_password ? `
          <div class="alert alert-warning small">
            <i class="bi bi-key-fill me-1"></i>Estás usando una contraseña temporal. Por seguridad, cámbiala a continuación.
          </div>
        ` : ''}

        <div class="row g-4">
          <div class="col-md-6">
            <div class="app-card p-4 h-100">
              <h5 class="fw-bold mb-3">Cambiar Contraseña</h5>
              <form id="changePassForm">
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Contraseña actual</label>
                  <input type="password" id="secCurrPass" class="form-control" required>
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Nueva contraseña (mín. 8 caracteres)</label>
                  <input type="password" id="secNewPass" class="form-control" minlength="8" required>
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Confirmar nueva contraseña</label>
                  <input type="password" id="secConfirmPass" class="form-control" minlength="8" required>
                </div>
                <button type="submit" id="secSavePassBtn" class="btn btn-emerald w-100 fw-semibold">Actualizar Contraseña</button>
              </form>
            </div>
          </div>

          <div class="col-md-6">
            <div class="app-card p-4 mb-4">
              <h5 class="fw-bold mb-2">Autenticación en 2 Pasos (MFA)</h5>
              <p class="small text-muted-app mb-3">
                Estado actual: ${user.mfa_enabled
                  ? '<span class="badge bg-success">Activado</span>'
                  : '<span class="badge bg-secondary">Desactivado</span>'}
              </p>
              ${user.mfa_enabled ? `
                <button id="btnRegenCodes" class="btn btn-outline-primary btn-sm w-100 mb-2">
                  <i class="bi bi-arrow-repeat me-1"></i>Regenerar 10 códigos de recuperación
                </button>
              ` : `
                <button class="btn btn-emerald btn-sm w-100" onclick="window.APP.navigate('/mfa/configurar')">
                  <i class="bi bi-qr-code-scan me-1"></i>Activar MFA ahora
                </button>
              `}
            </div>

            <div class="app-card p-4">
              <h5 class="fw-bold mb-2">Sesiones Activas</h5>
              <p class="small text-muted-app mb-3">Si iniciaste sesión en otro equipo y deseas cerrarla remotamente, revoca todas las demás sesiones.</p>
              <button id="btnRevokeAll" class="btn btn-outline-danger btn-sm w-100">
                <i class="bi bi-box-arrow-right me-1"></i>Cerrar todas las demás sesiones
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('changePassForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const curr = document.getElementById('secCurrPass').value;
      const np = document.getElementById('secNewPass').value;
      const cp = document.getElementById('secConfirmPass').value;
      if (np !== cp) return window.APP.toast('Las contraseñas nuevas no coinciden.', 'danger');
      const btn = document.getElementById('secSavePassBtn');
      btn.disabled = true;
      try {
        await window.API.call('auth_change_password', { currentPassword: curr, newPassword: np });
        user.must_change_password = false;
        window.API.setSession(null, user, null);
        window.APP.toast('Contraseña actualizada correctamente.', 'success');
        e.target.reset();
      } catch (err) {
        window.APP.toast(err.message, 'danger');
      } finally {
        btn.disabled = false;
      }
    });

    const btnRegen = document.getElementById('btnRegenCodes');
    if (btnRegen) {
      btnRegen.addEventListener('click', async () => {
        btnRegen.disabled = true;
        try {
          const res = await window.API.call('mfa_regenerate_codes');
          const html = '<p class="small text-muted-app">Guarda estos 10 códigos nuevos (los anteriores quedan invalidados):</p>' +
            '<div class="row g-2">' + res.recoveryCodes.map(c => `<div class="col-6"><code class="d-block p-2 rounded bg-subtle-app text-center fw-bold">${window.API.esc(c)}</code></div>`).join('') + '</div>';
          window.APP.showModal('Nuevos Códigos de Recuperación', html, [
            { label: 'Copiar todos', cls: 'btn-outline-secondary', onClick: () => { navigator.clipboard.writeText(res.recoveryCodes.join('\n')); window.APP.toast('Copiados.', 'success'); } },
            { label: 'Entendido', cls: 'btn-emerald', dismiss: true }
          ]);
        } catch (err) {
          window.APP.toast(err.message, 'danger');
        } finally {
          btnRegen.disabled = false;
        }
      });
    }

    document.getElementById('btnRevokeAll').addEventListener('click', async () => {
      try {
        await window.API.call('auth_revoke_sessions');
        window.APP.toast('Todas las demás sesiones fueron cerradas.', 'success');
      } catch (err) {
        window.APP.toast(err.message, 'danger');
      }
    });
  }

  return { promptStepUp, renderSetup, renderVerify, renderSecurity };
})();