window.ViewsAdmin = (function () {
  let state = null;
  let activeTab = 'licencias';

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

  async function render(root) {
    const user = window.API.getUser();
    if (!user || user.rol !== 'platform_owner') {
      return window.APP.navigate('/app');
    }

    root.innerHTML = `
      <div class="container py-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h3 class="fw-bold mb-0"><i class="bi bi-speedometer2 text-emerald me-2"></i>Consola Master · VerifiBingo</h3>
            <p class="small text-muted-app mb-0">Gestiona licencias, solicitudes comerciales, telemetría y correo BYOK.</p>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-primary btn-sm fw-semibold" onclick="window.APP.navigate('/app')">
              <i class="bi bi-grid-3x3-gap me-1"></i>Abrir Verificador
            </button>
            <button id="admRefreshBtn" class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-arrow-clockwise me-1"></i>Actualizar
            </button>
          </div>
        </div>
        <div id="adm-content" class="text-center py-5">
          <div class="spinner-border text-emerald"></div>
          <p class="small text-muted-app mt-2">Cargando datos maestros...</p>
        </div>
      </div>
    `;

    document.getElementById('admRefreshBtn').addEventListener('click', loadDashboard);
    await loadDashboard();
  }

  async function loadDashboard() {
    const box = document.getElementById('adm-content');
    try {
      state = await window.API.call('admin_dashboard');
      drawDashboard(box);
    } catch (err) {
      if (box) box.innerHTML = `<div class="alert alert-danger">${window.API.esc(err.message)}</div>`;
    }
  }

  function drawDashboard(box) {
    const k = state.kpis || {};
    box.innerHTML = `
      <div class="row g-3 mb-4 text-start">
        <div class="col-6 col-lg-3">
          <div class="app-card p-3">
            <div class="small text-muted-app">Licencias Activas</div>
            <div class="fs-2 fw-bold text-emerald">${k.activos || 0}</div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="app-card p-3">
            <div class="small text-muted-app">Por Vencer (≤5d)</div>
            <div class="fs-2 fw-bold text-warning">${k.porVencer || 0}</div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="app-card p-3">
            <div class="small text-muted-app">Vencidas</div>
            <div class="fs-2 fw-bold text-danger">${k.vencidos || 0}</div>
          </div>
        </div>
        <div class="col-6 col-lg-3">
          <div class="app-card p-3">
            <div class="small text-muted-app">Solicitudes Pendientes</div>
            <div class="fs-2 fw-bold text-primary">${k.solicitudesPendientes || 0}</div>
          </div>
        </div>
      </div>

      <ul class="nav nav-pills mb-4 gap-2" id="admTabs">
        <li class="nav-item"><button class="nav-link ${activeTab === 'licencias' ? 'active' : ''}" data-tab="licencias">Licencias (${(state.users || []).length})</button></li>
        <li class="nav-item"><button class="nav-link ${activeTab === 'solicitudes' ? 'active' : ''}" data-tab="solicitudes">Solicitudes ${k.solicitudesPendientes ? `<span class="badge bg-danger ms-1">${k.solicitudesPendientes}</span>` : ''}</button></li>
        <li class="nav-item"><button class="nav-link ${activeTab === 'uso' ? 'active' : ''}" data-tab="uso">Telemetría / Uso</button></li>
        <li class="nav-item"><button class="nav-link ${activeTab === 'config' ? 'active' : ''}" data-tab="config">WhatsApp &amp; Correo BYOK</button></li>
      </ul>

      <div id="admTabPanel" class="text-start"></div>
    `;

    box.querySelectorAll('#admTabs button').forEach(b => {
      b.addEventListener('click', () => {
        activeTab = b.dataset.tab;
        drawDashboard(box);
      });
    });

    const panel = document.getElementById('admTabPanel');
    if (activeTab === 'licencias') renderLicenciasTab(panel);
    else if (activeTab === 'solicitudes') renderSolicitudesTab(panel);
    else if (activeTab === 'uso') renderUsoTab(panel);
    else renderConfigTab(panel);
  }

  function renderLicenciasTab(panel) {
    panel.innerHTML = `
      <div class="app-card p-4 mb-4">
        <h6 class="fw-bold text-uppercase small text-emerald mb-3">➕ Crear o Actualizar Cliente</h6>
        <form id="admSaveUserForm" class="row g-2 align-items-end">
          <div class="col-md-3">
            <label class="form-label small fw-semibold mb-1">Correo</label>
            <input type="email" id="admCorreo" class="form-control form-control-sm" placeholder="cliente@gmail.com" required>
          </div>
          <div class="col-md-3">
            <label class="form-label small fw-semibold mb-1">Nombre</label>
            <input type="text" id="admNombre" class="form-control form-control-sm" placeholder="Nombre del cliente" required>
          </div>
          <div class="col-md-2">
            <label class="form-label small fw-semibold mb-1">WhatsApp</label>
            <input type="text" id="admWa" class="form-control form-control-sm" placeholder="593...">
          </div>
          <div class="col-md-2">
            <label class="form-label small fw-semibold mb-1">Plan</label>
            <select id="admMeses" class="form-select form-select-sm">
              <option value="1">Mensual (1 mes)</option>
              <option value="3">Trimestral (3 meses)</option>
              <option value="6">Semestral (6 meses)</option>
              <option value="12">Anual (12 meses)</option>
            </select>
          </div>
          <div class="col-md-1">
            <label class="form-label small fw-semibold mb-1">Equipos</label>
            <input type="number" id="admMaxDev" class="form-control form-control-sm" value="2" min="0" max="10">
          </div>
          <div class="col-md-1 d-grid">
            <button type="submit" id="admSaveUserBtn" class="btn btn-emerald btn-sm fw-bold">Guardar</button>
          </div>
        </form>
      </div>

      <div class="app-card p-3">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <input type="text" id="admSearchUsers" class="form-control form-control-sm" style="max-width: 280px;" placeholder="Buscar por nombre o correo...">
          <button type="button" id="admExportCsv" class="btn btn-outline-secondary btn-sm"><i class="bi bi-download me-1"></i>Exportar CSV</button>
        </div>
        <div class="table-responsive">
          <table class="table table-hover align-middle small mb-0">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Plan</th>
                <th>Vencimiento</th>
                <th>Equipos</th>
                <th>Estado</th>
                <th class="text-end">Acciones Rápidas</th>
              </tr>
            </thead>
            <tbody id="admUsersTbody"></tbody>
          </table>
        </div>
      </div>
    `;

    const executeQuickAction = async (btn, mail, act) => {
      btn.disabled = true;
      try {
        const res = await window.API.call('admin_quick_action', { correo: mail, accion: act });
        state = res.dashboard;
        if (res.tempPassword) {
          showTempPassModal(mail, res.tempPassword, '');
        } else {
          window.APP.toast('Licencia actualizada.', 'success');
        }
        drawDashboard(document.getElementById('adm-content'));
      } catch (err) {
        window.APP.toast(err.message, 'danger');
        btn.disabled = false;
      }
    };

    const drawRows = (filter = '') => {
      const q = filter.toLowerCase();
      const list = (state.users || []).filter(u => !q || u.nombre.toLowerCase().includes(q) || u.correo.toLowerCase().includes(q));
      const tbody = document.getElementById('admUsersTbody');
      tbody.innerHTML = list.map(u => {
        const isOwner = u.rol === 'platform_owner';
        const isExp = !isOwner && (u.estado === 'vencido' || u.dias_restantes < 0);
        const badge = isOwner
          ? '<span class="badge bg-dark">👑 Owner</span>'
          : (isExp
            ? '<span class="badge bg-danger">Vencido</span>'
            : `<span class="badge bg-success">Activo (${u.dias_restantes}d)</span>`);

        return `
          <tr>
            <td>
              <div class="fw-bold">${window.API.esc(u.nombre)}</div>
              <div class="text-muted-app" style="font-size:0.78rem;">${window.API.esc(u.correo)}</div>
            </td>
            <td><span class="badge bg-subtle-app text-body border">${window.API.esc(u.tipo_plan || '-')}</span></td>
            <td>${window.API.esc(u.fecha_vencimiento || '-')}</td>
            <td>${u.max_dispositivos || '∞'}</td>
            <td>${badge}</td>
            <td class="text-end text-nowrap">
              ${!isOwner ? `
                <button class="btn btn-success btn-sm py-0 px-2 adm-qa" data-mail="${window.API.esc(u.correo)}" data-name="${window.API.esc(u.nombre)}" data-act="renovar_mes" title="Sumar 1 mes">+1M</button>
                <button class="btn btn-primary btn-sm py-0 px-2 adm-qa" data-mail="${window.API.esc(u.correo)}" data-name="${window.API.esc(u.nombre)}" data-act="renovar_anio" title="Sumar 1 año">+1A</button>
                <button class="btn btn-outline-secondary btn-sm py-0 px-2 adm-qa" data-mail="${window.API.esc(u.correo)}" data-name="${window.API.esc(u.nombre)}" data-act="reset_password" title="Generar nueva clave temporal">🔑</button>
                <button class="btn btn-outline-danger btn-sm py-0 px-2 adm-qa" data-mail="${window.API.esc(u.correo)}" data-name="${window.API.esc(u.nombre)}" data-act="vencer" title="Suspender licencia">Cortar</button>
              ` : '<span class="text-muted-app fst-italic">Cuenta Maestra</span>'}
            </td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('.adm-qa').forEach(btn => {
        btn.addEventListener('click', () => {
          const mail = btn.dataset.mail;
          const name = btn.dataset.name || mail;
          const act = btn.dataset.act;

          if (act === 'vencer') {
            showConfirmModal(
              'Suspender licencia',
              `¿Seguro que deseas cortar el acceso de <strong>${window.API.esc(name)}</strong> (<code>${window.API.esc(mail)}</code>)?<br><span class="text-muted-app">Sus sesiones activas se cerrarán de inmediato.</span>`,
              'Sí, cortar acceso',
              'btn-danger fw-bold',
              () => executeQuickAction(btn, mail, act)
            );
            return;
          }

          if (act === 'reset_password') {
            showConfirmModal(
              'Generar nueva clave temporal',
              `¿Restablecer la contraseña de <strong>${window.API.esc(name)}</strong> (<code>${window.API.esc(mail)}</code>)?<br><span class="text-muted-app">Su clave anterior dejará de funcionar y se cerrarán sus sesiones activas.</span>`,
              'Generar nueva clave',
              'btn-warning fw-bold',
              () => executeQuickAction(btn, mail, act)
            );
            return;
          }

          executeQuickAction(btn, mail, act);
        });
      });
    };

    drawRows();
    document.getElementById('admSearchUsers').addEventListener('input', (e) => drawRows(e.target.value));
    document.getElementById('admExportCsv').addEventListener('click', exportUsersCsv);

    document.getElementById('admSaveUserForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('admSaveUserBtn');
      const mail = document.getElementById('admCorreo').value.trim();
      btn.disabled = true;
      try {
        const res = await window.API.call('admin_save_user', {
          correo: mail,
          nombre: document.getElementById('admNombre').value.trim(),
          whatsapp: document.getElementById('admWa').value.trim(),
          tiempoMeses: document.getElementById('admMeses').value,
          maxDispositivos: document.getElementById('admMaxDev').value
        });
        state = res.dashboard;
        if (res.tempPassword) {
          showTempPassModal(mail, res.tempPassword, '');
        } else {
          window.APP.toast('Cliente actualizado correctamente.', 'success');
        }
        drawDashboard(document.getElementById('adm-content'));
      } catch (err) {
        window.APP.toast(err.message, 'danger');
        btn.disabled = false;
      }
    });
  }

  function showTempPassModal(correo, pass, waUrl) {
    const html = `
      <p class="small text-muted-app mb-2">Entrega estas credenciales al cliente para su primer ingreso en <strong>https://verifibingo.appnexo.dev/login</strong>:</p>
      <div class="p-3 rounded bg-subtle-app border mb-3">
        <div class="small"><strong>Correo:</strong> ${window.API.esc(correo)}</div>
        <div class="small mt-1"><strong>Clave temporal:</strong> <code class="fs-6 fw-bold user-select-all">${window.API.esc(pass)}</code></div>
      </div>
      ${waUrl ? `<a href="${window.API.esc(waUrl)}" target="_blank" rel="noopener" class="btn btn-success w-100 fw-bold"><i class="bi bi-whatsapp me-1"></i>Enviar accesos por WhatsApp</a>` : ''}
    `;
    window.APP.showModal('Credenciales Generadas', html, [
      { label: 'Copiar clave', cls: 'btn-outline-secondary', onClick: () => { navigator.clipboard.writeText(pass); window.APP.toast('Clave copiada.', 'success'); } },
      { label: 'Cerrar', cls: 'btn-emerald', dismiss: true }
    ]);
  }

  function renderSolicitudesTab(panel) {
    const list = state.solicitudes || [];
    if (!list.length) {
      panel.innerHTML = '<div class="app-card p-4 text-center text-muted-app">No hay solicitudes registradas aún.</div>';
      return;
    }
    panel.innerHTML = `
      <div class="app-card p-3">
        <div class="table-responsive">
          <table class="table table-hover align-middle small mb-0">
            <thead>
              <tr>
                <th>Fecha / ID</th>
                <th>Solicitante</th>
                <th>WhatsApp / País</th>
                <th>Plan</th>
                <th>Estado</th>
                <th class="text-end">Acción</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(s => `
                <tr>
                  <td><div class="fw-bold">${window.API.esc(s.solicitud_id)}</div><div class="text-muted-app" style="font-size:0.75rem;">${window.API.esc(String(s.fecha || '').slice(0, 10))}</div></td>
                  <td><div class="fw-bold">${window.API.esc(s.nombre)}</div><div class="text-muted-app">${window.API.esc(s.correo)}</div>${s.comentarios ? `<div class="fst-italic text-muted-app" style="font-size:0.75rem;">"${window.API.esc(s.comentarios)}"</div>` : ''}</td>
                  <td>${window.API.esc(s.whatsapp)} <span class="badge bg-subtle-app text-body border">${window.API.esc(s.pais)}</span></td>
                  <td>${window.API.esc(s.plan_deseado)}</td>
                  <td><span class="badge ${s.estado === 'Pendiente' ? 'bg-warning text-dark' : (s.estado === 'Aprobada' ? 'bg-success' : 'bg-secondary')}">${window.API.esc(s.estado)}</span></td>
                  <td class="text-end text-nowrap">
                    ${s.estado === 'Pendiente' ? `
                      <button class="btn btn-emerald btn-sm py-0 px-2 adm-sol-act" data-id="${window.API.esc(s.solicitud_id)}" data-name="${window.API.esc(s.nombre)}" data-mail="${window.API.esc(s.correo)}" data-plan="${window.API.esc(s.plan_deseado)}" data-dec="aprobar">Aprobar</button>
                      <button class="btn btn-outline-danger btn-sm py-0 px-2 adm-sol-act" data-id="${window.API.esc(s.solicitud_id)}" data-name="${window.API.esc(s.nombre)}" data-mail="${window.API.esc(s.correo)}" data-plan="${window.API.esc(s.plan_deseado)}" data-dec="rechazar">Rechazar</button>
                    ` : '-'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    panel.querySelectorAll('.adm-sol-act').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const dec = btn.dataset.dec;
        const name = btn.dataset.name || id;
        const mail = btn.dataset.mail || '';
        const plan = btn.dataset.plan || 'Mensual';
        const defaultMonths = plan === 'Anual' ? 12 : (plan === 'Trimestral' ? 3 : 1);

        if (dec === 'rechazar') {
          showConfirmModal(
            `Rechazar solicitud ${id}`,
            `¿Deseas marcar como rechazada la solicitud de <strong>${window.API.esc(name)}</strong>${mail ? ` (<code>${window.API.esc(mail)}</code>)` : ''}?`,
            'Sí, rechazar',
            'btn-danger fw-bold',
            async () => {
              try {
                const res = await window.API.call('admin_process_solicitud', { solicitud_id: id, decision: 'rechazar' });
                state = res.dashboard;
                window.APP.toast(`Solicitud ${id} rechazada.`, 'info');
                drawDashboard(document.getElementById('adm-content'));
              } catch (err) {
                window.APP.toast(err.message, 'danger');
              }
            }
          );
          return;
        }

        const body = `
          <div class="mb-3">
            <label class="form-label small fw-semibold">Duración a activar</label>
            <select id="apMeses" class="form-select form-select-sm">
              <option value="1" ${defaultMonths === 1 ? 'selected' : ''}>Mensual (1 mes)</option>
              <option value="3" ${defaultMonths === 3 ? 'selected' : ''}>Trimestral (3 meses)</option>
              <option value="6">Semestral (6 meses)</option>
              <option value="12" ${defaultMonths === 12 ? 'selected' : ''}>Anual (12 meses)</option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label small fw-semibold">Máximo dispositivos por día</label>
            <input type="number" id="apMaxDev" class="form-control form-control-sm" value="2" min="0" max="10">
          </div>
          <div class="form-check">
            <input type="checkbox" id="apSendMail" class="form-check-input" checked>
            <label for="apSendMail" class="form-check-label small">Enviar correo de bienvenida con credenciales</label>
          </div>
        `;
        window.APP.showModal(`Aprobar Solicitud ${id}`, body, [
          { label: 'Cancelar', cls: 'btn-outline-secondary', dismiss: true },
          {
            label: 'Activar Licencia',
            cls: 'btn-emerald fw-bold',
            onClick: async (close) => {
              try {
                const res = await window.API.call('admin_process_solicitud', {
                  solicitud_id: id,
                  decision: 'aprobar',
                  tiempoMeses: document.getElementById('apMeses').value,
                  maxDispositivos: document.getElementById('apMaxDev').value,
                  enviarCorreo: document.getElementById('apSendMail').checked
                });
                state = res.dashboard;
                drawDashboard(document.getElementById('adm-content'));
                if (res.tempPassword || res.waWelcomeUrl) {
                  showTempPassModal(mail || 'Cliente activado', res.tempPassword || '(Usuario ya tenía clave)', res.waWelcomeUrl);
                } else {
                  close();
                  window.APP.toast(`Solicitud ${id} aprobada.`, 'success');
                }
              } catch (err) {
                window.APP.toast(err.message, 'danger');
              }
            }
          }
        ]);
      });
    });
  }

  function renderUsoTab(panel) {
    const logs = state.registroUso || [];
    panel.innerHTML = `
      <div class="app-card p-3">
        <h6 class="fw-bold mb-3">Últimos 80 eventos de uso y control anti-compartidas</h6>
        <div class="table-responsive">
          <table class="table table-sm table-hover small mb-0">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Usuario</th>
                <th>Evento</th>
                <th>Equipo</th>
                <th>Diagnóstico</th>
              </tr>
            </thead>
            <tbody>
              ${logs.map(l => `
                <tr>
                  <td class="text-nowrap">${window.API.esc(l.fecha_hora)}</td>
                  <td><div class="fw-semibold">${window.API.esc(l.nombre)}</div><div class="text-muted-app" style="font-size:0.72rem;">${window.API.esc(l.correo)}</div></td>
                  <td><div class="fw-semibold">${window.API.esc(l.evento_accion)}</div><div class="text-muted-app" style="font-size:0.72rem;">${window.API.esc(l.detalle_partida)}</div></td>
                  <td><code>${window.API.esc(l.device_id)}</code><div class="text-muted-app" style="font-size:0.72rem;">${window.API.esc(l.info_equipo)}</div></td>
                  <td>${window.API.esc(l.estado_control)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderConfigTab(panel) {
    const cfg = state.config || {};
    const m = state.mailConfig || {};
    panel.innerHTML = `
      <div class="row g-4">
        <div class="col-md-6">
          <div class="app-card p-4 h-100">
            <h5 class="fw-bold mb-3"><i class="bi bi-whatsapp text-success me-2"></i>WhatsApp Comercial</h5>
            <form id="cfgWaForm">
              <div class="mb-3">
                <label class="form-label small fw-semibold">Número WhatsApp (solo dígitos con código de país)</label>
                <input type="text" id="cfgWaNum" class="form-control" value="${window.API.esc(cfg.whatsapp_comercial || '')}" placeholder="593996782515">
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold">Mensaje predeterminado</label>
                <textarea id="cfgWaMsg" class="form-control" rows="2">${window.API.esc(cfg.whatsapp_mensaje || '')}</textarea>
              </div>
              <button type="submit" class="btn btn-emerald btn-sm fw-bold">Guardar WhatsApp</button>
            </form>
          </div>
        </div>

        <div class="col-md-6">
          <div class="app-card p-4 h-100">
            <h5 class="fw-bold mb-3"><i class="bi bi-envelope-at text-primary me-2"></i>Correo BYOK (Brevo / Resend)</h5>
            <form id="cfgMailForm">
              <div class="mb-2">
                <label class="form-label small fw-semibold">Proveedor</label>
                <select id="mailProv" class="form-select form-select-sm">
                  <option value="" ${!m.provider ? 'selected' : ''}>MailApp de Google (predeterminado)</option>
                  <option value="brevo" ${m.provider === 'brevo' ? 'selected' : ''}>Brevo (300/día gratis)</option>
                  <option value="resend" ${m.provider === 'resend' ? 'selected' : ''}>Resend (3.000/mes)</option>
                </select>
              </div>
              <div class="mb-2">
                <label class="form-label small fw-semibold">Nombre remitente</label>
                <input type="text" id="mailFromName" class="form-control form-control-sm" value="${window.API.esc(m.fromName || 'VerifiBingo · AppNexo')}">
              </div>
              <div class="mb-2">
                <label class="form-label small fw-semibold">Correo remitente verificado</label>
                <input type="email" id="mailFromEmail" class="form-control form-control-sm" value="${window.API.esc(m.fromEmail || '')}" placeholder="notificaciones@appnexo.dev">
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold">API Key ${m.hasApiKey ? '<span class="badge bg-success">Configurada</span>' : ''}</label>
                <input type="password" id="mailApiKey" class="form-control form-control-sm" placeholder="${m.hasApiKey ? 'Dejar vacío para mantener la actual' : 'Pega tu API Key'}">
              </div>
              <div class="d-flex gap-2">
                <button type="submit" class="btn btn-emerald btn-sm fw-bold">Guardar Correo</button>
                <button type="button" id="btnTestMail" class="btn btn-outline-secondary btn-sm">Enviar Prueba</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;

    document.getElementById('cfgWaForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const res = await window.API.call('admin_save_config', {
          whatsapp_comercial: document.getElementById('cfgWaNum').value,
          whatsapp_mensaje: document.getElementById('cfgWaMsg').value
        });
        window.APP.publicConfig = res.config;
        window.APP.toast('WhatsApp comercial actualizado.', 'success');
      } catch (err) { window.APP.toast(err.message, 'danger'); }
    });

    document.getElementById('cfgMailForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await window.API.call('admin_save_mail_config', {
          provider: document.getElementById('mailProv').value,
          fromName: document.getElementById('mailFromName').value,
          fromEmail: document.getElementById('mailFromEmail').value,
          apiKey: document.getElementById('mailApiKey').value
        });
        window.APP.toast('Correo BYOK guardado en PropertiesService.', 'success');
      } catch (err) { window.APP.toast(err.message, 'danger'); }
    });

    document.getElementById('btnTestMail').addEventListener('click', async () => {
      try {
        const res = await window.API.call('admin_test_mail', {});
        window.APP.toast(res.message, 'success');
      } catch (err) { window.APP.toast(err.message, 'danger'); }
    });
  }

  function exportUsersCsv() {
    const headers = ['ID', 'Nombre', 'Correo', 'WhatsApp', 'Rol', 'Estado', 'Plan', 'Inicio', 'Vencimiento', 'MaxDispositivos'];
    const rows = (state.users || []).map(u => [
      u.user_id, u.nombre, u.correo, u.whatsapp, u.rol, u.estado,
      u.tipo_plan, u.fecha_inicio, u.fecha_vencimiento, u.max_dispositivos
    ].map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(','));
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Licencias_VerifiBingo_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return { render };
})();