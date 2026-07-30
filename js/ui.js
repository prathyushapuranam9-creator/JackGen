/* ============================================================
   Jackgen — UI library
   Icons · DOM helpers · toasts · modals · drawers · menus ·
   command palette · charts (SVG, hover tooltips)
   ============================================================ */

/* ---------- Icons (24x24 stroke set) ---------- */
const ICON_PATHS = {
  sparkles: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM5 3v4M3 5h4M19 17v4M17 19h4',
  home: 'M3 10.5L12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5',
  image: 'M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM21 15l-5-5L5 21',
  video: 'M23 7l-7 5 7 5V7zM14 5H3a2 2 0 00-2 2v10a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2z',
  music: 'M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z',
  chat: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z',
  folder: 'M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2v11z',
  layers: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  layout: 'M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM3 9h18M9 21V9',
  cpu: 'M9 9h6v6H9V9zM5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zM9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3',
  users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
  bell: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0',
  card: 'M1 6a2 2 0 012-2h18a2 2 0 012 2v12a2 2 0 01-2 2H3a2 2 0 01-2-2V6zM1 10h22',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33h0a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v0a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z',
  help: 'M12 22a10 10 0 100-20 10 10 0 000 20zM9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01',
  user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
  search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  arrowRight: 'M5 12h14M12 5l7 7-7 7',
  arrowLeft: 'M19 12H5M12 19l-7-7 7-7',
  check: 'M20 6L9 17l-5-5',
  x: 'M18 6L6 18M6 6l12 12',
  plus: 'M12 5v14M5 12h14',
  upload: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12',
  download: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3',
  trash: 'M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M10 11v6M14 11v6',
  edit: 'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z',
  more: 'M12 13a1 1 0 100-2 1 1 0 000 2zM19 13a1 1 0 100-2 1 1 0 000 2zM5 13a1 1 0 100-2 1 1 0 000 2z',
  play: 'M5 3l14 9-14 9V3z',
  heart: 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z',
  message: 'M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z',
  refresh: 'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15',
  zap: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  logout: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9',
  chevronDown: 'm6 9 6 6 6-6',
  chevronRight: 'm9 18 6-6-6-6',
  chevronLeft: 'm15 18-6-6 6-6',
  mail: 'M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zM22 6l-10 7L2 6',
  lock: 'M5 11h14a2 2 0 012 2v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7a2 2 0 012-2zM7 11V7a5 5 0 0110 0v4',
  eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z',
  globe: 'M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z',
  star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  clock: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2',
  trendUp: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6',
  trendDown: 'M23 18l-9.5-9.5-5 5L1 6M17 18h6v-6',
  command: 'M18 3a3 3 0 00-3 3v12a3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3H6a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3V6a3 3 0 00-3-3 3 3 0 00-3 3 3 3 0 003 3h12a3 3 0 003-3 3 3 0 00-3-3z',
  wand: 'M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8L19 13M15 9h.01M17.8 6.2L19 5M3 21l9-9M12.2 6.2L11 5',
  mic: 'M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8',
  fileText: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  menu: 'M3 12h18M3 6h18M3 18h18',
  external: 'M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 22-7z',
  info: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 16v-4M12 8h.01',
  alert: 'M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z',
  monitor: 'M14 2H2v12h20V6M8 21h8M12 17v4M22 2l-5 5M17 2h5v5',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  film: 'M2 4a2 2 0 012-2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4zM7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 7h5M17 17h5',
};

function icon(name, size) {
  const p = ICON_PATHS[name] || ICON_PATHS.sparkles;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${size ? ` style="width:${size}px;height:${size}px"` : ''}><path d="${p}"/></svg>`;
}

/* ---------- DOM helpers ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* Gradient thumbnail style from a seed */
function thumbBg(seed) {
  const g = DB.gradients[seed % DB.gradients.length];
  const angle = 115 + (seed * 37) % 130;
  return `background:radial-gradient(circle at ${20 + (seed * 13) % 60}% ${15 + (seed * 29) % 60}%, ${g[2]}55, transparent 55%), linear-gradient(${angle}deg, ${g[0]}, ${g[1]})`;
}

const KIND_ICON = { image: 'image', video: 'video', audio: 'music', doc: 'fileText', code: 'code' };

/* ---------- Toasts ---------- */
function toast(title, body, kind) {
  kind = kind || 'success';
  const region = $('#toast-region');
  const el = document.createElement('div');
  el.className = 'toast';
  const map = { success: ['check', 't-good'], error: ['alert', 't-bad'], info: ['info', 't-info'] };
  const [ic, cls] = map[kind] || map.success;
  el.innerHTML = `<span class="${cls}">${icon(ic)}</span><div><b>${esc(title)}</b>${body ? `<p>${esc(body)}</p>` : ''}</div>`;
  region.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3800);
}

/* ---------- Modal / Drawer ---------- */
function closeOverlay(host) {
  host.classList.add('closing');
  setTimeout(() => host.remove(), 190);
}
function modal(html, opts) {
  opts = opts || {};
  const host = document.createElement('div');
  host.className = 'backdrop';
  host.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  host.addEventListener('click', e => { if (e.target === host) closeOverlay(host); });
  $('#overlay-root').appendChild(host);
  $$('.js-close', host).forEach(b => b.addEventListener('click', () => closeOverlay(host)));
  document.addEventListener('keydown', function onEsc(e) {
    if (e.key === 'Escape') { closeOverlay(host); document.removeEventListener('keydown', onEsc); }
  });
  if (opts.onMount) opts.onMount(host);
  return host;
}
function drawer(html) {
  const host = document.createElement('div');
  host.className = 'backdrop drawer-host';
  host.innerHTML = `<div class="drawer" role="dialog" aria-modal="true">${html}</div>`;
  host.addEventListener('click', e => { if (e.target === host) closeOverlay(host); });
  $('#overlay-root').appendChild(host);
  $$('.js-close', host).forEach(b => b.addEventListener('click', () => closeOverlay(host)));
  return host;
}
function confirmDialog(title, body, actionLabel, onConfirm, danger) {
  const host = modal(`
    <h3 class="h3 mb-2">${esc(title)}</h3>
    <p class="text-2 small" style="margin-bottom:22px">${esc(body)}</p>
    <div class="row" style="justify-content:flex-end">
      <button class="btn btn-ghost js-close">Cancel</button>
      <button class="btn ${danger ? 'btn-danger' : 'btn-primary'} js-confirm">${esc(actionLabel)}</button>
    </div>`);
  $('.js-confirm', host).addEventListener('click', () => { closeOverlay(host); if (onConfirm) onConfirm(); });
}

/* ---------- Dropdown menus ---------- */
let openMenu = null;
function attachMenu(trigger, itemsHtml, onClickItem) {
  trigger.addEventListener('click', e => {
    e.stopPropagation();
    if (openMenu) { openMenu.remove(); openMenu = null; return; }
    const m = document.createElement('div');
    m.className = 'menu';
    m.innerHTML = itemsHtml;
    document.body.appendChild(m);
    const r = trigger.getBoundingClientRect();
    const mw = m.offsetWidth;
    m.style.top = (r.bottom + 8 + window.scrollY) + 'px';
    m.style.left = Math.max(8, Math.min(r.right - mw + window.scrollX, window.innerWidth - mw - 8)) + 'px';
    openMenu = m;
    m.addEventListener('click', e2 => {
      const b = e2.target.closest('[data-act]');
      if (b && onClickItem) onClickItem(b.dataset.act);
      m.remove(); openMenu = null;
    });
  });
}
document.addEventListener('click', () => { if (openMenu) { openMenu.remove(); openMenu = null; } });

/* ---------- Tabs / segmented / accordion wiring ---------- */
function wireTabs(root) {
  $$('.tabs', root).forEach(tabs => {
    tabs.addEventListener('click', e => {
      const t = e.target.closest('.tab'); if (!t) return;
      $$('.tab', tabs).forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      const panelRoot = tabs.parentElement;
      $$('[data-tab-panel]', panelRoot).forEach(p => {
        p.style.display = p.dataset.tabPanel === t.dataset.tab ? '' : 'none';
      });
    });
  });
  $$('.seg', root).forEach(seg => {
    seg.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', seg).forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    });
  });
  $$('.acc-head', root).forEach(head => {
    head.addEventListener('click', () => {
      const item = head.parentElement;
      const body = $('.acc-body', item);
      const isOpen = item.classList.contains('open');
      if (isOpen) { body.style.maxHeight = '0'; item.classList.remove('open'); }
      else { body.style.maxHeight = body.scrollHeight + 'px'; item.classList.add('open'); }
    });
  });
}

/* ---------- Command palette (Ctrl+K) ---------- */
const CMDK_ITEMS = [
  { group: 'Navigate', label: 'Dashboard',        ico: 'home',    to: '#/app/dashboard' },
  { group: 'Navigate', label: 'AI Workspace',     ico: 'sparkles',to: '#/app/workspace' },
  { group: 'Navigate', label: 'Image Studio',     ico: 'image',   to: '#/app/image' },
  { group: 'Navigate', label: 'Video Studio',     ico: 'video',   to: '#/app/video' },
  { group: 'Navigate', label: 'Audio Studio',     ico: 'music',   to: '#/app/audio' },
  { group: 'Navigate', label: 'Chat Assistant',   ico: 'chat',    to: '#/app/chat' },
  { group: 'Navigate', label: 'Projects',         ico: 'folder',  to: '#/app/projects' },
  { group: 'Navigate', label: 'Asset Library',    ico: 'layers',  to: '#/app/assets' },
  { group: 'Navigate', label: 'Templates',        ico: 'layout',  to: '#/app/templates' },
  { group: 'Navigate', label: 'AI Models',        ico: 'cpu',     to: '#/app/models' },
  { group: 'Navigate', label: 'Community',        ico: 'users',   to: '#/app/community' },
  { group: 'Navigate', label: 'Notifications',    ico: 'bell',    to: '#/app/notifications' },
  { group: 'Navigate', label: 'Billing',          ico: 'card',    to: '#/app/billing' },
  { group: 'Navigate', label: 'Settings',         ico: 'settings',to: '#/app/settings' },
  { group: 'Navigate', label: 'Help Center',      ico: 'help',    to: '#/app/help' },
  { group: 'Navigate', label: 'Profile',          ico: 'user',    to: '#/app/profile' },
  { group: 'Navigate', label: 'Admin Panel',      ico: 'shield',  to: '#/app/admin' },
  { group: 'Actions',  label: 'New image generation',  ico: 'wand',  to: '#/app/image',  hint: 'Image Studio' },
  { group: 'Actions',  label: 'New video generation',  ico: 'film',  to: '#/app/video',  hint: 'Video Studio' },
  { group: 'Actions',  label: 'New project',           ico: 'plus',  act: 'new-project' },
  { group: 'Actions',  label: 'Search everything',     ico: 'search',to: '#/app/search' },
  { group: 'Actions',  label: 'Log out',               ico: 'logout',act: 'logout' },
];

function openCmdk() {
  if ($('.cmdk')) return;
  let sel = 0, filtered = CMDK_ITEMS;
  const host = document.createElement('div');
  host.className = 'backdrop';
  host.innerHTML = `
    <div class="cmdk">
      <div class="cmdk-input">${icon('search')}<input type="text" placeholder="Search pages, actions, assets…" autofocus>
        <span class="kbd">Esc</span></div>
      <div class="cmdk-list"></div>
      <div class="cmdk-footer"><span><span class="kbd">↑↓</span> navigate</span><span><span class="kbd">↵</span> select</span><span><span class="kbd">Esc</span> close</span></div>
    </div>`;
  host.addEventListener('click', e => { if (e.target === host) closeOverlay(host); });
  $('#overlay-root').appendChild(host);
  const input = $('input', host), list = $('.cmdk-list', host);

  function render() {
    let html = '', lastGroup = '';
    filtered.forEach((it, i) => {
      if (it.group !== lastGroup) { html += `<div class="cmdk-group">${it.group}</div>`; lastGroup = it.group; }
      html += `<button class="cmdk-item ${i === sel ? 'sel' : ''}" data-i="${i}">${icon(it.ico)}<span>${esc(it.label)}</span>${it.hint ? `<span class="cmdk-hint">${esc(it.hint)}</span>` : ''}</button>`;
    });
    list.innerHTML = html || `<div class="empty" style="padding:32px"><p class="muted">No results</p></div>`;
    const s = $('.cmdk-item.sel', list); if (s) s.scrollIntoView({ block: 'nearest' });
  }
  function go(it) {
    closeOverlay(host);
    if (it.act === 'logout') logout();
    else if (it.act === 'new-project') { navigate('#/app/projects'); setTimeout(() => newProjectModal(), 250); }
    else if (it.to) navigate(it.to);
  }
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    filtered = q ? CMDK_ITEMS.filter(it => it.label.toLowerCase().includes(q)) : CMDK_ITEMS;
    sel = 0; render();
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, filtered.length - 1); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); }
    else if (e.key === 'Enter' && filtered[sel]) go(filtered[sel]);
    else if (e.key === 'Escape') closeOverlay(host);
  });
  list.addEventListener('click', e => {
    const b = e.target.closest('.cmdk-item');
    if (b) go(filtered[+b.dataset.i]);
  });
  render();
  setTimeout(() => input.focus(), 30);
}
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmdk(); }
});

/* ============================================================
   Charts — SVG, thin marks, hover tooltips
   Series colors validated on the #111111 surface.
   ============================================================ */
let chartTip = null;
function getTip() {
  if (!chartTip) { chartTip = document.createElement('div'); chartTip.className = 'chart-tip'; document.body.appendChild(chartTip); }
  return chartTip;
}
function showTip(html, x, y) {
  const t = getTip(); t.innerHTML = html; t.style.opacity = '1';
  const w = t.offsetWidth, h = t.offsetHeight;
  t.style.left = Math.min(x + 14, window.innerWidth - w - 12) + 'px';
  t.style.top = Math.max(8, y - h - 14) + 'px';
}
function hideTip() { if (chartTip) chartTip.style.opacity = '0'; }

/* Multi-series line/area chart with crosshair tooltip */
function lineChart(el, cfg) {
  const W = 720, H = 260, padL = 40, padR = 14, padT = 14, padB = 28;
  const iw = W - padL - padR, ih = H - padT - padB;
  const labels = cfg.labels, series = cfg.series;
  const max = Math.max(...series.flatMap(s => s.data)) * 1.15;
  const px = i => padL + (i / (labels.length - 1)) * iw;
  const py = v => padT + ih - (v / max) * ih;

  function path(data, close) {
    let d = '';
    data.forEach((v, i) => {
      const x = px(i), y = py(v);
      if (i === 0) d += `M${x},${y}`;
      else {
        const x0 = px(i - 1), y0 = py(data[i - 1]);
        const cx = (x0 + x) / 2;
        d += ` C${cx},${y0} ${cx},${y} ${x},${y}`;
      }
    });
    if (close) d += ` L${px(data.length - 1)},${py(0)} L${px(0)},${py(0)} Z`;
    return d;
  }

  const ticks = 4;
  let grid = '', yLabels = '';
  for (let i = 0; i <= ticks; i++) {
    const v = (max / ticks) * i, y = py(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-width="1"/>`;
    yLabels += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" font-size="10" fill="var(--text-muted)">${Math.round(v)}</text>`;
  }
  let xLabels = '';
  const step = Math.ceil(labels.length / 7);
  labels.forEach((l, i) => {
    if (i % step === 0) xLabels += `<text x="${px(i)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${l}</text>`;
  });

  const gradId = 'lg' + Math.floor(px(1) * 97);
  let body = `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${series[0].color}" stop-opacity=".28"/>
      <stop offset="1" stop-color="${series[0].color}" stop-opacity="0"/>
    </linearGradient></defs>${grid}${yLabels}${xLabels}
    <line x1="${padL}" y1="${py(0)}" x2="${W - padR}" y2="${py(0)}" stroke="var(--chart-axis)" stroke-width="1"/>
    <path d="${path(series[0].data, true)}" fill="url(#${gradId})"/>`;
  series.forEach(s => {
    body += `<path d="${path(s.data)}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round"/>`;
  });
  body += `<line class="js-cross" x1="0" y1="${padT}" x2="0" y2="${padT + ih}" stroke="#3a3a3a" stroke-width="1" stroke-dasharray="3 3" style="opacity:0"/>`;
  series.forEach((s, si) => {
    body += `<circle class="js-dot" data-s="${si}" r="4" fill="${s.color}" stroke="var(--surface)" stroke-width="2" style="opacity:0"/>`;
  });

  el.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" role="img" aria-label="${esc(cfg.aria || 'Line chart')}">${body}</svg>`;
  const svg = $('svg', el);
  svg.addEventListener('mousemove', e => {
    const r = svg.getBoundingClientRect();
    const sx = (e.clientX - r.left) / r.width * W;
    let i = Math.round((sx - padL) / iw * (labels.length - 1));
    i = Math.max(0, Math.min(labels.length - 1, i));
    const cx = px(i);
    $('.js-cross', svg).setAttribute('x1', cx);
    $('.js-cross', svg).setAttribute('x2', cx);
    $('.js-cross', svg).style.opacity = '1';
    $$('.js-dot', svg).forEach(d => {
      const s = series[+d.dataset.s];
      d.setAttribute('cx', cx); d.setAttribute('cy', py(s.data[i])); d.style.opacity = '1';
    });
    let rows = series.map(s => `<div class="row" style="gap:7px"><i style="background:${s.color}"></i>${esc(s.name)} · <b style="color:var(--text-primary)">${s.data[i]}</b></div>`).join('');
    showTip(`<b>${esc(labels[i])}</b>${rows}`, e.clientX, e.clientY);
  });
  svg.addEventListener('mouseleave', () => {
    hideTip();
    $('.js-cross', svg).style.opacity = '0';
    $$('.js-dot', svg).forEach(d => d.style.opacity = '0');
  });
}

/* Vertical bar chart — single hue, rounded data-ends, per-bar tooltip */
function barChart(el, cfg) {
  const W = 440, H = 250, padL = 38, padR = 10, padT = 14, padB = 30;
  const iw = W - padL - padR, ih = H - padT - padB;
  const data = cfg.data;
  const max = Math.max(...data.map(d => d.value)) * 1.15;
  const n = data.length;
  const slot = iw / n, bw = Math.min(52, slot * 0.5);

  const ticks = 4;
  let grid = '', yLabels = '';
  for (let i = 0; i <= ticks; i++) {
    const v = (max / ticks) * i, y = padT + ih - (v / max) * ih;
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-width="1"/>`;
    yLabels += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" font-size="10" fill="var(--text-muted)">${Math.round(v)}</text>`;
  }
  let bars = '', xLabels = '';
  data.forEach((d, i) => {
    const h = (d.value / max) * ih;
    const x = padL + slot * i + (slot - bw) / 2;
    const y = padT + ih - h;
    bars += `<path class="js-bar" data-i="${i}" d="M${x},${y + 4} q0,-4 4,-4 h${bw - 8} q4,0 4,4 v${Math.max(0, h - 4)} h${-bw} Z" fill="${cfg.color}"/>`;
    xLabels += `<text x="${x + bw / 2}" y="${H - 9}" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">${esc(d.label)}</text>`;
  });

  el.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" role="img" aria-label="${esc(cfg.aria || 'Bar chart')}">
    ${grid}${yLabels}
    <line x1="${padL}" y1="${padT + ih}" x2="${W - padR}" y2="${padT + ih}" stroke="var(--chart-axis)" stroke-width="1"/>
    ${bars}${xLabels}</svg>`;
  const svg = $('svg', el);
  svg.addEventListener('mousemove', e => {
    const b = e.target.closest('.js-bar');
    if (!b) { hideTip(); $$('.js-bar', svg).forEach(x => x.style.opacity = '1'); return; }
    $$('.js-bar', svg).forEach(x => x.style.opacity = x === b ? '1' : '.45');
    const d = data[+b.dataset.i];
    showTip(`<b>${esc(d.label)} Studio</b><div class="row" style="gap:7px"><i style="background:${cfg.color}"></i>${d.value} credits</div>`, e.clientX, e.clientY);
  });
  svg.addEventListener('mouseleave', () => { hideTip(); $$('.js-bar', svg).forEach(x => x.style.opacity = '1'); });
}

/* Radar/spider chart — N axes, multiple overlaid series (values 0-100) */
function radarChart(el, cfg) {
  const size = 320, cx = size / 2, cy = size / 2, r = size / 2 - 46;
  const axes = cfg.axes, n = axes.length;
  const angle = i => -Math.PI / 2 + (i / n) * Math.PI * 2;
  const pt = (i, v) => [cx + Math.cos(angle(i)) * r * (v / 100), cy + Math.sin(angle(i)) * r * (v / 100)];

  let rings = '';
  [.25, .5, .75, 1].forEach(f => {
    const pts = axes.map((_, i) => pt(i, f * 100).join(',')).join(' ');
    rings += `<polygon points="${pts}" fill="none" stroke="var(--chart-grid)" stroke-width="1"/>`;
  });
  let spokes = '', labels = '';
  axes.forEach((a, i) => {
    const [x, y] = pt(i, 100);
    spokes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--chart-axis)" stroke-width="1"/>`;
    const [lx, ly] = pt(i, 118);
    labels += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="10.5" fill="var(--text-muted)">${esc(a)}</text>`;
  });
  let shapes = '';
  cfg.series.forEach(s => {
    const pts = s.values.map((v, i) => pt(i, v).join(',')).join(' ');
    shapes += `<polygon points="${pts}" fill="${s.color}" fill-opacity=".14" stroke="${s.color}" stroke-width="2"/>`;
    s.values.forEach((v, i) => {
      const [x, y] = pt(i, v);
      shapes += `<circle cx="${x}" cy="${y}" r="3" fill="${s.color}"/>`;
    });
  });

  el.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:auto;overflow:visible" role="img" aria-label="${esc(cfg.aria || 'Radar chart')}">${rings}${spokes}${shapes}${labels}</svg>`;
}
