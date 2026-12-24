window.ViewsPublic = (function () {
  function getWhatsappUrl(customMsg) {
    const cfg = window.APP.publicConfig || {};
    const num = String(cfg.whatsapp_comercial || window.APP_CONFIG.WHATSAPP_FALLBACK || '').replace(/\D/g, '');
    const text = encodeURIComponent(customMsg || cfg.whatsapp_mensaje || window.APP_CONFIG.WHATSAPP_DEFAULT_MSG);
    return num ? `https://wa.me/${num}?text=${text}` : '#solicitar';
  }

  function renderLanding(root) {
    const waUrl = getWhatsappUrl();
    const user = window.API.getUser();
    const blogUrl = window.APP_CONFIG.BLOG_GUIDE_URL || 'https://blog.appnexo.dev/2026/03/lleva-tus-sorteos-al-siguiente-nivel.html';

    root.innerHTML = `
      <section id="inicio" class="py-5">
        <div class="container py-lg-4">
          <div class="row align-items-center g-5">
            <div class="col-lg-7">
              <span class="hero-badge mb-3"><i class="bi bi-patch-check-fill"></i> VerifiBingo · Plataforma AppNexo</span>
              <h1 class="hero-title mb-3">Verifica cientos de cartones de bingo en segundos sin perder un solo premio.</h1>
              <p class="lead text-muted-app mb-4">
                Ingresa número por número y selecciona las jugadas activas. Compatible con <strong>Bingo 75 bolas</strong> (normales y figuras especiales <code>ESP-</code>), <strong>Bingo 90 bolas</strong> e importación masiva desde <strong>JSON</strong>.
              </p>
              <div class="d-flex flex-wrap gap-3 mb-4">
                <a href="${user ? (user.rol === 'platform_owner' ? '/admin' : '/app') : '/login'}" data-nav class="btn btn-emerald btn-lg fw-bold px-4 shadow-sm">
                  <i class="bi bi-box-arrow-in-right me-2"></i>${user ? 'Ir a mi Verificador' : 'Ingresar con mi licencia'}
                </a>
                <a href="#solicitar" class="btn btn-outline-secondary btn-lg fw-semibold px-4">
                  <i class="bi bi-send me-2"></i>Solicitar servicio
                </a>
                <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-outline-success btn-lg fw-semibold px-4">
                  <i class="bi bi-whatsapp me-2"></i>Consultar por WhatsApp
                </a>
              </div>
              <div class="d-flex flex-wrap gap-3 small text-muted-app fw-medium">
                <span><i class="bi bi-check-circle-fill text-emerald me-1"></i>75 y 90 Bolas</span>
                <span><i class="bi bi-check-circle-fill text-emerald me-1"></i>Lotes JSON Masivos</span>
                <span><i class="bi bi-check-circle-fill text-emerald me-1"></i>Jugadas Personalizadas</span>
                <span><i class="bi bi-check-circle-fill text-emerald me-1"></i>Acta TXT de Auditoría</span>
              </div>
            </div>

            <div class="col-lg-5">
              <div class="app-card p-4">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <div class="d-flex gap-1">
                    <span class="rounded-circle bg-danger opacity-75" style="width:10px;height:10px;"></span>
                    <span class="rounded-circle bg-warning opacity-75" style="width:10px;height:10px;"></span>
                    <span class="rounded-circle bg-success opacity-75" style="width:10px;height:10px;"></span>
                  </div>
                  <span class="small text-muted-app fw-semibold">Acceso rápido</span>
                </div>
                <div class="row g-2 mb-4">
                  <div class="col-6">
                    <div class="p-3 rounded-3 bg-subtle-app">
                      <div class="small text-muted-app">Modalidades</div>
                      <div class="fs-4 fw-bold">75 &amp; 90</div>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="p-3 rounded-3 bg-subtle-app">
                      <div class="small text-muted-app">Velocidad</div>
                      <div class="fs-4 fw-bold text-emerald">Instantánea</div>
                    </div>
                  </div>
                </div>
                <div class="p-3 rounded-3 border mb-3">
                  <div class="fw-bold small mb-1"><i class="bi bi-person-check text-emerald me-1"></i>¿Ya tienes licencia activa?</div>
                  <p class="small text-muted-app mb-3">Inicia sesión con tu correo y contraseña desde tu computadora, tablet o celular.</p>
                  <a href="/login" data-nav class="btn btn-emerald w-100 fw-bold">
                    <i class="bi bi-door-open me-1"></i>Entrar al Verificador
                  </a>
                </div>
                <div class="text-center small text-muted-app">
                  ¿Aún no tienes cuenta? <a href="#solicitar" class="text-emerald fw-semibold text-decoration-none">Solicita tu acceso abajo</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="funciones" class="py-5 border-top">
        <div class="container">
          <div class="text-center mb-5">
            <span class="hero-badge mb-2">Diseñado para jugar sin estrés</span>
            <h2 class="fw-bold">Todo lo que necesitas cuando juegas muchos cartones</h2>
            <p class="text-muted-app mx-auto" style="max-width: 620px;">
              Olvídate de tachar manualmente decenas de cartones mientras cantan rápido. El sistema marca, verifica patrones y te avisa al instante.
            </p>
          </div>
          <div class="row g-4">
            <div class="col-md-6 col-lg-3">
              <div class="app-card p-4 h-100">
                <div class="feature-icon mb-3"><i class="bi bi-grid-3x3-gap-fill"></i></div>
                <h5 class="fw-bold">75 y 90 Bolas + ESP</h5>
                <p class="small text-muted-app mb-0">Soporte completo para matriz 5×5, figuras especiales <code>#ESP-</code> y matriz oficial 3×9 de 90 bolas con validación automática.</p>
              </div>
            </div>
            <div class="col-md-6 col-lg-3">
              <div class="app-card p-4 h-100">
                <div class="feature-icon mb-3"><i class="bi bi-filetype-json"></i></div>
                <h5 class="fw-bold">Carga Masiva y Nube</h5>
                <p class="small text-muted-app mb-0">Pega tus cartones, importa archivos JSON con cientos de series y guarda tus paquetes favoritos en tu bóveda privada.</p>
              </div>
            </div>
            <div class="col-md-6 col-lg-3">
              <div class="app-card p-4 h-100">
                <div class="feature-icon mb-3"><i class="bi bi-palette-fill"></i></div>
                <h5 class="fw-bold">Editor de Jugadas</h5>
                <p class="small text-muted-app mb-0">Más de 25 letras y formas predefinidas, editor visual para dibujar cualquier jugada nueva y personalización de colores.</p>
              </div>
            </div>
            <div class="col-md-6 col-lg-3">
              <div class="app-card p-4 h-100">
                <div class="feature-icon mb-3"><i class="bi bi-file-earmark-text-fill"></i></div>
                <h5 class="fw-bold">Alertas y Acta TXT</h5>
                <p class="small text-muted-app mb-0">Notificación inmediata de múltiples ganadores, corrección de números mal ingresados y descarga del reporte de auditoría.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="guia" class="py-5 border-top">
        <div class="container">
          <div class="app-card p-4 p-md-5">
            <div class="row align-items-center g-4">
              <div class="col-lg-8">
                <span class="hero-badge mb-2"><i class="bi bi-book-half"></i> Guía de uso y Prompts IA</span>
                <h3 class="fw-bold mb-2">¿Tienes tus cartones en fotos o quieres ver cómo funciona paso a paso?</h3>
                <p class="small text-muted-app mb-0">
                  En nuestra guía oficial encontrarás el video demostrativo y los <strong>Prompts Maestros</strong> listos para copiar y extraer tus cartones de 75 o 90 bolas desde imágenes usando IA en segundos.
                </p>
              </div>
              <div class="col-lg-4 d-flex flex-column gap-2">
                <a href="${window.API.esc(blogUrl)}" target="_blank" rel="noopener" class="btn btn-emerald fw-bold py-2">
                  <i class="bi bi-journal-richtext me-2"></i>Ver Guía y Prompts IA
                </a>
                <a href="${window.API.esc(blogUrl)}#prompts-ia" target="_blank" rel="noopener" class="btn btn-outline-secondary btn-sm fw-semibold">
                  <i class="bi bi-robot me-1"></i>Ir directo a los Prompts OCR
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="planes" class="py-5 border-top">
        <div class="container">
          <div class="text-center mb-5">
            <span class="hero-badge mb-2">Licencias Flexibles</span>
            <h2 class="fw-bold">Elige la modalidad que mejor se adapte a tus sorteos</h2>
            <p class="text-muted-app">Activación rápida y soporte directo. Consulta tarifas vigentes por WhatsApp.</p>
          </div>
          <div class="row g-4 justify-content-center">
            <div class="col-md-5 col-lg-4">
              <div class="app-card p-4 h-100 d-flex flex-column">
                <div class="fw-bold text-emerald small text-uppercase mb-1">Ideal para probar</div>
                <h4 class="fw-bold mb-2">Plan Mensual</h4>
                <p class="small text-muted-app mb-3">Acceso total durante 30 días sin instalar nada en tu dispositivo.</p>
                <ul class="list-unstyled small mb-4 flex-grow-1">
                  <li class="mb-2"><i class="bi bi-check2 text-emerald me-2"></i>Verificador 75 y 90 bolas ilimitado</li>
                  <li class="mb-2"><i class="bi bi-check2 text-emerald me-2"></i>Importación de archivos JSON</li>
                  <li class="mb-2"><i class="bi bi-check2 text-emerald me-2"></i>Guardado de paquetes en la nube</li>
                  <li class="mb-2"><i class="bi bi-check2 text-emerald me-2"></i>Soporte por WhatsApp</li>
                </ul>
                <a href="${getWhatsappUrl('Hola, quiero consultar el precio del Plan Mensual de VerifiBingo.')}" target="_blank" rel="noopener" class="btn btn-outline-success w-100 fw-bold">
                  <i class="bi bi-whatsapp me-2"></i>Consultar por WhatsApp
                </a>
              </div>
            </div>
            <div class="col-md-5 col-lg-4">
              <div class="app-card p-4 h-100 d-flex flex-column border-2" style="border-color: var(--brand-emerald) !important;">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <span class="fw-bold text-emerald small text-uppercase">Recomendado</span>
                  <span class="badge bg-success">Ahorro Anual</span>
                </div>
                <h4 class="fw-bold mb-2">Plan Anual</h4>
                <p class="small text-muted-app mb-3">12 meses continuos para jugadores frecuentes y organizadores.</p>
                <ul class="list-unstyled small mb-4 flex-grow-1">
                  <li class="mb-2"><i class="bi bi-check2 text-emerald me-2"></i>Todo lo del Plan Mensual</li>
                  <li class="mb-2"><i class="bi bi-check2 text-emerald me-2"></i>Precio preferencial por 12 meses</li>
                  <li class="mb-2"><i class="bi bi-check2 text-emerald me-2"></i>Actualizaciones incluidas sin costo extra</li>
                  <li class="mb-2"><i class="bi bi-check2 text-emerald me-2"></i>Atención prioritaria</li>
                </ul>
                <a href="${getWhatsappUrl('Hola, quiero consultar el precio del Plan Anual de VerifiBingo.')}" target="_blank" rel="noopener" class="btn btn-emerald w-100 fw-bold">
                  <i class="bi bi-whatsapp me-2"></i>Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="solicitar" class="py-5 border-top">
        <div class="container" style="max-width: 740px;">
          <div class="app-card p-4 p-md-5">
            <div class="text-center mb-4">
              <span class="hero-badge mb-2"><i class="bi bi-envelope-paper-fill"></i> Solicitud de Licencia</span>
              <h3 class="fw-bold mb-1">Solicita tu acceso a VerifiBingo</h3>
              <p class="small text-muted-app">Déjanos tus datos para cotizar y activar tu usuario. También puedes escribirnos directamente por WhatsApp.</p>
            </div>
            <form id="solicitudForm">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label small fw-semibold">Nombre completo *</label>
                  <input type="text" id="solNombre" class="form-control" placeholder="Ej: María López" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-semibold">Correo electrónico *</label>
                  <input type="email" id="solCorreo" class="form-control" placeholder="correo@ejemplo.com" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-semibold">WhatsApp (con código de país) *</label>
                  <input type="tel" id="solWhatsapp" class="form-control" placeholder="Ej: +593 99 123 4567" required>
                </div>
                <div class="col-md-3">
                  <label class="form-label small fw-semibold">País</label>
                  <select id="solPais" class="form-select">
                    <option value="EC" selected>Ecuador</option>
                    <option value="CO">Colombia</option>
                    <option value="PE">Perú</option>
                    <option value="MX">México</option>
                    <option value="CL">Chile</option>
                    <option value="US">Estados Unidos</option>
                    <option value="OTRO">Otro</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <label class="form-label small fw-semibold">Plan de interés</label>
                  <select id="solPlan" class="form-select">
                    <option value="Mensual">Mensual</option>
                    <option value="Trimestral">Trimestral</option>
                    <option value="Anual">Anual</option>
                  </select>
                </div>
                <div class="col-12">
                  <label class="form-label small fw-semibold">Comentarios (opcional)</label>
                  <textarea id="solComentarios" class="form-control" rows="2" placeholder="Ej: Juego bingos de 75 y 90 bolas los fines de semana..."></textarea>
                </div>
                <div class="col-12 d-flex flex-wrap gap-2 pt-2">
                  <button type="submit" id="solSubmitBtn" class="btn btn-emerald fw-bold px-4">
                    <i class="bi bi-send-fill me-2"></i>Enviar Solicitud
                  </button>
                  <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-outline-success fw-semibold px-4">
                    <i class="bi bi-whatsapp me-2"></i>Escribir por WhatsApp
                  </a>
                </div>
              </div>
              <div id="solFeedback" class="mt-3"></div>
            </form>
          </div>
        </div>
      </section>

      <footer class="py-4 border-top text-center small text-muted-app">
        <div class="container">
          &copy; ${new Date().getFullYear()} <strong>VerifiBingo</strong> · Desarrollado por <strong>AppNexo</strong>
        </div>
      </footer>
    `;

    document.getElementById('solicitudForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('solSubmitBtn');
      const fb = document.getElementById('solFeedback');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';
      fb.innerHTML = '';

      try {
        const res = await window.API.call('public_solicitud', {
          nombre: document.getElementById('solNombre').value.trim(),
          correo: document.getElementById('solCorreo').value.trim(),
          whatsapp: document.getElementById('solWhatsapp').value.trim(),
          pais: document.getElementById('solPais').value,
          plan_deseado: document.getElementById('solPlan').value,
          comentarios: document.getElementById('solComentarios').value.trim()
        });
        e.target.reset();
        const waBtn = res.whatsapp_url
          ? `<a href="${window.API.esc(res.whatsapp_url)}" target="_blank" rel="noopener" class="btn btn-success btn-sm mt-2 fw-bold"><i class="bi bi-whatsapp me-1"></i>Agilizar activación por WhatsApp</a>`
          : '';
        fb.innerHTML = `
          <div class="alert alert-success small mb-0">
            <strong>¡Solicitud registrada (${window.API.esc(res.solicitud_id)})!</strong> Nos pondremos en contacto contigo muy pronto.<br>${waBtn}
          </div>`;
      } catch (err) {
        fb.innerHTML = `<div class="alert alert-danger small mb-0">${window.API.esc(err.message)}</div>`;
      } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Enviar Solicitud';
      }
    });
  }

  function renderLogin(root) {
    const waUrl = getWhatsappUrl('Hola, necesito ayuda para ingresar o renovar mi licencia en VerifiBingo.');
    root.innerHTML = `
      <div class="container py-5" style="max-width: 440px;">
        <div class="app-card p-4 p-md-5">
          <div class="text-center mb-4">
            <div class="feature-icon mx-auto mb-3"><i class="bi bi-grid-3x3-gap-fill"></i></div>
            <h3 class="fw-bold mb-1">Iniciar Sesión</h3>
            <p class="small text-muted-app">Accede con tu licencia activa de VerifiBingo</p>
          </div>
          <form id="loginForm">
            <div class="mb-3">
              <label class="form-label small fw-semibold">Correo electrónico</label>
              <input type="email" id="loginCorreo" class="form-control" placeholder="tu@correo.com" autocomplete="username" required>
            </div>
            <div class="mb-3">
              <label class="form-label small fw-semibold">Contraseña</label>
              <div class="input-group">
                <input type="password" id="loginPassword" class="form-control" autocomplete="current-password" required>
                <button type="button" class="btn btn-outline-secondary" id="togglePassBtn"><i class="bi bi-eye"></i></button>
              </div>
            </div>
            <div id="loginError" class="alert alert-danger small d-none"></div>
            <button type="submit" id="loginBtn" class="btn btn-emerald w-100 fw-bold py-2 mb-3">
              <i class="bi bi-box-arrow-in-right me-1"></i>Ingresar
            </button>
          </form>
          <div class="text-center small text-muted-app border-top pt-3">
            ¿No tienes licencia o necesitas renovar?<br>
            <a href="/#solicitar" data-nav class="text-emerald fw-semibold text-decoration-none me-2">Solicitar aquí</a> ·
            <a href="${waUrl}" target="_blank" rel="noopener" class="text-success fw-semibold text-decoration-none ms-2"><i class="bi bi-whatsapp me-1"></i>WhatsApp</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById('togglePassBtn').addEventListener('click', () => {
      const inp = document.getElementById('loginPassword');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('loginBtn');
      const errBox = document.getElementById('loginError');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Validando...';
      errBox.classList.add('d-none');

      try {
        const res = await window.API.call('auth_login', {
          correo: document.getElementById('loginCorreo').value.trim(),
          password: document.getElementById('loginPassword').value,
          deviceId: window.API.getOrCreateDeviceId(),
          deviceInfo: window.API.getDeviceMetadata()
        }, { ignoreAuthRedirect: true });

        window.API.setSession(res.token, res.user, res.mfaState);

        if (res.mfaState === 'SETUP_REQUIRED') {
          window.APP.navigate('/mfa/configurar');
        } else if (res.mfaState === 'VERIFY_REQUIRED') {
          window.APP.navigate('/mfa/verificar');
        } else if (res.user.rol === 'platform_owner') {
          window.APP.navigate('/admin');
        } else {
          window.APP.navigate('/app');
        }
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove('d-none');
      } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="bi bi-box-arrow-in-right me-1"></i>Ingresar';
      }
    });
  }

  return { renderLanding, renderLogin, getWhatsappUrl };
})();