// ═══════════════════════════════════════════════════════════════════════
// GESTION BIENS — Application de gestion interne (réservations + checklists)
// ═══════════════════════════════════════════════════════════════════════

// ─── Icons (inline SVG, minimal) ──────────────────────────────────────────
const ICONS = {
  home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10"/></svg>',
  back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
  refresh: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>',
  trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z"/></svg>',
  chevron: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>',
  clock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2"/></svg>',
  building: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21h18M5 21V5a2 2 0 012-2h6a2 2 0 012 2v16M9 9h2M9 13h2M13 9h2M13 13h2M19 21V9a2 2 0 00-2-2h-2"/></svg>',
  sparkles: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/></svg>',
  wrench: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>',
  alert: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01"/></svg>',
  calendar: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"/></svg>',
  list: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
};

// ─── Categories ────────────────────────────────────────────────────────────
const TASK_CATEGORIES = {
  cleaning: { label: 'Ménage & inspection', icon: 'sparkles', bg: 'var(--teal-bg)', text: 'var(--teal-text)', border: 'var(--teal)' },
  maintenance: { label: 'Maintenance récurrente', icon: 'wrench', bg: 'var(--amber-bg)', text: 'var(--amber-text)', border: 'var(--amber)' },
  repair: { label: 'Travaux & réparations', icon: 'alert', bg: 'var(--coral-bg)', text: 'var(--coral-text)', border: 'var(--coral)' },
};

const CLEANING_TEMPLATE = [
  'Vérifier le linge de lit et serviettes',
  'Nettoyer cuisine et électroménager',
  'Nettoyer salles de bain',
  'Aspirer / laver les sols',
  'Vérifier les équipements (TV, wifi, clim)',
  'Vérifier le stock de consommables',
  "Photos de l'état des lieux",
];

// ─── State ──────────────────────────────────────────────────────────────
const state = {
  properties: [],
  bookings: [],
  tasks: [],
  view: 'home',
  selectedPropertyId: null,
  propertyTab: 'todo',
  online: false,
  syncing: false,
  error: null,
  unsubscribers: [],
};

// ─── Helpers ────────────────────────────────────────────────────────────
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function todayISO() { return new Date().toISOString().slice(0, 10); }
function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }
function formatDateShort(iso) {
  if (!iso) return '—';
  return new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
}
function esc(str) {
  if (str == null) return '';
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}
function propNameFromId(id) {
  const p = state.properties.find(p => p.id === id);
  return p ? p.name : '';
}

// ─── Firestore sync ────────────────────────────────────────────────────────
function initSync() {
  if (typeof db === 'undefined') {
    state.error = 'Firebase non configuré — voir firebase-config.js';
    render();
    return;
  }
  try {
    const unsub1 = db.collection('properties').onSnapshot(
      snap => { state.properties = snap.docs.map(d => ({ id: d.id, ...d.data() })); state.online = true; render(); },
      err => { state.online = false; state.error = 'Connexion perdue — ' + err.message; render(); }
    );
    const unsub2 = db.collection('bookings').onSnapshot(
      snap => { state.bookings = snap.docs.map(d => ({ id: d.id, ...d.data() })); render(); }
    );
    const unsub3 = db.collection('tasks').onSnapshot(
      snap => { state.tasks = snap.docs.map(d => ({ id: d.id, ...d.data() })); render(); }
    );
    state.unsubscribers = [unsub1, unsub2, unsub3];
  } catch (e) {
    state.error = 'Erreur de connexion à Firebase : ' + e.message;
    render();
  }
}

async function addProperty(data) {
  state.syncing = true; render();
  try {
    await db.collection('properties').add({ ...data, createdAt: new Date().toISOString() });
  } catch (e) { state.error = 'Erreur de sauvegarde'; }
  state.syncing = false; render();
}

async function deleteProperty(id) {
  state.syncing = true; render();
  try {
    await db.collection('properties').doc(id).delete();
    const batchOps = [];
    state.bookings.filter(b => b.propertyId === id).forEach(b => batchOps.push(db.collection('bookings').doc(b.id).delete()));
    state.tasks.filter(t => t.propertyId === id).forEach(t => batchOps.push(db.collection('tasks').doc(t.id).delete()));
    await Promise.all(batchOps);
  } catch (e) { state.error = 'Erreur de suppression'; }
  state.syncing = false;
  state.view = 'home'; state.selectedPropertyId = null;
  render();
}

async function addBooking(propertyId, data) {
  state.syncing = true; render();
  try {
    await db.collection('bookings').add({ ...data, propertyId, createdAt: new Date().toISOString() });
  } catch (e) { state.error = 'Erreur de sauvegarde'; }
  state.syncing = false;
  state.view = 'property'; render();
}

async function deleteBooking(id) {
  state.syncing = true; render();
  try { await db.collection('bookings').doc(id).delete(); } catch (e) { state.error = 'Erreur de suppression'; }
  state.syncing = false; render();
}

async function addTask(propertyId, data) {
  state.syncing = true; render();
  try {
    await db.collection('tasks').add({ ...data, propertyId, done: false, createdAt: new Date().toISOString() });
  } catch (e) { state.error = 'Erreur de sauvegarde'; }
  state.syncing = false;
  state.view = 'property'; render();
}

async function addTasksBatch(tasksArr) {
  state.syncing = true; render();
  try {
    await Promise.all(tasksArr.map(t => db.collection('tasks').add(t)));
  } catch (e) { state.error = 'Erreur de sauvegarde'; }
  state.syncing = false; render();
}

async function toggleTask(id) {
  const task = state.tasks.find(t => t.id === id);
  if (!task) return;
  try {
    await db.collection('tasks').doc(id).update({ done: !task.done, doneAt: !task.done ? new Date().toISOString() : null });
  } catch (e) { state.error = 'Erreur de mise à jour'; render(); }
}

async function deleteTask(id) {
  try { await db.collection('tasks').doc(id).delete(); } catch (e) { state.error = 'Erreur de suppression'; render(); }
}

// ─── Derived data ──────────────────────────────────────────────────────────
function getOpenTasksByProperty() {
  const map = {};
  state.tasks.forEach(t => { if (!t.done) map[t.propertyId] = (map[t.propertyId] || 0) + 1; });
  return map;
}
function getNextBookingByProperty() {
  const map = {};
  const today = todayISO();
  state.bookings.forEach(b => {
    if (b.checkOut >= today) {
      if (!map[b.propertyId] || b.checkIn < map[b.propertyId].checkIn) map[b.propertyId] = b;
    }
  });
  return map;
}
function getTodayEvents() {
  const today = todayISO();
  return {
    checkIns: state.bookings.filter(b => b.checkIn === today),
    checkOuts: state.bookings.filter(b => b.checkOut === today),
  };
}
function getUrgentTasks() {
  const order = { repair: 0, maintenance: 1, cleaning: 2 };
  return state.tasks.filter(t => !t.done).sort((a, b) => {
    if (order[a.category] !== order[b.category]) return order[a.category] - order[b.category];
    return (a.dueDate || '9999').localeCompare(b.dueDate || '9999');
  });
}

// ─── Render: top bar ────────────────────────────────────────────────────────
function renderTopBar() {
  const inSub = state.view !== 'home';
  const selectedProperty = state.properties.find(p => p.id === state.selectedPropertyId);
  const title = (state.view === 'property' || state.view === 'addBooking' || state.view === 'addTask') && selectedProperty
    ? esc(selectedProperty.name)
    : (state.view === 'addProperty' ? 'Nouveau bien' : 'Gestion Biens');

  return `
    <div class="top-bar">
      <div class="top-bar-left">
        ${inSub
          ? `<button class="icon-btn" id="btn-back" aria-label="Retour">${ICONS.back}</button>`
          : `<div class="logo-mark">${ICONS.home}</div>`}
        <div style="min-width:0">
          <p class="top-bar-title">${title}</p>
          ${!inSub ? `<p class="top-bar-sub">Tableau de bord</p>` : ''}
        </div>
      </div>
      <button class="sync-btn" id="btn-refresh" aria-label="Statut de synchronisation">
        <span class="sync-dot ${state.online ? '' : 'offline'}"></span>
        <span>${state.syncing ? 'Sync...' : state.online ? 'En direct' : 'Hors ligne'}</span>
      </button>
    </div>`;
}

// ─── Render: home view ──────────────────────────────────────────────────────
function renderHome() {
  const openByProp = getOpenTasksByProperty();
  const nextByProp = getNextBookingByProperty();
  const todayEvents = getTodayEvents();
  const urgent = getUrgentTasks();
  const totalOpen = Object.values(openByProp).reduce((a, b) => a + b, 0);
  const hasUrgent = urgent.some(t => t.category === 'repair');

  let html = '';

  if (todayEvents.checkIns.length || todayEvents.checkOuts.length) {
    html += `<div class="today-section"><p class="section-label">${ICONS.clock} Aujourd'hui</p>`;
    todayEvents.checkIns.forEach(b => {
      html += `<div class="event-row" style="border-left-color:var(--teal)">
        <span>Arrivée — ${esc(propNameFromId(b.propertyId))}</span>
        <span>${esc(b.guestName || 'Voyageur')}</span></div>`;
    });
    todayEvents.checkOuts.forEach(b => {
      html += `<div class="event-row" style="border-left-color:var(--coral)">
        <span>Départ — ${esc(propNameFromId(b.propertyId))}</span>
        <span>${esc(b.guestName || 'Voyageur')}</span></div>`;
    });
    html += `</div>`;
  }

  html += `<div class="stats-grid">
    <div class="stat-card"><p class="stat-label">Biens gérés</p><p class="stat-value">${state.properties.length}</p></div>
    <div class="stat-card" style="${totalOpen > 0 ? `background:${hasUrgent ? 'var(--coral-bg)' : 'var(--amber-bg)'}` : ''}">
      <p class="stat-label" style="${totalOpen > 0 ? `color:${hasUrgent ? 'var(--coral-text)' : 'var(--amber-text)'}` : ''}">To-do en cours</p>
      <p class="stat-value" style="${totalOpen > 0 ? `color:${hasUrgent ? 'var(--coral-text)' : 'var(--amber-text)'}` : ''}">${totalOpen}</p>
    </div>
  </div>`;

  if (urgent.length > 0) {
    html += `<div style="margin-bottom:20px"><p class="section-label">To-do prioritaires</p>`;
    urgent.slice(0, 6).forEach(t => { html += renderTaskRow(t, { showProperty: true }); });
    if (urgent.length > 6) html += `<p style="font-size:12px;color:var(--text-tertiary);text-align:center;margin-top:6px">+${urgent.length - 6} autres tâches</p>`;
    html += `</div>`;
  }

  html += `<p class="section-label">Vos biens</p>`;
  if (state.properties.length === 0) {
    html += `<div class="empty-state">${ICONS.building}<p>Aucun bien encore</p><p>Ajoutez votre premier bien pour commencer</p></div>`;
  } else {
    state.properties.forEach(p => { html += renderPropertyCard(p, openByProp[p.id] || 0, nextByProp[p.id]); });
  }

  html += `<button class="dashed-btn" id="btn-add-property">${ICONS.plus}<span>Ajouter un bien</span></button>`;
  return html;
}

function renderPropertyCard(property, openTasks, nextBooking) {
  const today = todayISO();
  let statusLabel = null, statusColor = '';
  if (nextBooking) {
    if (nextBooking.checkIn <= today && nextBooking.checkOut >= today) {
      statusLabel = `Occupé jusqu'au ${formatDateShort(nextBooking.checkOut)}`; statusColor = 'var(--teal)';
    } else {
      const days = daysBetween(today, nextBooking.checkIn);
      statusLabel = days === 0 ? "Arrivée aujourd'hui" : `Arrivée dans ${days}j`; statusColor = 'var(--blue)';
    }
  }
  return `
    <button class="property-card" data-prop-id="${property.id}">
      <div style="flex:1;min-width:0">
        <div class="property-name-row">
          <p class="property-name">${esc(property.name)}</p>
          ${openTasks > 0 ? `<span class="task-badge">${openTasks}</span>` : ''}
        </div>
        <p class="property-location">${esc(property.location || '')}</p>
        ${statusLabel
          ? `<p style="font-size:12px;color:${statusColor};margin-top:4px;font-weight:600">${statusLabel}</p>`
          : `<p style="font-size:12px;color:var(--text-tertiary);margin-top:4px">Aucune réservation à venir</p>`}
      </div>
      ${ICONS.chevron}
    </button>`;
}

function renderTaskRow(task, opts = {}) {
  const cat = TASK_CATEGORIES[task.category];
  const today = todayISO();
  const overdue = task.dueDate && task.dueDate < today && !task.done;
  return `
    <div class="task-row">
      <button class="checkbox ${task.done ? 'done' : ''}" data-toggle-task="${task.id}" aria-label="${task.done ? 'Marquer non fait' : 'Marquer fait'}">
        ${task.done ? ICONS.check : ''}
      </button>
      <div style="flex:1;min-width:0">
        <p class="task-label ${task.done ? 'done' : ''}">${esc(task.label)}</p>
        <div class="task-meta">
          <span class="cat-pill" style="background:${cat.bg};color:${cat.text}">${ICONS[cat.icon]}${cat.label}</span>
          ${opts.showProperty ? `<span style="font-size:11px;color:var(--text-tertiary)">${esc(propNameFromId(task.propertyId))}</span>` : ''}
          ${task.dueDate ? `<span style="font-size:11px;color:${overdue ? 'var(--coral-text)' : 'var(--text-tertiary)'};font-weight:${overdue ? 600 : 400}">${overdue ? 'En retard — ' : ''}${formatDateShort(task.dueDate)}</span>` : ''}
        </div>
      </div>
      ${opts.allowDelete ? `<button class="delete-icon-btn" data-delete-task="${task.id}" aria-label="Supprimer">${ICONS.trash}</button>` : ''}
    </div>`;
}

// ─── Render: property view ─────────────────────────────────────────────────
function renderProperty() {
  const property = state.properties.find(p => p.id === state.selectedPropertyId);
  if (!property) return `<p>Bien introuvable.</p>`;
  const today = todayISO();
  const propBookings = state.bookings.filter(b => b.propertyId === property.id);
  const propTasks = state.tasks.filter(t => t.propertyId === property.id);

  const upcoming = propBookings.filter(b => b.checkOut >= today).sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  const past = propBookings.filter(b => b.checkOut < today).sort((a, b) => b.checkIn.localeCompare(a.checkIn));
  const openTasks = propTasks.filter(t => !t.done);
  const doneTasks = propTasks.filter(t => t.done);
  const byCategory = { cleaning: [], maintenance: [], repair: [] };
  openTasks.forEach(t => byCategory[t.category]?.push(t));

  let html = `<div style="margin-bottom:16px">
    <p style="font-size:13.5px;color:var(--text-secondary)">${esc(property.location || '')}</p>
    ${property.notes ? `<p style="font-size:12px;color:var(--text-tertiary);margin-top:4px">${esc(property.notes)}</p>` : ''}
  </div>`;

  html += `<div class="tab-bar">
    <button class="tab ${state.propertyTab === 'todo' ? 'active' : ''}" data-tab="todo">${ICONS.list} To-do ${openTasks.length > 0 ? `(${openTasks.length})` : ''}</button>
    <button class="tab ${state.propertyTab === 'bookings' ? 'active' : ''}" data-tab="bookings">${ICONS.calendar} Réservations</button>
  </div>`;

  if (state.propertyTab === 'todo') {
    let any = false;
    Object.entries(TASK_CATEGORIES).forEach(([key, cat]) => {
      const items = byCategory[key];
      if (items.length === 0) return;
      any = true;
      html += `<div style="margin-bottom:14px"><p class="section-label">${cat.label}</p>`;
      items.forEach(t => { html += renderTaskRow(t, { allowDelete: true }); });
      html += `</div>`;
    });
    if (!any) {
      html += `<div class="empty-state" style="padding:24px 12px">
        <div style="color:var(--teal);margin-bottom:8px">${ICONS.check.replace('white', 'var(--teal)')}</div>
        <p>Tout est à jour !</p></div>`;
    }
    html += `<button class="dashed-btn" id="btn-add-task">${ICONS.plus}<span>Ajouter une tâche</span></button>`;
    if (doneTasks.length > 0) {
      html += `<details style="margin-top:16px"><summary>${doneTasks.length} tâche${doneTasks.length > 1 ? 's' : ''} terminée${doneTasks.length > 1 ? 's' : ''}</summary><div style="margin-top:8px">`;
      doneTasks.forEach(t => { html += renderTaskRow(t, { allowDelete: true }); });
      html += `</div></details>`;
    }
  }

  if (state.propertyTab === 'bookings') {
    if (upcoming.length > 0) {
      html += `<div style="margin-bottom:16px"><p class="section-label">À venir</p>`;
      upcoming.forEach(b => { html += renderBookingCard(b, false); });
      html += `</div>`;
    } else {
      html += `<div class="empty-state" style="padding:24px 12px">
        <div style="color:var(--text-tertiary);margin-bottom:8px">${ICONS.calendar}</div>
        <p>Aucune réservation à venir</p></div>`;
    }
    html += `<button class="dashed-btn" id="btn-add-booking">${ICONS.plus}<span>Ajouter une réservation</span></button>`;
    if (past.length > 0) {
      html += `<details style="margin-top:16px"><summary>${past.length} réservation${past.length > 1 ? 's' : ''} passée${past.length > 1 ? 's' : ''}</summary><div style="margin-top:8px">`;
      past.forEach(b => { html += renderBookingCard(b, true); });
      html += `</div></details>`;
    }
  }

  html += `<div class="danger-zone">
    <div id="delete-zone">
      <button class="delete-link" id="btn-show-delete">${ICONS.trash}<span>Supprimer ce bien</span></button>
    </div>
  </div>`;

  return html;
}

function renderBookingCard(booking, past) {
  const nights = daysBetween(booking.checkIn, booking.checkOut);
  return `
    <div class="booking-card" style="${past ? 'opacity:0.6' : ''}">
      <div class="booking-top">
        <div>
          <p class="guest-name">${esc(booking.guestName || 'Voyageur')}</p>
          <p class="booking-dates">${formatDateShort(booking.checkIn)} → ${formatDateShort(booking.checkOut)} · ${nights} nuit${nights > 1 ? 's' : ''}</p>
          ${booking.platform ? `<span class="cat-pill" style="background:var(--bg-secondary);color:var(--text-secondary);margin-top:4px">${esc(booking.platform)}</span>` : ''}
        </div>
        <button class="delete-icon-btn" data-delete-booking="${booking.id}" aria-label="Supprimer">${ICONS.trash}</button>
      </div>
      ${!past ? `<button class="generate-btn" data-generate-checklist="${booking.id}">${ICONS.sparkles}<span>Générer checklist ménage</span></button>` : ''}
    </div>`;
}

// ─── Render: forms ──────────────────────────────────────────────────────────
function renderAddProperty() {
  return `
    <form id="form-add-property">
      <p class="form-title">Nouveau bien</p>
      <div class="field"><label>Nom du bien</label><input type="text" id="f-name" placeholder="Villa Tamarin" required></div>
      <div class="field"><label>Localisation</label><input type="text" id="f-location" placeholder="Tamarin, Maurice"></div>
      <div class="field"><label>Notes (optionnel)</label><textarea id="f-notes" rows="3" placeholder="Code wifi, infos accès, etc."></textarea></div>
      <div class="form-actions">
        <button type="button" class="form-btn" id="btn-cancel">Annuler</button>
        <button type="submit" class="form-btn primary">Ajouter le bien</button>
      </div>
    </form>`;
}

function renderAddBooking() {
  const today = todayISO();
  return `
    <form id="form-add-booking">
      <p class="form-title">Nouvelle réservation</p>
      <div class="field"><label>Nom du voyageur (optionnel)</label><input type="text" id="f-guest" placeholder="Jean Dupont"></div>
      <div class="field"><label>Arrivée</label><input type="date" id="f-checkin" value="${today}" required></div>
      <div class="field"><label>Départ</label><input type="date" id="f-checkout" value="${today}" required></div>
      <div class="field"><label>Plateforme</label>
        <select id="f-platform">
          <option>Airbnb</option><option>Booking.com</option><option>Direct</option><option>Autre</option>
        </select>
      </div>
      <div class="form-actions">
        <button type="button" class="form-btn" id="btn-cancel">Annuler</button>
        <button type="submit" class="form-btn primary">Ajouter la réservation</button>
      </div>
    </form>`;
}

function renderAddTask() {
  let catChoices = '';
  Object.entries(TASK_CATEGORIES).forEach(([key, cat], i) => {
    catChoices += `
      <button type="button" class="cat-choice ${i === 0 ? 'active' : ''}" data-cat="${key}" style="${i === 0 ? `border-color:${cat.border};background:${cat.bg}` : ''}">
        <span style="color:${i === 0 ? cat.text : 'var(--text-secondary)'}">${ICONS[cat.icon]}</span>
        <span style="font-size:13.5px;color:${i === 0 ? cat.text : 'var(--text-primary)'};font-weight:${i === 0 ? 600 : 400}">${cat.label}</span>
      </button>`;
  });
  return `
    <form id="form-add-task">
      <p class="form-title">Nouvelle tâche</p>
      <div class="field"><label>Description</label><input type="text" id="f-label" placeholder="Remplacer le détecteur de fumée" required></div>
      <div class="field"><label>Catégorie</label><input type="hidden" id="f-category" value="cleaning">${catChoices}</div>
      <div class="field"><label>Date limite (optionnel)</label><input type="date" id="f-duedate"></div>
      <div class="form-actions">
        <button type="button" class="form-btn" id="btn-cancel">Annuler</button>
        <button type="submit" class="form-btn primary">Ajouter la tâche</button>
      </div>
    </form>`;
}

// ─── Main render ─────────────────────────────────────────────────────────
function render() {
  const app = document.getElementById('app');
  let body = '';
  if (state.view === 'home') body = renderHome();
  else if (state.view === 'property') body = renderProperty();
  else if (state.view === 'addProperty') body = renderAddProperty();
  else if (state.view === 'addBooking') body = renderAddBooking();
  else if (state.view === 'addTask') body = renderAddTask();

  app.innerHTML = `
    ${renderTopBar()}
    <div class="content">
      ${state.error ? `<div class="error-banner"><span>${esc(state.error)}</span><button id="btn-dismiss-error">✕</button></div>` : ''}
      ${body}
    </div>`;

  attachHandlers();
}

// ─── Event handlers ────────────────────────────────────────────────────────
function attachHandlers() {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  $('#btn-back')?.addEventListener('click', () => { state.view = 'home'; state.selectedPropertyId = null; render(); });
  $('#btn-dismiss-error')?.addEventListener('click', () => { state.error = null; render(); });
  $('#btn-refresh')?.addEventListener('click', () => { render(); });

  // Home
  $('#btn-add-property')?.addEventListener('click', () => { state.view = 'addProperty'; render(); });
  $$('[data-prop-id]').forEach(el => el.addEventListener('click', () => {
    state.selectedPropertyId = el.getAttribute('data-prop-id');
    state.view = 'property'; state.propertyTab = 'todo'; render();
  }));
  $$('[data-toggle-task]').forEach(el => el.addEventListener('click', () => toggleTask(el.getAttribute('data-toggle-task'))));
  $$('[data-delete-task]').forEach(el => el.addEventListener('click', () => deleteTask(el.getAttribute('data-delete-task'))));
  $$('[data-delete-booking]').forEach(el => el.addEventListener('click', () => deleteBooking(el.getAttribute('data-delete-booking'))));

  // Property tabs
  $$('[data-tab]').forEach(el => el.addEventListener('click', () => { state.propertyTab = el.getAttribute('data-tab'); render(); }));

  // Generate cleaning checklist
  $$('[data-generate-checklist]').forEach(el => el.addEventListener('click', () => {
    const bookingId = el.getAttribute('data-generate-checklist');
    const booking = state.bookings.find(b => b.id === bookingId);
    if (!booking) return;
    const newTasks = CLEANING_TEMPLATE.map(label => ({
      propertyId: state.selectedPropertyId,
      category: 'cleaning',
      label,
      done: false,
      dueDate: booking.checkOut,
      relatedBookingId: bookingId,
      createdAt: new Date().toISOString(),
    }));
    addTasksBatch(newTasks);
  }));

  // Add property / booking / task triggers
  $('#btn-add-booking')?.addEventListener('click', () => { state.view = 'addBooking'; render(); });
  $('#btn-add-task')?.addEventListener('click', () => { state.view = 'addTask'; render(); });
  $('#btn-cancel')?.addEventListener('click', () => {
    state.view = state.selectedPropertyId ? 'property' : 'home'; render();
  });

  // Delete property flow
  $('#btn-show-delete')?.addEventListener('click', () => {
    const zone = $('#delete-zone');
    zone.innerHTML = `
      <div class="confirm-row">
        <span style="font-size:12.5px;color:var(--text-secondary)">Supprimer définitivement ?</span>
        <button class="small-btn danger" id="btn-confirm-delete">Oui, supprimer</button>
        <button class="small-btn" id="btn-cancel-delete">Annuler</button>
      </div>`;
    $('#btn-confirm-delete').addEventListener('click', () => deleteProperty(state.selectedPropertyId));
    $('#btn-cancel-delete').addEventListener('click', () => render());
  });

  // Forms
  $('#form-add-property')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#f-name').value.trim();
    if (!name) return;
    addProperty({ name, location: $('#f-location').value.trim(), notes: $('#f-notes').value.trim() });
  });

  $('#form-add-booking')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const checkIn = $('#f-checkin').value, checkOut = $('#f-checkout').value;
    if (!checkIn || !checkOut || checkOut <= checkIn) { state.error = 'La date de départ doit être après la date d\'arrivée'; render(); return; }
    addBooking(state.selectedPropertyId, {
      guestName: $('#f-guest').value.trim(), checkIn, checkOut, platform: $('#f-platform').value,
    });
  });

  $$('.cat-choice').forEach(el => el.addEventListener('click', () => {
    const key = el.getAttribute('data-cat');
    $('#f-category').value = key;
    $$('.cat-choice').forEach(c => { c.classList.remove('active'); c.style.borderColor = ''; c.style.background = ''; c.querySelector('span').style.color = 'var(--text-secondary)'; c.querySelectorAll('span')[1].style.color = 'var(--text-primary)'; c.querySelectorAll('span')[1].style.fontWeight = '400'; });
    const cat = TASK_CATEGORIES[key];
    el.classList.add('active'); el.style.borderColor = cat.border; el.style.background = cat.bg;
    el.querySelector('span').style.color = cat.text;
    el.querySelectorAll('span')[1].style.color = cat.text;
    el.querySelectorAll('span')[1].style.fontWeight = '600';
  }));

  $('#form-add-task')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const label = $('#f-label').value.trim();
    if (!label) return;
    addTask(state.selectedPropertyId, {
      label, category: $('#f-category').value, dueDate: $('#f-duedate').value || null,
    });
  });
}

// ─── Boot ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  render(); // initial paint (loading-ish state)
  initSync();
});
