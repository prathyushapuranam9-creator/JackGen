/* ============================================================
   Jacksfield — Router + App shell
   Hash routing: #/landing (public) · #/app/<page> (shell)
   ============================================================ */

const ROUTES = {
  '': 'splash',
  'landing': 'landing',
  'login': 'login',
  'register': 'register',
  'forgot': 'forgot',
  'verify': 'verify',
  'onboarding': 'onboarding',
  'success': 'success',
  '404': 'notFound',
  'app/dashboard': 'dashboard',
  'app/workspace': 'workspace',
  'app/image': 'image',
  'app/video': 'video',
  'app/audio': 'audio',
  'app/chat': 'chat',
  'app/projects': 'projects',
  'app/assets': 'assets',
  'app/templates': 'templates',
  'app/models': 'models',
  'app/community': 'community',
  'app/notifications': 'notifications',
  'app/billing': 'billing',
  'app/settings': 'settings',
  'app/help': 'help',
  'app/profile': 'profile',
  'app/search': 'search',
  'app/admin': 'admin',
};

const SIDE_NAV = [
  { group: 'Overview' },
  { label: 'Dashboard',    ico: 'home',     to: '#/app/dashboard' },
  { label: 'AI Workspace', ico: 'sparkles', to: '#/app/workspace' },
  { group: 'Create' },
  { label: 'Image Studio', ico: 'image',  to: '#/app/image' },
  { label: 'Video Studio', ico: 'video',  to: '#/app/video' },
  { label: 'Audio Studio', ico: 'music',  to: '#/app/audio' },
  { label: 'Chat Assistant', ico: 'chat', to: '#/app/chat' },
  { group: 'Manage' },
  { label: 'Projects',     ico: 'folder', to: '#/app/projects' },
  { label: 'Asset Library',ico: 'layers', to: '#/app/assets' },
  { label: 'Templates',    ico: 'layout', to: '#/app/templates' },
  { label: 'AI Models',    ico: 'cpu',    to: '#/app/models' },
  { group: 'Explore' },
  { label: 'Community',    ico: 'users',  to: '#/app/community' },
  { label: 'Admin Panel',  ico: 'shield', to: '#/app/admin' },
  { group: 'Account' },
  { label: 'Billing',      ico: 'card',     to: '#/app/billing' },
  { label: 'Settings',     ico: 'settings', to: '#/app/settings' },
  { label: 'Help Center',  ico: 'help',     to: '#/app/help' },
];

function navigate(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

function logout() {
  State.authed = false; State.save();
  toast('Signed out', 'See you soon, Jordan.', 'info');
  navigate('#/landing');
}

/* ---------- App shell ---------- */
function shellHtml(page, current) {
  const unread = DB.notifications.filter(n => n.unread).length;
  const pct = Math.round(DB.user.credits / DB.user.creditsMax * 100);
  const links = SIDE_NAV.map(it => it.group
    ? `<div class="side-group">${it.group}</div>`
    : `<a class="side-link ${it.to === '#/' + current ? 'active' : ''}" href="${it.to}">${icon(it.ico)}${it.label}${it.label === 'Chat Assistant' ? '<span class="badge badge-cyan">AI</span>' : ''}</a>`
  ).join('');

  return `
  <div class="shell">
    <aside class="sidebar js-sidebar">
      <a href="#/app/dashboard" style="padding:4px 10px 10px">${LOGO}</a>
      ${links}
      <div class="side-credits">
        <div class="row-between small mb-2"><span class="muted">Credits</span>
          <b class="mono"><span class="js-credits-num">${DB.user.credits.toLocaleString()}</span></b></div>
        <div class="progress mb-2"><i class="js-credits-bar" style="width:${pct}%"></i></div>
        <a class="btn btn-outline btn-sm btn-block" href="#/app/billing">${icon('zap')} Get more</a>
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <button class="btn btn-icon btn-ghost menu-toggle js-burger">${icon('menu')}</button>
        <div class="crumbs">
          <a href="#/app/dashboard">Jacksfield</a>${icon('chevronRight')}<span style="color:var(--text-primary)">${Pages[ROUTES[current]].title || ''}</span>
        </div>
        <span style="flex:1"></span>
        <button class="search-trigger js-search-trigger">${icon('search')}<span>Search anything…</span><span class="kbd">Ctrl K</span></button>
        <button class="btn btn-icon btn-ghost js-bell" style="position:relative" data-tip="Notifications">${icon('bell')}${unread ? '<span class="notif-dot js-notif-dot"></span>' : ''}</button>
        <button class="avatar js-avatar" style="cursor:pointer" aria-label="Account menu">${DB.user.initials}</button>
      </header>
      <main class="content"><div class="page js-page"></div></main>
    </div>
  </div>`;
}

/* ---------- Router ---------- */
let currentPath = null;
function route() {
  const raw = location.hash.replace(/^#\//, '').split('?')[0].replace(/\/$/, '');
  let key = ROUTES.hasOwnProperty(raw) ? raw : '404';

  /* auth guard: app pages require sign-in */
  if (key.startsWith('app/') && !State.authed) {
    location.hash = '#/login';
    return;
  }

  const page = Pages[ROUTES[key]];
  const root = document.getElementById('root');
  currentPath = key;

  if (page.layout === 'bare') {
    root.innerHTML = `<div class="page">${page.render()}</div>`;
    if (page.mount) page.mount(root);
  } else {
    root.innerHTML = shellHtml(page, key);
    const target = root.querySelector('.js-page');
    target.innerHTML = page.render();
    if (page.mount) page.mount(target);
    wireShell(root);
  }
  window.scrollTo(0, 0);
  document.title = (page.title ? page.title + ' · ' : '') + 'Jacksfield';
}

function wireShell(root) {
  $('.js-search-trigger', root).addEventListener('click', openCmdk);
  $('.js-burger', root).addEventListener('click', e => {
    e.stopPropagation();
    $('.js-sidebar', root).classList.toggle('open');
  });
  document.addEventListener('click', e => {
    const sb = $('.js-sidebar', root);
    if (sb && sb.classList.contains('open') && !e.target.closest('.js-sidebar') && !e.target.closest('.js-burger')) sb.classList.remove('open');
  });

  attachMenu($('.js-bell', root), `
    ${DB.notifications.slice(0, 3).map(n => `
      <button data-act="open" style="align-items:flex-start">${icon(n.kind === 'success' ? 'check' : n.kind === 'comment' ? 'message' : 'bell')}
        <span style="flex:1;min-width:0"><b style="display:block;font-size:12.5px;color:var(--text-primary)">${esc(n.title)}</b>
        <span style="font-size:11.5px;color:var(--text-muted);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:220px">${esc(n.body)}</span></span></button>`).join('')}
    <hr><button data-act="all">${icon('bell')} View all notifications</button>`,
    () => navigate('#/app/notifications'));

  attachMenu($('.js-avatar', root), `
    <div style="padding:10px 12px 8px"><b style="font-size:13.5px">${esc(DB.user.name)}</b>
      <span style="display:block;font-size:11.5px;color:var(--text-muted)">${esc(DB.user.email)} · ${DB.user.plan}</span></div>
    <hr>
    <button data-act="profile">${icon('user')} Profile</button>
    <button data-act="settings">${icon('settings')} Settings</button>
    <button data-act="billing">${icon('card')} Billing</button>
    <hr>
    <button data-act="logout" class="danger">${icon('logout')} Sign out</button>`,
    act => {
      if (act === 'logout') logout();
      else navigate('#/app/' + act);
    });
}

window.addEventListener('hashchange', route);
route();
