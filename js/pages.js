/* ============================================================
   Jackgen — Pages
   Each page: { render() -> html, mount(root) -> wire events }
   ============================================================ */

const Pages = {};

/* ---------- Shared bits ---------- */
const LOGO = `<span class="logo"><span class="logo-mark">J</span><span>JACK&nbsp;GEN</span></span>`;

function pageHead(title, sub, actionsHtml) {
  return `<div class="page-head">
    <div><h1 class="h1">${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>
    ${actionsHtml ? `<div class="row wrap">${actionsHtml}</div>` : ''}
  </div>`;
}

function newProjectModal() {
  const host = modal(`
    <h3 class="h3 mb-4">Create a new project</h3>
    <div class="field"><label>Project name</label><input class="input" placeholder="e.g. Autumn Campaign" autofocus></div>
    <div class="field"><label>Type</label>
      <select class="select"><option>Campaign</option><option>Images</option><option>Video</option><option>Audio</option><option>Documents</option><option>Web</option></select></div>
    <div class="field"><label>Description <span class="muted">(optional)</span></label>
      <textarea class="textarea" placeholder="What are you creating?"></textarea></div>
    <div class="row" style="justify-content:flex-end;margin-top:8px">
      <button class="btn btn-ghost js-close">Cancel</button>
      <button class="btn btn-primary js-create">${icon('plus')} Create project</button>
    </div>`);
  $('.js-create', host).addEventListener('click', () => {
    const name = $('input', host).value.trim() || 'Untitled project';
    closeOverlay(host);
    toast('Project created', `"${name}" is ready in your workspace.`);
  });
}

function inviteModal() {
  const host = modal(`
    <h3 class="h3 mb-2">Invite your team</h3>
    <p class="text-2 small" style="margin-bottom:18px">Teammates get access to shared projects and the asset library.</p>
    <div class="field"><label>Email addresses</label><input class="input" placeholder="name@company.com, name2@company.com" autofocus></div>
    <div class="field"><label>Role</label><select class="select"><option>Editor — can create and edit</option><option>Viewer — can view and comment</option><option>Admin — full access</option></select></div>
    <div class="row" style="justify-content:flex-end;margin-top:8px">
      <button class="btn btn-ghost js-close">Cancel</button>
      <button class="btn btn-primary js-send">${icon('send')} Send invites</button>
    </div>`);
  $('.js-send', host).addEventListener('click', () => { closeOverlay(host); toast('Invites sent', 'Your teammates will receive an email shortly.'); });
}

function assetDrawer(asset) {
  const host = drawer(`
    <div class="row-between mb-4">
      <h3 class="h3">Asset details</h3>
      <button class="btn btn-icon btn-ghost js-close">${icon('x')}</button>
    </div>
    <div class="thumb thumb-wide mb-4" style="cursor:default">
      ${asset.vid
        ? `<video class="thumb-bg" src="${asset.vid}" autoplay muted loop playsinline controls style="width:100%;height:100%;object-fit:cover"></video>`
        : asset.img
        ? `<img class="thumb-bg" src="${asset.img}" alt="${esc(asset.name)}" style="width:100%;height:100%;object-fit:cover">`
        : `<div class="thumb-bg" style="${thumbBg(asset.seed)}"></div>`}
      ${asset.kind !== 'image' && !asset.vid && !asset.aud ? `<span class="play-badge">${icon('play')}</span>` : ''}
      ${asset.dur ? `<span class="dur-badge">${asset.dur}</span>` : ''}
    </div>
    ${asset.aud ? `<audio src="${asset.aud}" controls style="width:100%;margin-bottom:16px"></audio>` : ''}
    <h4 class="h4">${esc(asset.name)}</h4>
    <p class="muted small mb-4">Generated with ${asset.kind === 'image' ? 'GPT Image 2' : asset.kind === 'video' ? 'Veo 3.1' : 'ElevenLabs v3'} · ${esc(asset.created)}</p>
    <div class="col" style="gap:0">
      ${[['Type', asset.kind[0].toUpperCase() + asset.kind.slice(1)], ['File size', asset.size], ['Resolution', asset.kind === 'audio' ? '48 kHz stereo' : '3840 × 2160'], ['License', 'Commercial (Pro)'], ['Project', 'Nebula Brand Launch']]
        .map(([k, v]) => `<div class="row-between" style="padding:11px 0;border-bottom:1px solid var(--border-soft)"><span class="muted small">${k}</span><span class="small">${esc(v)}</span></div>`).join('')}
    </div>
    <div class="row mt-5">
      <button class="btn btn-primary btn-block js-dl">${icon('download')} Download</button>
      <button class="btn btn-outline btn-icon js-share" data-tip="Copy share link">${icon('external')}</button>
      <button class="btn btn-outline btn-icon js-del" data-tip="Delete">${icon('trash')}</button>
    </div>`);
  $('.js-dl', host).addEventListener('click', () => toast('Download started', `${asset.name} · ${asset.size}`));
  $('.js-share', host).addEventListener('click', () => toast('Link copied', 'Share link copied to clipboard.', 'info'));
  $('.js-del', host).addEventListener('click', () => {
    closeOverlay(host);
    confirmDialog('Delete asset?', `"${asset.name}" will be moved to trash for 30 days.`, 'Delete', () => toast('Asset deleted', 'You can restore it from trash.', 'info'), true);
  });
}

function assetTile(a) {
  return `<div class="thumb js-asset" data-id="${a.id}">
    ${a.vid
      ? `<video class="thumb-bg" src="${a.vid}" autoplay muted loop playsinline style="width:100%;height:100%;object-fit:cover"></video>`
      : a.img
      ? `<img class="thumb-bg" src="${a.img}" alt="${esc(a.name)}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`
      : `<div class="thumb-bg" style="${thumbBg(a.seed)}"></div>`}
    ${a.kind !== 'image' && !a.vid && !a.aud ? `<span class="play-badge">${icon('play')}</span>` : ''}
    ${a.dur ? `<span class="dur-badge">${a.dur}</span>` : ''}
    <div class="thumb-overlay"><b>${esc(a.name)}</b><span>${esc(a.created)} · ${esc(a.size)}</span></div>
    ${a.aud ? `<audio src="${a.aud}" controls preload="metadata" onclick="event.stopPropagation()" style="position:absolute;left:8px;right:8px;bottom:8px;width:calc(100% - 16px);z-index:3"></audio>` : ''}
  </div>`;
}
function wireAssetTiles(root) {
  $$('.js-asset', root).forEach(t => t.addEventListener('click', () => {
    const a = DB.assets.find(x => x.id === t.dataset.id);
    if (a) assetDrawer(a);
  }));
}

/* ============================================================
   1 · SPLASH
   ============================================================ */
Pages.splash = {
  layout: 'bare',
  render: () => `
    <div class="splash">
      <div class="splash-mark">J</div>
      <h1 class="h2" style="letter-spacing:.2em;font-weight:800">JACK&nbsp;GEN</h1>
      <div class="progress"><i style="width:0%"></i></div>
    </div>`,
  mount(root) {
    const bar = $('.progress i', root);
    setTimeout(() => bar.style.width = '100%', 60);
    setTimeout(() => navigate(State.authed ? '#/app/dashboard' : '#/landing'), 1700);
  },
};

/* ============================================================
   2 · LANDING — Immersive AI Command Center experience
   ============================================================ */
const LAND_TINTS = { cyan: ['rgba(6,182,212,.14)', '#67e8f9'], purple: ['rgba(139,92,246,.14)', '#c4b5fd'], pink: ['rgba(236,72,153,.12)', '#f9a8d4'], indigo: ['rgba(79,70,229,.14)', '#a5b4fc'] };

const REASON_STEPS = [
  ['sparkles', 'Understand'], ['layout', 'Plan'], ['chat', 'Reason'], ['grid', 'Compose'],
  ['wand', 'Light'], ['image', 'Render'], ['film', 'Video'], ['upload', 'Export'],
];

const CC_PROMPTS = [
  'A chrome falcon soaring through a neon canyon at dusk, cinematic lighting, 8K',
  'Minimalist perfume bottle on wet marble, studio softbox — product shot',
  'Aerial drone push through fog over a glass skyscraper at sunrise',
  '10s brand teaser, camera orbiting a floating logo, deep bass swell',
];

const TREND_MODELS = [
  { name: 'FLUX.2 Pro / Kontext', by: 'Black Forest Labs', cat: 'Image', tint: 'cyan', trending: true, score: 97, speed: 88, quality: 98, cost: 74,
    caps: ['Native 4K', 'Precise edits', 'Style lock'], prompt: 'Vintage keys — editorial still life, softbox light', media: ['img', 'assets/showcase-1.jpg'] },
  { name: 'Veo 3.1', by: 'Google DeepMind', cat: 'Video', tint: 'purple', trending: true, score: 95, speed: 76, quality: 96, cost: 61,
    caps: ['Camera control', 'Native audio', '1080p export'], prompt: 'Deep sea motion loop, bioluminescent particles', media: ['video', 'assets/showcase-loop.mp4'] },
  { name: 'Seedream 5.0 Pro', by: 'ByteDance', cat: 'Image', tint: 'pink', trending: false, score: 93, speed: 91, quality: 94, cost: 82,
    caps: ['Golden-hour realism', 'Fast draft mode'], prompt: 'Golden hour drive — editorial automotive', media: ['img', 'assets/showcase-2.jpg'] },
  { name: 'Claude Sonnet 5', by: 'Anthropic', cat: 'Reasoning', tint: 'indigo', trending: true, score: 96, speed: 82, quality: 97, cost: 70,
    caps: ['Long context', 'Prompt planning', 'Agentic'], prompt: 'Plan a 6-shot brand launch storyboard', media: ['img', 'assets/studio-1.jpg'] },
  { name: 'Kling 3.0 Omni', by: 'Kuaishou', cat: 'Video', tint: 'purple', trending: false, score: 90, speed: 80, quality: 91, cost: 85,
    caps: ['Multi-shot', 'Lip sync'], prompt: 'Cinematic launch teaser, orbiting camera', media: ['video', 'assets/video-2.mp4'] },
  { name: 'ElevenLabs v3', by: 'ElevenLabs', cat: 'Audio', tint: 'cyan', trending: false, score: 94, speed: 95, quality: 93, cost: 88,
    caps: ['40+ languages', 'Voice cloning'], prompt: 'Warm narrator VO — podcast intro', media: ['img', 'assets/studio-4.jpg'] },
];

const PIPELINE_STAGES = [
  ['edit', 'Prompt', 'Describe the outcome — style, mood, format — in plain language.'],
  ['layout', 'Planning', 'The JACK AI Director breaks the brief into shots, assets and the best-fit models.'],
  ['chat', 'Reasoning', 'Composition, lighting and narrative logic are worked out before a single pixel renders.'],
  ['image', 'Image Gen', 'Stills render in parallel across multiple frontier image models.'],
  ['film', 'Video Gen', 'Approved stills are animated with camera moves and consistent motion.'],
  ['wand', 'Upscale & Edit', '4K upscaling, inpainting and color grading refine every frame.'],
  ['mic', 'Voice & Music', 'Narration, dialogue and a scored soundtrack are added automatically.'],
  ['upload', 'Publish', 'Export straight to your library, site or ad platform.'],
];

const LAND_METRICS = [
  { label: 'Images generated', value: 482600000 },
  { label: 'Videos created', value: 38400000 },
  { label: 'Countries active', value: 172 },
  { label: 'Frontier models', value: 46 },
  { label: 'Daily creators', value: 240000 },
  { label: 'Platform uptime', value: 99.98, decimals: 2, suffix: '%' },
];

const FEED_ITEMS = [
  ['img', 'assets/studio-1.jpg', 'Reef nebula — orbital shot', 'FLUX.2 Pro · 4K'],
  ['img', 'assets/tpl-a.jpg', 'Cinematic teaser key art', 'Ideogram 4.0 · Poster'],
  ['video', 'assets/video-1.mp4', 'Deep sea drift — 1080p loop', 'Veo 3.1 · 10s'],
  ['img', 'assets/studio-2.jpg', 'Fjord overlook — matte study', 'Seedream 5.0 Pro'],
  ['img', 'assets/tpl-f.jpg', '3D gradient poster series', 'Recraft V4.1'],
  ['img', 'assets/studio-3.jpg', 'Emerald falls concept', 'GPT Image 2'],
  ['video', 'assets/video-2.mp4', 'Brand launch teaser', 'Kling 3.0 Omni'],
  ['img', 'assets/tpl-c.jpg', 'SaaS pitch deck cover', 'Claude Sonnet 5'],
];

const ENTERPRISE_FEATURES = [
  ['shield', 'Private AI & VPC'], ['lock', 'SSO & role management'], ['layers', 'Fine-tuning & RAG'],
  ['cpu', 'Elastic GPU scaling'], ['fileText', 'Full audit logs'], ['check', 'SOC 2 Type II'],
  ['globe', 'GDPR & data residency'], ['heart', 'HIPAA-ready workflows'],
];

const GPU_NODES = [
  { x: 7, y: 50, ico: 'send', label: 'Prompt Gateway', sub: 'API in' },
  { x: 30, y: 18, ico: 'cpu', label: 'GPU Cluster A', sub: '2,048 × H200' },
  { x: 30, y: 82, ico: 'cpu', label: 'GPU Cluster B', sub: '1,536 × H200' },
  { x: 53, y: 50, ico: 'sparkles', label: 'Inference Router', sub: 'Model orchestration' },
  { x: 76, y: 18, ico: 'clock', label: 'Render Queue', sub: 'Avg wait 6s' },
  { x: 76, y: 82, ico: 'layers', label: 'Asset Storage', sub: 'Multi-region' },
  { x: 95, y: 50, ico: 'download', label: 'Your Output', sub: 'Streamed to you' },
];
const GPU_LINKS = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]];

const HOTSPOTS = [{ x: 18, y: 38 }, { x: 30, y: 64 }, { x: 47, y: 28 }, { x: 52, y: 58 }, { x: 68, y: 38 }, { x: 80, y: 62 }, { x: 90, y: 30 }];
const COUNTRIES = ['🇺🇸 United States', '🇬🇧 United Kingdom', '🇮🇳 India', '🇯🇵 Japan', '🇩🇪 Germany', '🇧🇷 Brazil', '🇦🇺 Australia', '🇰🇷 South Korea', '🇫🇷 France', '🇨🇦 Canada', '🇸🇬 Singapore', '🇦🇪 UAE'];

function abbrNum(n, decimals) {
  if (decimals) return n.toFixed(decimals);
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return String(Math.round(n));
}

Pages.landing = {
  layout: 'bare',
  render: () => {
    const feats = [
      ['image', 'cyan', 'Image Studio', 'Photoreal renders, illustrations and brand art with JG Vision XL — native 4K, precise prompt control.'],
      ['video', 'purple', 'Video Studio', 'Direct camera moves and consistent motion from a text prompt. 1080p export in minutes.'],
      ['music', 'pink', 'Audio Studio', 'Voices in 40+ languages and original music scored to your mood, tempo and reference.'],
      ['fileText', 'indigo', 'Docs & Decks', 'Long-form writing, pitch decks and brand guidelines that keep your voice.'],
      ['code', 'cyan', 'Code & Web', 'Production-grade sites and components scaffolded by JG Code, framework-aware.'],
      ['users', 'purple', 'Built for teams', 'Shared libraries, roles, comments and approvals — one workspace for the whole studio.'],
    ];

    const feedCard = ([kind, src, t, sub]) => `
      <div class="feed-card">
        ${kind === 'video'
          ? `<video src="${src}" autoplay muted loop playsinline></video>`
          : `<img src="${src}" alt="${esc(t)}" loading="lazy">`}
        <div class="feed-actions">
          <button class="js-feed-like" data-tip="Like">${icon('heart', 14)}</button>
          <button class="js-feed-dl" data-tip="Download">${icon('download', 14)}</button>
          <button class="js-feed-remix" data-tip="Remix">${icon('refresh', 14)}</button>
        </div>
        <div class="feed-overlay"><b>${esc(t)}</b><span>${esc(sub)}</span></div>
      </div>`;

    return `
    <header class="land-nav">
      ${LOGO}
      <nav>
        <a class="js-anchor" href="#l-features">Features</a>
        <a class="js-anchor" href="#l-models">Models</a>
        <a class="js-anchor" href="#l-showcase">Showcase</a>
        <a class="js-anchor" href="#l-enterprise">Enterprise</a>
        <a href="#/app/help">Docs</a>
      </nav>
      <div class="row" style="gap:8px">
        <a class="btn btn-ghost" href="#/login">Sign in</a>
        <a class="btn btn-primary" href="#/register">Get started ${icon('arrowRight')}</a>
      </div>
    </header>

    <section class="hero page">
      <span class="badge badge-purple">${icon('zap')} Introducing JG Motion v2.0 — camera control is here</span>
      <h1 class="display">Create anything.<br><span class="grad-text">One AI workspace.</span></h1>
      <p class="lede">Jackgen turns a single prompt into images, films, music, documents and websites — with studio-grade control and a library that keeps your whole team in sync.</p>
      <div class="row" style="justify-content:center;gap:12px;flex-wrap:wrap">
        <a class="btn btn-primary btn-lg" href="#/register">Start creating free ${icon('arrowRight')}</a>
        <a class="btn btn-outline btn-lg" href="#/login">${icon('play')} Watch it work</a>
      </div>
      <p class="muted small" style="margin-top:18px">No credit card required · 200 free credits monthly</p>
    </section>

    <!-- ============ AI Command Center ============ -->
    <section class="cc">
      <div class="glass cc-card">
        <div class="cc-top">
          <div class="cc-dots"><i></i><i></i><i></i></div>
          <b>JACK AI Command Center</b>
          <span style="flex:1"></span>
          <span class="cc-live"><i></i>Live</span>
        </div>
        <div class="cc-body">
          <div class="cc-left">
            <span class="tiny" style="color:var(--text-muted)">Prompt</span>
            <div class="cc-prompt-box" style="margin-top:8px"><span class="js-cc-prompt"></span><span class="cc-cursor"></span></div>
            <div class="cc-chiprow">
              <span class="chip active">${icon('wand', 13)} Cinematic</span>
              <span class="chip">${icon('image', 13)} Golden hour</span>
              <span class="chip">${icon('film', 13)} Camera orbit</span>
              <span class="chip">${icon('sparkles', 13)} Hyper-real</span>
            </div>
            <div class="cc-ctrl-grid">
              <div class="cc-ctrl"><label>Model</label><div class="seg"><button class="active">Auto</button><button>FLUX.2</button><button>Veo 3.1</button></div></div>
              <div class="cc-ctrl"><label>Aspect ratio</label><div class="seg"><button>1:1</button><button class="active">16:9</button><button>9:16</button></div></div>
              <div class="cc-ctrl"><label>Creativity — 72%</label><input type="range" class="range" value="72" style="--rv:72%" tabindex="-1"></div>
              <div class="cc-ctrl"><label>Quality</label><div class="seg"><button>Draft</button><button class="active">Standard</button><button>Ultra</button></div></div>
            </div>
            <div class="row" style="gap:10px;margin-top:16px">
              <span class="cc-seed">${icon('cpu', 14)} Seed 88214</span>
              <span class="cc-seed">${icon('layers', 14)} Batch of 4</span>
            </div>
            <div class="cc-recent">
              ${['studio-1', 'studio-2', 'studio-3', 'studio-4', 'tpl-a', 'tpl-b'].map(s => `<div class="thumb"><img class="thumb-bg" src="assets/${s}.jpg" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>`).join('')}
            </div>
          </div>
          <div class="cc-right">
            <span class="tiny" style="color:var(--text-muted)">AI reasoning</span>
            <div class="reason-graph" style="margin-top:16px">
              <div class="reason-track"><div class="reason-pulse"></div></div>
              <div class="reason-nodes">${REASON_STEPS.map(([ic, l]) => `<div class="reason-node"><i>${icon(ic)}</i><span>${l}</span></div>`).join('')}</div>
            </div>
            <div class="cc-bars">
              <div class="cc-bar-row"><div class="row-between"><span>Image rendering</span><b class="js-img-pct">—</b></div><div class="progress loop-a"><i></i></div></div>
              <div class="cc-bar-row"><div class="row-between"><span>Video timeline</span><b class="js-vid-pct">—</b></div><div class="progress loop-b"><i></i></div></div>
              <div class="cc-bar-row">
                <div class="row-between"><span>GPU utilization</span><b class="js-gpu-pct">82%</b></div>
                <div class="gpu-spark">${Array.from({ length: 18 }).map((_, i) => `<i style="animation-delay:${(i * 0.12).toFixed(2)}s"></i>`).join('')}</div>
              </div>
              <div class="row-between small" style="color:var(--text-muted)"><span>Queue position</span><b class="js-queue mono" style="color:var(--text-secondary)">#3 of 148</b></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ Floating metrics ============ -->
    <section class="metrics-strip">
      <div class="glass">
        ${LAND_METRICS.map(m => `<div class="metric-tile"><div class="metric-num js-metric" data-target="${m.value}" data-decimals="${m.decimals || 0}" data-suffix="${m.suffix || ''}">0</div><div class="metric-label">${m.label}</div></div>`).join('')}
      </div>
    </section>

    <!-- ============ Trending models ============ -->
    <section class="section" id="l-models">
      <div class="section-head">
        <span class="tiny" style="color:var(--accent-purple)">Trending now</span>
        <h2>The frontier, always current.</h2>
        <p class="text-2">The JACK AI Director routes every request across 46+ models. Here's what's leading this week.</p>
      </div>
      <div class="model-rail">
        ${TREND_MODELS.map(m => `
        <div class="card model-card js-tilt">
          <div class="model-media">
            ${m.media[0] === 'video'
              ? `<video src="${m.media[1]}" autoplay muted loop playsinline></video>`
              : `<img src="${m.media[1]}" alt="${esc(m.name)}" loading="lazy">`}
            ${m.trending ? `<span class="badge badge-pink">${icon('trendUp')} Trending</span>` : `<span class="badge badge-muted">${m.cat}</span>`}
            <span class="model-score">${icon('star')} ${m.score}</span>
          </div>
          <div class="model-body">
            <h3 class="h3" style="font-size:16px">${m.name}</h3>
            <p class="muted small" style="margin-bottom:10px">${m.by} · ${m.cat}</p>
            <div class="model-stats">
              <div class="model-stat-row"><span>Speed</span><div class="progress"><i style="width:${m.speed}%;background:${LAND_TINTS[m.tint][1]}"></i></div><b>${m.speed}</b></div>
              <div class="model-stat-row"><span>Quality</span><div class="progress"><i style="width:${m.quality}%;background:${LAND_TINTS[m.tint][1]}"></i></div><b>${m.quality}</b></div>
              <div class="model-stat-row"><span>Cost eff.</span><div class="progress"><i style="width:${m.cost}%;background:${LAND_TINTS[m.tint][1]}"></i></div><b>${m.cost}</b></div>
            </div>
            <div class="model-caps">${m.caps.map(c => `<span>${c}</span>`).join('')}</div>
            <p class="muted small" style="margin-bottom:12px;font-style:italic">"${m.prompt}"</p>
            <div class="row" style="gap:8px">
              <a class="btn btn-primary btn-sm" href="#/register" style="flex:1">${icon('zap')} Generate</a>
              <button class="btn btn-outline btn-sm js-compare">${icon('grid')} Compare</button>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </section>

    <!-- ============ Model comparison ============ -->
    <section class="section" id="l-compare">
      <div class="section-head">
        <span class="tiny" style="color:var(--accent-cyan)">Model comparison</span>
        <h2>Pick with confidence.</h2>
        <p class="text-2">A live look at how three leading image models trade off quality, speed and cost.</p>
      </div>
      <div class="card radar-panel" style="padding:clamp(20px,4vw,40px)">
        <div class="radar-legend">
          <div class="radar-legend-item"><i style="background:#22d3ee"></i><div class="col" style="gap:1px"><b>FLUX.2 Pro / Kontext</b><span>Black Forest Labs</span></div></div>
          <div class="radar-legend-item"><i style="background:#f472b6"></i><div class="col" style="gap:1px"><b>Seedream 5.0 Pro</b><span>ByteDance</span></div></div>
          <div class="radar-legend-item"><i style="background:#a78bfa"></i><div class="col" style="gap:1px"><b>GPT Image 2</b><span>OpenAI</span></div></div>
          <p class="muted small mt-4">Scored across quality, speed, creativity, editing precision, cost efficiency and enterprise readiness.</p>
        </div>
        <div class="js-radar"></div>
      </div>
    </section>

    <!-- ============ Interactive create pipeline ============ -->
    <section class="section" id="l-pipeline">
      <div class="section-head">
        <span class="tiny" style="color:var(--accent-pink)">How it works</span>
        <h2>One prompt. A full production pipeline.</h2>
        <p class="text-2">Every stage runs automatically — click any step to see what happens under the hood.</p>
      </div>
      <div class="pipeline-rail">
        ${PIPELINE_STAGES.map(([ic, t, d], i) => `<button class="pipeline-step ${i === 0 ? 'active' : ''}" data-desc="${esc(d)}" data-ico="${ic}"><i>${icon(ic)}</i><span>${t}</span></button>`).join('')}
      </div>
      <div class="card pipeline-detail">
        <div class="row" style="gap:14px;align-items:flex-start">
          <div class="feature-ico" style="margin:0;background:rgba(236,72,153,.14);color:#f9a8d4"><span class="js-pd-ico">${icon(PIPELINE_STAGES[0][0])}</span></div>
          <div><h3 class="h3 js-pd-title" style="margin-bottom:4px">${PIPELINE_STAGES[0][1]}</h3><p class="text-2 small js-pd-desc">${PIPELINE_STAGES[0][2]}</p></div>
        </div>
      </div>
    </section>

    <section class="section" id="l-features">
      <div class="section-head">
        <span class="tiny" style="color:var(--accent-cyan)">The platform</span>
        <h2>Every medium. One flow.</h2>
        <p class="text-2">Stop stitching tools together. Generate, refine and ship from a single premium workspace.</p>
      </div>
      <div class="grid grid-3 stagger">
        ${feats.map(([ic, c, t, d]) => `
          <div class="card card-hover">
            <div class="feature-ico" style="background:${LAND_TINTS[c][0]};color:${LAND_TINTS[c][1]}">${icon(ic)}</div>
            <h3 class="h3 mb-2">${t}</h3>
            <p class="text-2 small">${d}</p>
          </div>`).join('')}
      </div>
    </section>

    <!-- ============ Inspiration feed ============ -->
    <section class="section" id="l-showcase">
      <div class="section-head">
        <span class="tiny" style="color:var(--accent-purple)">Inspiration feed</span>
        <h2>Made by the community, minutes ago.</h2>
        <p class="text-2">Every card is remixable — grab the prompt, the model and the settings in one click.</p>
      </div>
      <div class="feed-grid">${FEED_ITEMS.map(feedCard).join('')}</div>
    </section>

    <!-- ============ Global creator network ============ -->
    <section class="section" id="l-global">
      <div class="card globe-panel" style="padding:clamp(24px,4vw,40px)">
        <div class="globe-stats">
          <span class="tiny" style="color:var(--accent-cyan)">Global network</span>
          <h2 style="font-size:clamp(22px,3vw,30px);margin:8px 0 18px">Creators, everywhere, right now.</h2>
          <div class="globe-stat"><b>172</b><span>Countries active today</span></div>
          <div class="globe-stat"><b>46</b><span>Models running in parallel</span></div>
          <div class="globe-stat"><b>1.3M+</b><span>Renders completed today</span></div>
        </div>
        <div class="globe-visual">
          <div class="dot-map">${HOTSPOTS.map(h => `<span class="hotspot" style="left:${h.x}%;top:${h.y}%"></span>`).join('')}</div>
          <div class="country-ticker"><div class="country-ticker-track">${COUNTRIES.concat(COUNTRIES).map(c => `<span class="chip" style="cursor:default">${c}</span>`).join('')}</div></div>
        </div>
      </div>
    </section>

    <!-- ============ GPU cloud ============ -->
    <section class="section" id="l-gpu">
      <div class="section-head">
        <span class="tiny" style="color:var(--accent-indigo)">Under the hood</span>
        <h2>A GPU cloud built for scale.</h2>
        <p class="text-2">Every request is load-balanced across a global inference mesh — sub-6-second average queue time.</p>
      </div>
      <div class="card">
        <div class="gpu-net">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            ${GPU_LINKS.map(([a, b]) => {
              const A = GPU_NODES[a], B = GPU_NODES[b];
              return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="var(--border)" stroke-width=".4"/>
                <circle r="1" fill="var(--accent-cyan)"><animateMotion dur="${2 + (a + b) % 3}s" repeatCount="indefinite" path="M${A.x},${A.y} L${B.x},${B.y}"/></circle>`;
            }).join('')}
          </svg>
          ${GPU_NODES.map(n => `<div class="gpu-node" style="left:${n.x}%;top:${n.y}%"><i>${icon(n.ico)}</i><b>${n.label}</b><span>${n.sub}</span></div>`).join('')}
        </div>
      </div>
    </section>

    <!-- ============ Enterprise ============ -->
    <section class="section" id="l-enterprise">
      <div class="section-head">
        <span class="tiny" style="color:var(--accent-indigo)">Enterprise</span>
        <h2>Built for the studio floor and the boardroom.</h2>
        <p class="text-2">Private deployment, granular controls and the compliance your legal team asks for.</p>
      </div>
      <div class="enterprise-grid">
        ${ENTERPRISE_FEATURES.map(([ic, l]) => `<div class="enterprise-item"><i>${icon(ic)}</i><span>${l}</span></div>`).join('')}
      </div>
    </section>

    <section class="section center">
      <div class="card" style="padding:clamp(32px,6vw,64px);background:linear-gradient(135deg,rgba(79,70,229,.16),rgba(236,72,153,.1)),var(--surface)">
        <h2 style="font-size:clamp(24px,3.5vw,34px)">Your next big idea is one prompt away.</h2>
        <p class="text-2 mt-2 mb-5">Join 240,000+ creators shipping with Jackgen.</p>
        <a class="btn btn-primary btn-lg" href="#/register">Create your account ${icon('arrowRight')}</a>
      </div>
    </section>

    <footer class="land-footer">
      <div class="col" style="gap:10px">${LOGO}<span>The AI creative ecosystem.<br>© 2026 Jackgen Inc.</span></div>
      <div class="row" style="gap:40px;align-items:flex-start;flex-wrap:wrap">
        <div class="col" style="gap:8px"><b class="small" style="color:var(--text-secondary)">Product</b><a class="js-anchor" href="#l-features">Features</a><a class="js-anchor" href="#l-models">Trending models</a><a href="#/app/templates">Templates</a></div>
        <div class="col" style="gap:8px"><b class="small" style="color:var(--text-secondary)">Platform</b><a class="js-anchor" href="#l-pipeline">Create pipeline</a><a class="js-anchor" href="#l-gpu">GPU cloud</a><a class="js-anchor" href="#l-enterprise">Enterprise</a></div>
        <div class="col" style="gap:8px"><b class="small" style="color:var(--text-secondary)">Company</b><a href="#/app/community">Community</a><a href="#/app/help">Help Center</a><a href="#/landing">About</a></div>
        <div class="col" style="gap:8px"><b class="small" style="color:var(--text-secondary)">Legal</b><a href="#/app/help">Privacy</a><a href="#/app/help">Terms</a><a href="#/app/help">Licenses</a></div>
      </div>
    </footer>`;
  },
  mount(root) {
    /* Typewriter prompt cycle */
    const typeEl = $('.js-cc-prompt', root);
    let pi = 0, ci = 0, deleting = false;
    (function typeTick() {
      const full = CC_PROMPTS[pi];
      if (!deleting) {
        ci++;
        typeEl.textContent = full.slice(0, ci);
        if (ci >= full.length) { deleting = true; setTimeout(typeTick, 1900); return; }
      } else {
        ci--;
        typeEl.textContent = full.slice(0, ci);
        if (ci <= 0) { deleting = false; pi = (pi + 1) % CC_PROMPTS.length; }
      }
      setTimeout(typeTick, deleting ? 20 : 36);
    })();

    /* Reasoning graph — sequential glow */
    const rNodes = $$('.reason-node', root);
    let rni = 0;
    if (rNodes.length) {
      rNodes[0].classList.add('active');
      setInterval(() => {
        rNodes[rni].classList.remove('active');
        rni = (rni + 1) % rNodes.length;
        rNodes[rni].classList.add('active');
      }, 900);
    }

    /* Live-ish console numbers */
    const gpuEl = $('.js-gpu-pct', root), queueEl = $('.js-queue', root), imgPctEl = $('.js-img-pct', root), vidPctEl = $('.js-vid-pct', root);
    setInterval(() => {
      if (gpuEl) gpuEl.textContent = (74 + Math.round(Math.random() * 20)) + '%';
      if (queueEl) queueEl.textContent = `#${1 + Math.floor(Math.random() * 5)} of ${138 + Math.floor(Math.random() * 24)}`;
    }, 1500);
    if (imgPctEl) setInterval(() => { imgPctEl.textContent = (4 + Math.round(Math.random() * 93)) + '%'; }, 900);
    if (vidPctEl) setInterval(() => { vidPctEl.textContent = (2 + Math.round(Math.random() * 84)) + '%'; }, 1300);

    /* Floating metric counters — animate once in view */
    const metricEls = $$('.js-metric', root);
    if (metricEls.length) {
      let counted = false;
      const io = new IntersectionObserver(entries => {
        if (counted || !entries.some(e => e.isIntersecting)) return;
        counted = true;
        metricEls.forEach(el => {
          const target = parseFloat(el.dataset.target), decimals = +el.dataset.decimals, suffix = el.dataset.suffix;
          const start = performance.now(), dur = 1400;
          requestAnimationFrame(function step(t) {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = abbrNum(target * eased, decimals) + suffix;
            if (p < 1) requestAnimationFrame(step);
          });
        });
        io.disconnect();
      }, { threshold: .3 });
      io.observe($('.metrics-strip', root));
    }

    /* Model card 3D tilt */
    $$('.js-tilt', root).forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(700px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
    $$('.js-compare', root).forEach(b => b.addEventListener('click', () => document.getElementById('l-compare')?.scrollIntoView({ behavior: 'smooth', block: 'start' })));

    /* In-page anchor nav — smooth scroll, bypass hash router */
    $$('.js-anchor', root).forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));

    /* Model comparison radar */
    const radarEl = $('.js-radar', root);
    if (radarEl) radarChart(radarEl, {
      axes: ['Quality', 'Speed', 'Creativity', 'Editing', 'Cost Eff.', 'Enterprise'],
      aria: 'Image model comparison radar chart',
      series: [
        { name: 'FLUX.2 Pro', color: '#22d3ee', values: [98, 88, 90, 96, 74, 80] },
        { name: 'Seedream 5.0 Pro', color: '#f472b6', values: [94, 91, 86, 78, 82, 70] },
        { name: 'GPT Image 2', color: '#a78bfa', values: [92, 85, 95, 88, 68, 90] },
      ],
    });

    /* Pipeline stepper */
    const steps = $$('.pipeline-step', root);
    steps.forEach((btn, i) => btn.addEventListener('click', () => {
      steps.forEach((s, j) => { s.classList.toggle('active', j === i); s.classList.toggle('done', j < i); });
      $('.js-pd-ico', root).innerHTML = icon(btn.dataset.ico);
      $('.js-pd-title', root).textContent = btn.querySelector('span').textContent;
      $('.js-pd-desc', root).textContent = btn.dataset.desc;
    }));

    /* Inspiration feed actions */
    $$('.js-feed-like', root).forEach(b => b.addEventListener('click', () => toast('Liked', 'Added to your favorites.', 'info')));
    $$('.js-feed-dl', root).forEach(b => b.addEventListener('click', () => toast('Download started', 'Full-resolution file is on its way.')));
    $$('.js-feed-remix', root).forEach(b => b.addEventListener('click', () => { toast('Remix started', 'Prompt and settings copied to Image Studio.', 'info'); navigate('#/register'); }));
  },
};

/* ============================================================
   3–6 · AUTH: LOGIN / REGISTER / FORGOT / VERIFY
   ============================================================ */
function authShell(inner) {
  return `<div class="auth-wrap"><div class="glass auth-card page">
    <div class="auth-logo"><a href="#/landing">${LOGO}</a></div>${inner}</div></div>`;
}

Pages.login = {
  layout: 'bare',
  render: () => authShell(`
    <h2 class="h2 center mb-2">Welcome back</h2>
    <p class="muted small center" style="margin-bottom:24px">Sign in to continue creating.</p>
    <form class="js-form">
      <div class="field"><label>Email</label>
        <div class="input-wrap">${icon('mail')}<input class="input js-email" type="email" placeholder="you@studio.co" required autofocus></div></div>
      <div class="field"><label>Password</label>
        <div class="input-wrap">${icon('lock')}<input class="input js-pass" type="password" placeholder="Your password" required></div></div>
      <div class="row-between mb-4">
        <label class="row small" style="gap:8px;cursor:pointer"><span class="switch"><input type="checkbox" checked><i></i></span> Remember me</label>
        <a class="link small" href="#/forgot">Forgot password?</a>
      </div>
      <button class="btn btn-primary btn-block btn-lg js-submit" type="submit">Sign in ${icon('arrowRight')}</button>
    </form>
    <hr class="divider">
    <button class="btn btn-outline btn-block js-demo">${icon('zap')} Explore the live demo</button>
    <p class="center small muted mt-4">New to Jackgen? <a class="link" href="#/register">Create an account</a></p>`),
  mount(root) {
    $('.js-form', root).addEventListener('submit', e => {
      e.preventDefault();
      const btn = $('.js-submit', root);
      const email = $('.js-email', root).value.trim().toLowerCase();
      const pass = $('.js-pass', root).value;
      btn.innerHTML = `${icon('refresh')} Signing in…`;
      btn.querySelector('svg').classList.add('spin');
      btn.disabled = true;
      setTimeout(() => {
        const acct = ACCOUNTS.find(a => a.email.toLowerCase() === email && a.password === pass);
        if (!acct) {
          btn.innerHTML = `Sign in ${icon('arrowRight')}`;
          btn.disabled = false;
          toast('Sign-in failed', 'Incorrect email or password. Please try again.', 'error');
          return;
        }
        State.authed = true; State.user = { email: acct.email, name: acct.name }; State.save();
        toast(`Welcome back, ${acct.name.split(' ')[0]}`, 'Signed in successfully.');
        navigate(State.onboarded ? '#/app/dashboard' : '#/onboarding');
      }, 900);
    });
    $('.js-demo', root).addEventListener('click', () => {
      State.authed = true; State.onboarded = true; State.save();
      toast('Demo mode', 'Signed in as Jordan Reyes (Pro).', 'info');
      navigate('#/app/dashboard');
    });
  },
};

Pages.register = {
  layout: 'bare',
  render: () => authShell(`
    <h2 class="h2 center mb-2">Create your account</h2>
    <p class="muted small center" style="margin-bottom:24px">200 free credits every month. No card needed.</p>
    <form class="js-form">
      <div class="field"><label>Full name</label>
        <div class="input-wrap">${icon('user')}<input class="input" placeholder="Jordan Reyes" required autofocus></div></div>
      <div class="field"><label>Email</label>
        <div class="input-wrap">${icon('mail')}<input class="input" type="email" placeholder="you@studio.co" required></div></div>
      <div class="field"><label>Password</label>
        <div class="input-wrap">${icon('lock')}<input class="input js-pw" type="password" placeholder="8+ characters" required minlength="8"></div>
        <div class="progress" style="margin-top:6px"><i class="js-strength" style="width:0%"></i></div>
        <span class="hint js-strength-label">Use 8+ characters with a mix of letters & numbers</span></div>
      <button class="btn btn-primary btn-block btn-lg" type="submit" style="margin-top:6px">Create account ${icon('arrowRight')}</button>
    </form>
    <p class="center small muted mt-4" style="line-height:1.7">By continuing you agree to our <a class="link" href="#/app/help">Terms</a> & <a class="link" href="#/app/help">Privacy Policy</a>.</p>
    <hr class="divider">
    <p class="center small muted">Already have an account? <a class="link" href="#/login">Sign in</a></p>`),
  mount(root) {
    const pw = $('.js-pw', root);
    pw.addEventListener('input', () => {
      const v = pw.value; let s = 0;
      if (v.length >= 8) s += 40; if (/[0-9]/.test(v)) s += 25; if (/[A-Z]/.test(v)) s += 20; if (/[^\w]/.test(v)) s += 15;
      $('.js-strength', root).style.width = Math.min(100, s) + '%';
      $('.js-strength-label', root).textContent = s >= 80 ? 'Strong password' : s >= 50 ? 'Decent — add symbols for extra strength' : 'Use 8+ characters with a mix of letters & numbers';
    });
    $('.js-form', root).addEventListener('submit', e => {
      e.preventDefault();
      toast('Account created', 'We sent a 6-digit code to your inbox.', 'info');
      navigate('#/verify');
    });
  },
};

Pages.forgot = {
  layout: 'bare',
  render: () => authShell(`
    <h2 class="h2 center mb-2">Reset your password</h2>
    <p class="muted small center" style="margin-bottom:24px">Enter your email and we'll send a reset link.</p>
    <form class="js-form">
      <div class="field"><label>Email</label>
        <div class="input-wrap">${icon('mail')}<input class="input" type="email" placeholder="you@studio.co" required autofocus></div></div>
      <button class="btn btn-primary btn-block btn-lg" type="submit">Send reset link</button>
    </form>
    <p class="center small muted mt-4"><a class="link" href="#/login">${icon('arrowLeft', 12)} Back to sign in</a></p>`),
  mount(root) {
    $('.js-form', root).addEventListener('submit', e => {
      e.preventDefault();
      navigate('#/success?type=reset');
    });
  },
};

Pages.verify = {
  layout: 'bare',
  render: () => authShell(`
    <h2 class="h2 center mb-2">Check your email</h2>
    <p class="muted small center" style="margin-bottom:24px">We sent a 6-digit code to <b style="color:var(--text-secondary)">you@studio.co</b></p>
    <div class="row" style="justify-content:center;gap:9px;margin-bottom:24px">
      ${Array.from({ length: 6 }, (_, i) => `<input class="input js-code" data-i="${i}" maxlength="1" inputmode="numeric" style="width:48px;height:56px;text-align:center;font-size:22px;font-weight:700;padding:0">`).join('')}
    </div>
    <button class="btn btn-primary btn-block btn-lg js-verify" disabled>Verify email</button>
    <p class="center small muted mt-4">Didn't get it? <span class="link js-resend">Resend code</span></p>`),
  mount(root) {
    const inputs = $$('.js-code', root), btn = $('.js-verify', root);
    const check = () => { btn.disabled = !inputs.every(i => i.value.trim()); };
    inputs.forEach((inp, i) => {
      inp.addEventListener('input', () => {
        inp.value = inp.value.replace(/\D/g, '');
        if (inp.value && i < 5) inputs[i + 1].focus();
        check();
      });
      inp.addEventListener('keydown', e => { if (e.key === 'Backspace' && !inp.value && i > 0) inputs[i - 1].focus(); });
    });
    inputs[0].focus();
    btn.addEventListener('click', () => {
      State.authed = true; State.save();
      toast('Email verified', 'Your account is ready.');
      navigate('#/onboarding');
    });
    $('.js-resend', root).addEventListener('click', () => toast('Code resent', 'Check your inbox again.', 'info'));
  },
};

/* ============================================================
   7 · ONBOARDING
   ============================================================ */
Pages.onboarding = {
  layout: 'bare',
  render: () => `
    <div class="auth-wrap"><div class="glass auth-card page" style="width:min(560px,100%)">
      <div class="auth-logo">${LOGO}</div>
      <div class="js-steps"></div>
      <div class="onboard-dots mt-5 js-dots"><i class="active"></i><i></i><i></i></div>
    </div></div>`,
  mount(root) {
    let step = 0;
    const picks = { roles: new Set(), goal: null };
    const steps = [
      () => `
        <h2 class="h2 center mb-2">Welcome to Jackgen 👋</h2>
        <p class="muted small center" style="margin-bottom:24px">Let's set up your workspace in under a minute.</p>
        <div class="field"><label>What should we call you?</label><input class="input js-name" placeholder="Jordan Reyes" value="Jordan Reyes"></div>
        <div class="field"><label>Workspace name</label><input class="input" placeholder="Jordan's Studio" value="Reyes Studio"></div>
        <button class="btn btn-primary btn-block btn-lg js-next">Continue ${icon('arrowRight')}</button>`,
      () => `
        <h2 class="h2 center mb-2">What do you create?</h2>
        <p class="muted small center" style="margin-bottom:24px">Pick as many as you like — we'll tune your workspace.</p>
        <div class="grid grid-3 mb-5" style="gap:10px">
          ${[['image', 'Images'], ['video', 'Video'], ['music', 'Audio'], ['fileText', 'Documents'], ['code', 'Websites'], ['zap', 'Marketing']].map(([ic, l]) =>
            `<button class="pick-card js-pick" data-v="${l}"><span style="color:#a5b4fc">${icon(ic)}</span><span class="small" style="font-weight:600">${l}</span></button>`).join('')}
        </div>
        <button class="btn btn-primary btn-block btn-lg js-next">Continue ${icon('arrowRight')}</button>`,
      () => `
        <h2 class="h2 center mb-2">What's your main goal?</h2>
        <p class="muted small center" style="margin-bottom:24px">This helps us recommend templates and models.</p>
        <div class="col mb-5" style="gap:10px">
          ${[['Ship client work faster', 'zap'], ['Build my brand & socials', 'heart'], ['Prototype product ideas', 'cpu'], ['Just exploring', 'sparkles']].map(([l, ic]) =>
            `<button class="pick-card js-goal" data-v="${l}" style="flex-direction:row;justify-content:flex-start;padding:16px 18px"><span style="color:#f9a8d4">${icon(ic)}</span><span style="font-weight:600">${l}</span></button>`).join('')}
        </div>
        <button class="btn btn-primary btn-block btn-lg js-finish">Enter your workspace ${icon('sparkles')}</button>`,
    ];
    const host = $('.js-steps', root);
    function draw() {
      host.innerHTML = steps[step]();
      $$('.js-dots i', root).forEach((d, i) => d.classList.toggle('active', i === step));
      const next = $('.js-next', host);
      if (next) next.addEventListener('click', () => { step++; draw(); });
      $$('.js-pick', host).forEach(b => b.addEventListener('click', () => {
        b.classList.toggle('active');
        b.classList.contains('active') ? picks.roles.add(b.dataset.v) : picks.roles.delete(b.dataset.v);
      }));
      $$('.js-goal', host).forEach(b => b.addEventListener('click', () => {
        $$('.js-goal', host).forEach(x => x.classList.remove('active'));
        b.classList.add('active'); picks.goal = b.dataset.v;
      }));
      const fin = $('.js-finish', host);
      if (fin) fin.addEventListener('click', () => {
        State.authed = true; State.onboarded = true; State.save();
        toast('Workspace ready', 'Welcome to Jackgen, Jordan.');
        navigate('#/app/dashboard');
      });
    }
    draw();
  },
};

/* ============================================================
   26/27 · ERROR + SUCCESS PAGES
   ============================================================ */
Pages.notFound = {
  layout: 'bare',
  render: () => `
    <div class="status-page page">
      <div class="status-code">404</div>
      <h2 class="h2">This page drifted off into the void</h2>
      <p class="muted" style="max-width:400px">The page you're looking for doesn't exist or was moved. Let's get you back to creating.</p>
      <div class="row mt-4">
        <a class="btn btn-primary" href="#/app/dashboard">${icon('home')} Go to dashboard</a>
        <a class="btn btn-outline" href="#/landing">Back to home</a>
      </div>
    </div>`,
};

Pages.success = {
  layout: 'bare',
  render: () => {
    const type = (location.hash.split('type=')[1] || 'generic');
    const map = {
      reset: ['Reset link sent', 'Check your inbox — we sent a secure link to reset your password. It expires in 30 minutes.', 'Back to sign in', '#/login'],
      upgrade: ['Welcome to Pro 🎉', 'Your upgrade is live. 2,000 monthly credits, flagship models and 4K exports are now unlocked.', 'Start creating', '#/app/dashboard'],
      generic: ['All done', 'Your action completed successfully.', 'Continue', '#/app/dashboard'],
    };
    const [t, b, cta, href] = map[type] || map.generic;
    return `
    <div class="status-page page">
      <div class="success-ring">${icon('check')}</div>
      <h2 class="h1">${t}</h2>
      <p class="text-2" style="max-width:420px">${b}</p>
      <a class="btn btn-primary btn-lg mt-4" href="${href}">${cta} ${icon('arrowRight')}</a>
    </div>`;
  },
};

/* ============================================================
   8 · DASHBOARD
   ============================================================ */
Pages.dashboard = {
  title: 'Dashboard',
  render: () => `
    ${pageHead(`Good evening, Jordan <span style="font-weight:400">✦</span>`, 'Here\'s what\'s happening across your studio today.',
      `<button class="btn btn-outline js-invite">${icon('users')} Invite team</button>
       <a class="btn btn-primary" href="#/app/workspace">${icon('sparkles')} New generation</a>`)}

    <div class="grid grid-4 stagger mb-4">
      ${[
        ['Generations this month', '1,284', '+18.2% vs June', 'up'],
        ['Credits used', '920 / 2,000', '46% of monthly quota', null],
        ['Active projects', '4', '2 in review', null],
        ['Render success rate', '99.2%', '-0.3% vs June', 'down'],
      ].map(([l, v, d, dir]) => `
        <div class="card stat">
          <span class="stat-label">${l}</span>
          <span class="stat-value mono">${v}</span>
          <span class="stat-delta ${dir === 'up' ? 'delta-up' : dir === 'down' ? 'delta-down' : 'muted'}">${dir ? icon(dir === 'up' ? 'trendUp' : 'trendDown') : ''}${d}</span>
        </div>`).join('')}
    </div>

    <div class="grid grid-main mb-4">
      <div class="card chart-card">
        <div class="chart-head">
          <div><h3 class="h3">Generations</h3><p class="muted small">Last 14 days</p></div>
          <div class="legend">
            <span><i style="background:var(--series-1)"></i>Images</span>
            <span><i style="background:var(--series-3)"></i>Videos</span>
          </div>
        </div>
        <div class="js-line-chart"></div>
      </div>
      <div class="card chart-card">
        <div class="chart-head"><div><h3 class="h3">Credits by studio</h3><p class="muted small">This month</p></div></div>
        <div class="js-bar-chart"></div>
      </div>
    </div>

    <div class="grid grid-main">
      <div class="card card-pad-0">
        <div class="row-between" style="padding:20px 24px 12px">
          <h3 class="h3">Recent projects</h3>
          <a class="link small" href="#/app/projects">View all ${icon('chevronRight')}</a>
        </div>
        <div class="table-wrap" style="border:none;border-radius:0">
          <table>
            <thead><tr><th>Project</th><th>Status</th><th>Progress</th><th>Updated</th></tr></thead>
            <tbody>
              ${DB.projects.slice(0, 4).map(p => `
                <tr class="js-proj" data-id="${p.id}" style="cursor:pointer">
                  <td><b style="color:var(--text-primary)">${esc(p.name)}</b><br><span class="muted small">${p.type} · ${p.items} items</span></td>
                  <td><span class="badge ${p.status === 'Active' ? 'badge-cyan' : p.status === 'Complete' ? 'badge-good' : p.status === 'Draft' ? 'badge-muted' : 'badge-warn'}">${p.status}</span></td>
                  <td style="min-width:120px"><div class="progress"><i style="width:${p.progress}%"></i></div></td>
                  <td class="muted small">${p.updated}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="col">
        <div class="card">
          <h3 class="h3 mb-4">Quick create</h3>
          <div class="grid grid-2" style="gap:10px">
            ${[['image', 'Image', '#/app/image'], ['video', 'Video', '#/app/video'], ['music', 'Audio', '#/app/audio'], ['chat', 'Chat', '#/app/chat']].map(([ic, l, href]) => `
              <a class="pick-card" href="${href}"><span style="color:#a5b4fc">${icon(ic)}</span><span class="small" style="font-weight:600">${l}</span></a>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="row-between mb-4"><h3 class="h3">Latest renders</h3><a class="link small" href="#/app/assets">Library</a></div>
          <div class="grid grid-3" style="gap:8px">
            ${DB.assets.slice(0, 6).map(a => assetTile(a)).join('')}
          </div>
        </div>
      </div>
    </div>`,
  mount(root) {
    lineChart($('.js-line-chart', root), {
      labels: DB.usage.days, aria: 'Generations over the last 14 days',
      series: [
        { name: 'Images', color: 'var(--series-1)', data: DB.usage.images },
        { name: 'Videos', color: 'var(--series-3)', data: DB.usage.videos },
      ],
    });
    barChart($('.js-bar-chart', root), { data: DB.creditsByStudio, color: 'var(--series-2)', aria: 'Credits used by studio this month' });
    $('.js-invite', root).addEventListener('click', inviteModal);
    $$('.js-proj', root).forEach(r => r.addEventListener('click', () => navigate('#/app/projects')));
    wireAssetTiles(root);
  },
};

/* ============================================================
   9 · AI WORKSPACE
   ============================================================ */
Pages.workspace = {
  title: 'AI Workspace',
  render: () => `
    <div class="center" style="max-width:760px;margin:6vh auto 0">
      <span class="badge badge-indigo mb-4">${icon('sparkles')} Universal prompt</span>
      <h1 style="font-size:clamp(28px,4.5vw,44px);letter-spacing:-.03em;margin:14px 0 10px">What will you create today?</h1>
      <p class="text-2 mb-5">Describe anything — Jackgen routes it to the right studio and model.</p>
      <div class="glass" style="padding:14px;text-align:left">
        <textarea class="textarea js-uni" style="background:transparent;border:none;box-shadow:none;min-height:76px" placeholder="e.g. A 15-second product teaser for a smart lamp, warm dusk light, slow orbit camera…"></textarea>
        <div class="row-between wrap" style="padding-top:10px;border-top:1px solid var(--border-soft)">
          <div class="row wrap" style="gap:8px">
            <button class="chip js-kind active" data-k="auto">${icon('wand', 13)} Auto</button>
            <button class="chip js-kind" data-k="image">${icon('image', 13)} Image</button>
            <button class="chip js-kind" data-k="video">${icon('video', 13)} Video</button>
            <button class="chip js-kind" data-k="audio">${icon('music', 13)} Audio</button>
            <button class="chip js-kind" data-k="doc">${icon('fileText', 13)} Doc</button>
            <button class="chip js-kind" data-k="code">${icon('code', 13)} Code</button>
          </div>
          <button class="btn btn-primary js-go">${icon('sparkles')} Generate</button>
        </div>
      </div>
      <div class="row wrap mt-4" style="justify-content:center;gap:8px">
        ${['Floating glass product hero', 'Lo-fi focus loop, 60 BPM', 'SaaS landing page, dark premium', 'Brand launch teaser film'].map(s =>
          `<button class="chip js-sugg">${esc(s)}</button>`).join('')}
      </div>
    </div>

    <div class="mt-6" style="max-width:1000px;margin-left:auto;margin-right:auto">
      <div class="row-between mb-4"><h3 class="h3">Continue where you left off</h3><a class="link small" href="#/app/projects">All projects</a></div>
      <div class="grid grid-3 stagger">
        ${DB.projects.slice(0, 3).map(p => `
          <a class="card card-hover" href="#/app/projects">
            <div class="row-between mb-2"><span class="badge badge-muted">${p.type}</span><span class="muted small">${p.updated}</span></div>
            <h4 class="h4 mb-2">${esc(p.name)}</h4>
            <div class="progress mb-2"><i style="width:${p.progress}%"></i></div>
            <span class="muted small">${p.items} items · ${p.progress}% complete</span>
          </a>`).join('')}
      </div>
    </div>`,
  mount(root) {
    let kind = 'auto';
    $$('.js-kind', root).forEach(c => c.addEventListener('click', () => {
      $$('.js-kind', root).forEach(x => x.classList.remove('active'));
      c.classList.add('active'); kind = c.dataset.k;
    }));
    $$('.js-sugg', root).forEach(c => c.addEventListener('click', () => { $('.js-uni', root).value = c.textContent.trim(); }));
    $('.js-go', root).addEventListener('click', () => {
      const v = $('.js-uni', root).value.trim();
      if (!v) { toast('Add a prompt', 'Describe what you want to create first.', 'error'); return; }
      const route = { auto: 'image', image: 'image', video: 'video', audio: 'audio', doc: 'image', code: 'image' }[kind] || 'image';
      sessionStorage.setItem('jg-prompt', v);
      toast('Routing to ' + route[0].toUpperCase() + route.slice(1) + ' Studio', 'Prompt carried over.', 'info');
      navigate('#/app/' + route);
    });
  },
};

/* ============================================================
   10–12 · STUDIOS (image / video / audio)
   ============================================================ */
/* Dropdown options for a studio, from the connector catalog */
function connectorOpts(cat) {
  const g = DB.connectors.find(x => x.cat === cat);
  return ['Auto — JACK AI Director', ...g.items.map(m => `${m.name} · ${m.ver}`)];
}

function studioPage(cfg) {
  return {
    title: cfg.title,
    render: () => `
      ${pageHead(cfg.title, cfg.sub, `<span class="badge badge-purple">${icon('cpu')} ${cfg.model}</span>`)}
      <div class="studio">
        <div class="studio-panel col">
          <div class="card">
            <div class="field"><label>Prompt</label>
              <textarea class="textarea js-prompt" placeholder="${cfg.placeholder}"></textarea></div>
            <div class="field"><label>Negative prompt <span class="muted">(optional)</span></label>
              <input class="input" placeholder="What to avoid…"></div>
            <div class="grid grid-2" style="gap:10px">
              <div class="field"><label>Model</label><select class="select">${cfg.models.map(m => `<option>${m}</option>`).join('')}</select></div>
              <div class="field"><label>${cfg.opt1[0]}</label><select class="select">${cfg.opt1[1].map(o => `<option>${o}</option>`).join('')}</select></div>
              <div class="field"><label>${cfg.opt2[0]}</label><select class="select">${cfg.opt2[1].map(o => `<option>${o}</option>`).join('')}</select></div>
              <div class="field"><label>Outputs</label><select class="select"><option>4</option><option>2</option><option>1</option></select></div>
            </div>
            <div class="field" style="margin-bottom:8px"><label class="row-between">Creativity <span class="muted mono js-cv">0.7</span></label>
              <input type="range" min="0" max="100" value="70" class="js-creativity" style="accent-color:var(--accent-purple)"></div>
            <button class="btn btn-primary btn-block btn-lg js-gen">${icon('sparkles')} Generate · ${cfg.cost} credits</button>
          </div>
          <div class="card">
            <label class="small" style="font-weight:600;color:var(--text-secondary);display:block;margin-bottom:10px">Reference ${cfg.refKind}</label>
            <div class="dropzone js-drop">${icon('upload')}<span class="small">Drop a file or <b class="link">browse</b></span><span class="hint">${cfg.refHint}</span></div>
          </div>
        </div>

        <div class="col">
          <div class="row-between wrap">
            <div class="seg">
              <button class="active">Results</button><button>History</button><button>Favorites</button>
            </div>
            <div class="row" style="gap:8px">
              <button class="btn btn-outline btn-sm js-upscale">${icon('zap')} ${cfg.action}</button>
              <button class="btn btn-outline btn-sm js-dl-all">${icon('download')} Download all</button>
            </div>
          </div>
          <div class="grid grid-2 js-results" style="gap:12px">
            ${cfg.seeds.map(s => assetTile(DB.assets[s])).join('')}
          </div>
        </div>
      </div>`,
    mount(root) {
      const carried = sessionStorage.getItem('jg-prompt');
      if (carried) { $('.js-prompt', root).value = carried; sessionStorage.removeItem('jg-prompt'); }
      const cr = $('.js-creativity', root);
      cr.addEventListener('input', () => $('.js-cv', root).textContent = (cr.value / 100).toFixed(1));
      $('.js-drop', root).addEventListener('click', () => toast('Upload ready', 'File picker would open here in production.', 'info'));
      $('.js-upscale', root).addEventListener('click', () => toast(cfg.action + ' queued', 'Applied to your latest result.', 'info'));
      $('.js-dl-all', root).addEventListener('click', () => toast('Preparing download', 'Zipping 4 files…', 'info'));
      wireAssetTiles(root);

      $('.js-gen', root).addEventListener('click', () => {
        const p = $('.js-prompt', root).value.trim();
        if (!p) { toast('Add a prompt', 'Describe what to generate first.', 'error'); return; }
        const grid = $('.js-results', root);
        grid.innerHTML = Array.from({ length: 4 }, () => `<div class="skeleton" style="aspect-ratio:1;border-radius:12px"></div>`).join('');
        const btn = $('.js-gen', root);
        btn.disabled = true;
        btn.innerHTML = `${icon('refresh')} Generating…`;
        btn.querySelector('svg').classList.add('spin');
        setTimeout(() => {
          const pool = DB.assets.filter(a => a.kind === cfg.kind);
          const four = (pool.length >= 4 ? pool : DB.assets).slice(0, 4);
          grid.innerHTML = four.map((a, i) => assetTile({ ...a, name: p.slice(0, 34) + (p.length > 34 ? '…' : '') + ' — v' + (i + 1), created: 'Just now' })).join('');
          $$('.js-asset', grid).forEach(t => t.addEventListener('click', () => assetDrawer({ ...DB.assets.find(x => x.id === t.dataset.id), created: 'Just now' })));
          btn.disabled = false;
          btn.innerHTML = `${icon('sparkles')} Generate · ${cfg.cost} credits`;
          DB.user.credits = Math.max(0, DB.user.credits - cfg.cost);
          const cEl = $('.js-credits-num');
          if (cEl) cEl.textContent = DB.user.credits.toLocaleString();
          const cBar = $('.js-credits-bar');
          if (cBar) cBar.style.width = Math.round(DB.user.credits / DB.user.creditsMax * 100) + '%';
          toast('Generation complete', `4 ${cfg.kind}s ready · ${cfg.cost} credits used.`);
        }, 2200);
      });
    },
  };
}

Pages.image = studioPage({
  title: 'Image Studio', kind: 'image', model: 'GPT Image 2 · FLUX.2 · Seedream 5.0 + more', cost: 8,
  sub: 'Photoreal renders, illustration and brand art in native 4K.',
  placeholder: 'A floating glass product hero above a dark reflective surface, volumetric indigo rim light…',
  models: connectorOpts('Image Models'),
  opt1: ['Aspect ratio', ['1:1', '16:9', '4:5', '9:16', '21:9']],
  opt2: ['Style', ['Photoreal', 'Editorial', 'Illustration', '3D render', 'Analog film']],
  refKind: 'image', refHint: 'PNG, JPG up to 20 MB', action: 'Upscale 4K',
  seeds: [0, 3, 5, 7],
});

Pages.video = studioPage({
  title: 'Video Studio', kind: 'video', model: 'Veo 3.1 · Kling 3.0 · Runway Gen-4.5 + more', cost: 60,
  sub: 'Direct camera moves and consistent motion from text.',
  placeholder: 'Slow orbit around a smart lamp on a walnut desk, dusk light through blinds, cinematic…',
  models: connectorOpts('Video Models'),
  opt1: ['Duration', ['8 seconds', '12 seconds', '20 seconds', '30 seconds']],
  opt2: ['Camera', ['Auto', 'Orbit', 'Dolly in', 'Crane up', 'Static']],
  refKind: 'frame', refHint: 'Start frame — PNG, JPG', action: 'Extend clip',
  seeds: [1, 4],
});

Pages.audio = studioPage({
  title: 'Audio Studio', kind: 'audio', model: 'ElevenLabs v3 · Suno v5.5 + more', cost: 20,
  sub: 'Natural voices in 40+ languages and original scored music.',
  placeholder: 'Warm confident voiceover, mid-30s, slight smile: "Meet the lamp that knows your rhythm…"',
  models: connectorOpts('Audio Models'),
  opt1: ['Voice / genre', ['Warm narrator', 'Bright conversational', 'Deep cinematic', 'Ambient electronic', 'Lo-fi beats']],
  opt2: ['Language', ['English (US)', 'English (UK)', 'Spanish', 'Japanese', 'French', 'Hindi']],
  refKind: 'audio', refHint: 'WAV, MP3 up to 50 MB', action: 'Master track',
  seeds: [2, 6],
});

/* ============================================================
   13 · CHAT ASSISTANT
   ============================================================ */
Pages.chat = {
  title: 'Chat Assistant',
  render: () => `
    <div class="chat-layout">
      <div class="chat-side col">
        <button class="btn btn-outline btn-block js-newchat">${icon('plus')} New chat</button>
        <div class="card card-pad-0" style="padding:8px">
          ${['Campaign concepts for Nebula', 'Rewrite launch email', 'Video prompt ideas', 'Q3 deck outline'].map((c, i) => `
            <button class="side-link ${i === 0 ? 'active' : ''}" style="width:100%">${icon('chat')}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${c}</span></button>`).join('')}
        </div>
      </div>
      <div class="card card-pad-0 chat-main">
        <div class="row" style="padding:14px 20px;border-bottom:1px solid var(--border-soft)">
          <div class="avatar" style="background:linear-gradient(135deg,var(--accent-cyan),var(--accent-indigo))">${icon('sparkles', 15)}</div>
          <div><b class="small">JACK Assistant</b><p class="muted" style="font-size:11.5px">JG Draft v4.0 · always on</p></div>
          <span class="badge badge-good" style="margin-left:auto">● Online</span>
        </div>
        <div class="chat-scroll js-scroll"></div>
        <div class="chat-input">
          <input class="input js-msg" placeholder="Ask anything, or describe what to create…" style="flex:1">
          <button class="btn btn-primary btn-icon js-send" style="width:42px;height:42px" data-tip="Send">${icon('send')}</button>
        </div>
      </div>
    </div>`,
  mount(root) {
    const scroll = $('.js-scroll', root);
    let replyIdx = 0;
    function addMsg(role, text) {
      const el = document.createElement('div');
      el.className = 'msg ' + (role === 'me' ? 'me' : 'ai');
      el.innerHTML = `${role === 'ai' ? `<div class="avatar avatar-sm" style="background:linear-gradient(135deg,var(--accent-cyan),var(--accent-indigo))">${icon('sparkles', 12)}</div>` : ''}
        <div class="bubble">${esc(text).replace(/\n/g, '<br>')}</div>`;
      scroll.appendChild(el);
      scroll.scrollTop = scroll.scrollHeight;
      return el;
    }
    DB.chatSeed.forEach(m => addMsg(m.role, m.text));
    function send() {
      const inp = $('.js-msg', root);
      const v = inp.value.trim();
      if (!v) return;
      inp.value = '';
      addMsg('me', v);
      const typing = document.createElement('div');
      typing.className = 'msg ai';
      typing.innerHTML = `<div class="avatar avatar-sm" style="background:linear-gradient(135deg,var(--accent-cyan),var(--accent-indigo))">${icon('sparkles', 12)}</div><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>`;
      scroll.appendChild(typing); scroll.scrollTop = scroll.scrollHeight;
      const reply = DB.chatReplies[replyIdx % DB.chatReplies.length]; replyIdx++;
      setTimeout(() => {
        typing.remove();
        const el = addMsg('ai', '');
        const bubble = $('.bubble', el);
        let i = 0;
        const iv = setInterval(() => {
          i += 3;
          bubble.innerHTML = esc(reply.slice(0, i)).replace(/\n/g, '<br>');
          scroll.scrollTop = scroll.scrollHeight;
          if (i >= reply.length) clearInterval(iv);
        }, 18);
      }, 1100);
    }
    $('.js-send', root).addEventListener('click', send);
    $('.js-msg', root).addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
    $('.js-newchat', root).addEventListener('click', () => { scroll.innerHTML = ''; DB.chatSeed.forEach(m => addMsg(m.role, m.text)); toast('New chat started', '', 'info'); });
  },
};

/* ============================================================
   14 · PROJECTS
   ============================================================ */
Pages.projects = {
  title: 'Projects',
  render: () => `
    ${pageHead('Projects', 'Organize generations into shareable, trackable work.',
      `<div class="seg"><button class="active">All</button><button>Active</button><button>Review</button><button>Done</button></div>
       <button class="btn btn-primary js-new">${icon('plus')} New project</button>`)}
    <div class="grid grid-3 stagger">
      ${DB.projects.map(p => `
        <div class="card card-hover js-open" data-id="${p.id}" style="cursor:pointer">
          <div class="row-between mb-4">
            <span class="badge ${p.status === 'Active' ? 'badge-cyan' : p.status === 'Complete' ? 'badge-good' : p.status === 'Draft' ? 'badge-muted' : 'badge-warn'}">${p.status}</span>
            <button class="btn btn-icon btn-ghost js-menu" data-id="${p.id}">${icon('more')}</button>
          </div>
          <h3 class="h3 mb-2">${esc(p.name)}</h3>
          <p class="muted small mb-4">${p.type} · ${p.items} items · updated ${p.updated}</p>
          <div class="progress mb-4"><i style="width:${p.progress}%"></i></div>
          <div class="row-between">
            <div class="avatar-stack">${p.team.map(t => `<span class="avatar avatar-sm">${t}</span>`).join('')}</div>
            <span class="muted small mono">${p.progress}%</span>
          </div>
        </div>`).join('')}
    </div>
    <div class="pagination mt-6">
      <button class="page-btn">${icon('chevronLeft', 14)}</button>
      <button class="page-btn active">1</button><button class="page-btn">2</button><button class="page-btn">3</button>
      <button class="page-btn">${icon('chevronRight', 14)}</button>
    </div>`,
  mount(root) {
    $('.js-new', root).addEventListener('click', newProjectModal);
    $$('.js-open', root).forEach(c => c.addEventListener('click', e => {
      if (e.target.closest('.js-menu')) return;
      const p = DB.projects.find(x => x.id === c.dataset.id);
      drawer(`
        <div class="row-between mb-4"><h3 class="h3">${esc(p.name)}</h3><button class="btn btn-icon btn-ghost js-close">${icon('x')}</button></div>
        <div class="row mb-4"><span class="badge badge-cyan">${p.status}</span><span class="muted small">${p.type} · ${p.items} items</span></div>
        <div class="progress mb-2"><i style="width:${p.progress}%"></i></div>
        <p class="muted small mb-5">${p.progress}% complete · updated ${p.updated}</p>
        <h4 class="h4 mb-2">Assets</h4>
        <div class="grid grid-3 mb-5" style="gap:8px">${DB.assets.slice(0, 6).map(a => assetTile(a)).join('')}</div>
        <h4 class="h4 mb-2">Team</h4>
        <div class="col" style="gap:10px">
          ${p.team.map(t => `<div class="row"><span class="avatar avatar-sm">${t}</span><span class="small">${{ JR: 'Jordan Reyes — Owner', MK: 'Mira Kato — Editor', AL: 'Alex Lin — Editor', TS: 'Theo Sanders — Viewer' }[t] || t}</span></div>`).join('')}
        </div>
        <button class="btn btn-primary btn-block mt-5" onclick="location.hash='#/app/workspace'">${icon('sparkles')} Generate into this project</button>`);
      wireAssetTiles($('#overlay-root'));
    }));
    $$('.js-menu', root).forEach(b => attachMenu(b, `
      <button data-act="open">${icon('eye')} Open</button>
      <button data-act="rename">${icon('edit')} Rename</button>
      <button data-act="duplicate">${icon('layers')} Duplicate</button>
      <hr>
      <button data-act="archive" class="danger">${icon('trash')} Archive</button>`, act => {
      if (act === 'archive') confirmDialog('Archive project?', 'It will be hidden from your workspace but not deleted.', 'Archive', () => toast('Project archived', '', 'info'), true);
      else toast(act[0].toUpperCase() + act.slice(1), 'Action completed.', 'info');
    }));
  },
};

/* ============================================================
   15 · ASSET LIBRARY
   ============================================================ */
Pages.assets = {
  title: 'Asset Library',
  render: () => `
    ${pageHead('Asset Library', `${DB.assets.length} assets · 118 MB of 50 GB used`,
      `<button class="btn btn-outline js-upload">${icon('upload')} Upload</button>
       <a class="btn btn-primary" href="#/app/workspace">${icon('sparkles')} Generate new</a>`)}
    <div class="row wrap mb-5" style="gap:8px">
      <button class="chip js-filter active" data-f="all">All</button>
      <button class="chip js-filter" data-f="image">${icon('image', 13)} Images</button>
      <button class="chip js-filter" data-f="video">${icon('video', 13)} Videos</button>
      <button class="chip js-filter" data-f="audio">${icon('music', 13)} Audio</button>
      <span style="flex:1"></span>
      <select class="select" style="width:170px;height:34px"><option>Newest first</option><option>Oldest first</option><option>Name A–Z</option><option>Largest</option></select>
    </div>
    <div class="grid grid-4 js-grid stagger">
      ${DB.assets.map(a => `<div data-kind="${a.kind}">${assetTile(a)}</div>`).join('')}
    </div>
    <div class="js-empty" style="display:none">
      <div class="empty card mt-4">
        <div class="empty-ico">${icon('layers')}</div>
        <h3 class="h3">Nothing here yet</h3>
        <p class="muted small">No assets match this filter. Generate something new to fill your library.</p>
        <a class="btn btn-primary mt-4" href="#/app/workspace">${icon('sparkles')} Create your first asset</a>
      </div>
    </div>`,
  mount(root) {
    $('.js-upload', root).addEventListener('click', () => {
      const host = modal(`
        <h3 class="h3 mb-4">Upload assets</h3>
        <div class="dropzone js-dz" style="padding:44px 24px">${icon('upload')}<span>Drop files here or <b class="link">browse</b></span><span class="hint">Images, video, audio · up to 200 MB</span></div>
        <div class="row mt-5" style="justify-content:flex-end"><button class="btn btn-ghost js-close">Cancel</button><button class="btn btn-primary js-up">Upload</button></div>`);
      $('.js-up', host).addEventListener('click', () => { closeOverlay(host); toast('Upload complete', '3 files added to your library.'); });
    });
    $$('.js-filter', root).forEach(c => c.addEventListener('click', () => {
      $$('.js-filter', root).forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      const f = c.dataset.f;
      let any = false;
      $$('.js-grid > div', root).forEach(d => {
        const show = f === 'all' || d.dataset.kind === f;
        d.style.display = show ? '' : 'none';
        if (show) any = true;
      });
      $('.js-empty', root).style.display = any ? 'none' : '';
    }));
    wireAssetTiles(root);
  },
};

/* ============================================================
   16 · TEMPLATE MARKETPLACE
   ============================================================ */
Pages.templates = {
  title: 'Templates',
  render: () => `
    ${pageHead('Template Marketplace', 'Start from a proven structure — remix anything in one click.',
      `<div class="input-wrap" style="width:240px">${icon('search')}<input class="input js-tsearch" placeholder="Search templates…" style="height:38px"></div>`)}
    <div class="row wrap mb-5" style="gap:8px">
      ${['All', 'Marketing', 'Video', 'Presentation', 'Audio', 'Images', 'Web', 'Documents'].map((c, i) =>
        `<button class="chip js-cat ${i === 0 ? 'active' : ''}" data-c="${c}">${c}</button>`).join('')}
    </div>
    <div class="grid grid-4 js-tgrid stagger">
      ${DB.templates.map(t => `
        <div class="card card-pad-0 card-hover js-tpl" data-cat="${t.cat}" data-name="${esc(t.name.toLowerCase())}" style="cursor:pointer">
          <div class="thumb thumb-wide" style="border-radius:0">
            ${t.img
              ? `<img class="thumb-bg" src="${t.img}" alt="${esc(t.name)}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`
              : `<div class="thumb-bg" style="${thumbBg(t.seed)}"></div>`}
            ${t.pro ? `<span class="badge badge-purple" style="position:absolute;top:10px;right:10px">${icon('star')} Pro</span>` : ''}
          </div>
          <div style="padding:16px">
            <h4 class="h4">${esc(t.name)}</h4>
            <p class="muted small" style="margin:3px 0 10px">${t.cat} · by ${esc(t.by)}</p>
            <div class="row-between"><span class="muted small">${icon('download', 12)} ${t.uses} uses</span>
              <button class="btn btn-sm btn-outline js-use">Use</button></div>
          </div>
        </div>`).join('')}
    </div>`,
  mount(root) {
    function filter() {
      const cat = $('.js-cat.active', root).dataset.c;
      const q = ($('.js-tsearch', root).value || '').toLowerCase().trim();
      $$('.js-tpl', root).forEach(c => {
        const okCat = cat === 'All' || c.dataset.cat === cat;
        const okQ = !q || c.dataset.name.includes(q);
        c.style.display = okCat && okQ ? '' : 'none';
      });
    }
    $$('.js-cat', root).forEach(c => c.addEventListener('click', () => {
      $$('.js-cat', root).forEach(x => x.classList.remove('active')); c.classList.add('active'); filter();
    }));
    $('.js-tsearch', root).addEventListener('input', filter);
    $$('.js-tpl', root).forEach(c => c.addEventListener('click', e => {
      const t = DB.templates.find(x => x.name.toLowerCase() === c.dataset.name);
      if (e.target.closest('.js-use')) {
        toast('Template applied', `"${t.name}" opened in a new project.`);
        navigate('#/app/projects');
        return;
      }
      modal(`
        <div class="thumb thumb-wide mb-4" style="cursor:default">
          ${t.img
            ? `<img class="thumb-bg" src="${t.img}" alt="${esc(t.name)}" style="width:100%;height:100%;object-fit:cover">`
            : `<div class="thumb-bg" style="${thumbBg(t.seed)}"></div>`}
        </div>
        <div class="row-between mb-2"><h3 class="h3">${esc(t.name)}</h3>${t.pro ? '<span class="badge badge-purple">Pro</span>' : '<span class="badge badge-good">Free</span>'}</div>
        <p class="text-2 small" style="margin-bottom:18px">A complete ${t.cat.toLowerCase()} starter by ${esc(t.by)} — structure, prompts and styles included. Used ${t.uses} times by the community.</p>
        <div class="row" style="justify-content:flex-end">
          <button class="btn btn-ghost js-close">Close</button>
          <button class="btn btn-primary" onclick="this.closest('.backdrop').remove();toast('Template applied','Opened in a new project.');navigate('#/app/projects')">${icon('sparkles')} Use template</button>
        </div>`);
    }));
  },
};

/* ============================================================
   17 · AI MODELS
   ============================================================ */
Pages.models = {
  title: 'AI Models',
  render: () => {
    const tints = { cyan: ['rgba(6,182,212,.14)', '#67e8f9'], purple: ['rgba(139,92,246,.14)', '#c4b5fd'], pink: ['rgba(236,72,153,.12)', '#f9a8d4'], indigo: ['rgba(79,70,229,.14)', '#a5b4fc'] };
    const connectorCount = DB.connectors.reduce((n, g) => n + g.items.length, 0);
    return `
    ${pageHead('AI Models', `${connectorCount} frontier models across ${DB.connectors.length} categories — orchestrated by the JACK AI Director.`, `<span class="badge badge-cyan">${icon('zap')} All systems operational</span>`)}
    <div class="row-between mb-4" style="flex-wrap:wrap;gap:10px">
      <p class="muted small" style="max-width:640px">You never pick a model — the JACK AI Director routes each request to the best model for intent, style, realism, speed, resolution, cost and licensing.</p>
      <span class="badge badge-purple">${icon('sparkles')} Auto-routed by JACK AI Director</span>
    </div>
    <div class="grid grid-2 stagger" style="align-items:stretch">
      ${DB.connectors.map(g => `
        <div class="card">
          <div class="row mb-2" style="gap:12px">
            <div class="feature-ico" style="margin:0;background:${tints[g.tint][0]};color:${tints[g.tint][1]}">${icon(g.ico)}</div>
            <div style="flex:1;min-width:0">
              <h3 class="h3">${g.cat} <span class="badge badge-muted" style="margin-left:6px">${g.items.length}</span></h3>
            </div>
          </div>
          <p class="muted small" style="margin-bottom:12px">${g.blurb}</p>
          ${g.items.map((m2, i) => `
            <div class="row-between" style="padding:9px 0;gap:10px;${i ? 'border-top:1px solid rgba(255,255,255,.06)' : ''}">
              <div style="min-width:0">
                <b class="small">${m2.name}</b>
                <span class="muted" style="font-size:11.5px;display:block">${m2.provider}</span>
              </div>
              <div class="row" style="gap:8px;flex-shrink:0">
                <span class="badge badge-muted mono" style="font-size:10.5px">${m2.ver}</span>
                <span class="badge ${m2.status === 'Live' ? 'badge-cyan' : 'badge-warn'}">${m2.status}</span>
              </div>
            </div>`).join('')}
        </div>`).join('')}
    </div>`;
  },
};

/* ============================================================
   18 · COMMUNITY
   ============================================================ */
Pages.community = {
  title: 'Community',
  render: () => `
    ${pageHead('Community', 'What creators are making with Jackgen right now.',
      `<div class="seg"><button class="active">Trending</button><button>Newest</button><button>Following</button></div>
       <button class="btn btn-primary js-share">${icon('upload')} Share your work</button>`)}
    <div class="grid grid-3 stagger">
      ${DB.community.map(c => `
        <div class="card card-pad-0 card-hover">
          <div class="thumb thumb-wide" style="border-radius:0"><div class="thumb-bg" style="${thumbBg(c.seed)}"></div></div>
          <div style="padding:16px">
            <div class="row mb-2">
              <span class="avatar avatar-sm">${c.user.split(' ').map(w => w[0]).join('')}</span>
              <div><b class="small">${esc(c.user)}</b><p class="muted" style="font-size:11.5px">${c.handle} · ${c.time} ago</p></div>
            </div>
            <p class="small text-2 mb-4">${esc(c.title)}</p>
            <div class="row" style="gap:16px">
              <button class="row js-like muted small" style="gap:5px">${icon('heart', 14)} <span class="mono">${c.likes.toLocaleString()}</span></button>
              <button class="row muted small js-comments" style="gap:5px">${icon('message', 14)} <span class="mono">${c.comments}</span></button>
              <button class="row muted small js-remix" style="gap:5px;margin-left:auto">${icon('refresh', 14)} Remix</button>
            </div>
          </div>
        </div>`).join('')}
    </div>`,
  mount(root) {
    $('.js-share', root).addEventListener('click', () => {
      const host = modal(`
        <h3 class="h3 mb-4">Share to the community</h3>
        <div class="field"><label>Pick an asset</label>
          <div class="grid grid-3" style="gap:8px">${DB.assets.slice(0, 3).map(a => assetTile(a)).join('')}</div></div>
        <div class="field"><label>Title</label><input class="input" placeholder="Give your work a name…"></div>
        <label class="row small mb-4" style="gap:8px;cursor:pointer"><span class="switch"><input type="checkbox" checked><i></i></span> Include my prompt (helps others learn)</label>
        <div class="row" style="justify-content:flex-end"><button class="btn btn-ghost js-close">Cancel</button><button class="btn btn-primary js-pub">${icon('users')} Publish</button></div>`);
      $('.js-pub', host).addEventListener('click', () => { closeOverlay(host); toast('Published to community', 'Your work is now live on the Trending feed.'); });
    });
    $$('.js-like', root).forEach(b => b.addEventListener('click', () => {
      const n = $('.mono', b);
      b.style.color = 'var(--accent-pink)';
      n.textContent = (parseInt(n.textContent.replace(/,/g, '')) + 1).toLocaleString();
    }));
    $$('.js-remix', root).forEach(b => b.addEventListener('click', () => { toast('Remix started', 'Prompt and settings copied to Image Studio.', 'info'); navigate('#/app/image'); }));
    $$('.js-comments', root).forEach(b => b.addEventListener('click', () => toast('Comments', 'Thread view would open here.', 'info')));
  },
};

/* ============================================================
   19 · NOTIFICATIONS
   ============================================================ */
Pages.notifications = {
  title: 'Notifications',
  render: () => {
    const icoMap = { success: ['check', 'rgba(12,163,12,.13)', '#6ee76e'], comment: ['message', 'rgba(6,182,212,.12)', '#67e8f9'], team: ['users', 'rgba(139,92,246,.13)', '#c4b5fd'], billing: ['card', 'rgba(250,178,25,.12)', '#fbc95c'], system: ['zap', 'rgba(79,70,229,.13)', '#a5b4fc'] };
    return `
    ${pageHead('Notifications', 'Everything that needs your attention.',
      `<button class="btn btn-outline js-readall">${icon('check')} Mark all read</button>`)}
    <div class="tabs"><button class="tab active" data-tab="all">All</button><button class="tab" data-tab="unread">Unread</button><button class="tab" data-tab="mentions">Mentions</button></div>
    <div class="card card-pad-0" style="padding:8px">
      ${DB.notifications.map(n => {
        const [ic, bg, col] = icoMap[n.kind];
        return `<div class="notif-row ${n.unread ? 'unread' : ''} js-notif">
          <div class="notif-ico" style="background:${bg};color:${col}">${icon(ic)}</div>
          <div style="flex:1"><b class="small">${esc(n.title)}</b><p class="muted small" style="margin-top:2px">${esc(n.body)}</p></div>
          <span class="muted" style="font-size:11.5px;white-space:nowrap">${n.time}</span>
        </div>`;
      }).join('')}
    </div>
    <div class="row mt-5" style="justify-content:center">
      <button class="btn btn-ghost js-older">Load older notifications</button>
    </div>`;
  },
  mount(root) {
    $('.js-readall', root).addEventListener('click', () => {
      $$('.notif-row', root).forEach(r => r.classList.remove('unread'));
      DB.notifications.forEach(n => n.unread = false);
      const dot = $('.js-notif-dot'); if (dot) dot.remove();
      toast('All caught up', 'Notifications marked as read.');
    });
    $$('.js-notif', root).forEach(r => r.addEventListener('click', () => r.classList.remove('unread')));
    $('.js-older', root).addEventListener('click', function () { this.textContent = 'No older notifications'; this.disabled = true; });
    wireTabs(root);
  },
};

/* ============================================================
   20 · BILLING
   ============================================================ */
Pages.billing = {
  title: 'Billing',
  render: () => `
    ${pageHead('Billing & Plans', 'Manage your subscription, credits and invoices.')}
    <div class="grid grid-split mb-5">
      <div class="card">
        <div class="row-between mb-4">
          <div><h3 class="h3">Pro plan <span class="badge badge-purple" style="margin-left:6px">Current</span></h3>
          <p class="muted small mt-2">$29 / month · renews Aug 01, 2026</p></div>
          <button class="btn btn-outline btn-sm js-manage">Manage</button>
        </div>
        <div class="row-between small mb-2"><span class="muted">Monthly credits</span><span class="mono">${DB.user.credits.toLocaleString()} / ${DB.user.creditsMax.toLocaleString()} left</span></div>
        <div class="progress mb-4"><i style="width:${Math.round(DB.user.credits / DB.user.creditsMax * 100)}%"></i></div>
        <div class="row wrap" style="gap:10px">
          <button class="btn btn-primary js-topup">${icon('zap')} Top up credits</button>
          <button class="btn btn-outline js-upgrade">Upgrade to Studio ${icon('arrowRight')}</button>
        </div>
      </div>
      <div class="card">
        <h3 class="h3 mb-4">Payment method</h3>
        <div class="row card" style="padding:14px;background:var(--bg-secondary)">
          <div class="feature-ico" style="margin:0;width:38px;height:38px;background:rgba(59,130,246,.14);color:#93c5fd">${icon('card')}</div>
          <div><b class="small">Visa ending 4242</b><p class="muted" style="font-size:11.5px">Expires 09/28</p></div>
          <button class="btn btn-ghost btn-sm js-editcard" style="margin-left:auto">Edit</button>
        </div>
        <p class="hint mt-4">Next charge: <b>$29.00</b> on Aug 01, 2026</p>
      </div>
    </div>

    <h3 class="h3 mb-4">Compare plans</h3>
    <div class="grid grid-3 mb-6" style="align-items:stretch">
      ${DB.plans.map(p => `
        <div class="card price-card ${p.popular ? 'popular' : ''}">
          <h3 class="h3">${p.name}</h3>
          <div><span class="price">${p.price}</span> <span class="muted small">${p.per}</span></div>
          <ul>${p.feats.map(f => `<li>${icon('check')}${f}</li>`).join('')}</ul>
          <button class="btn ${p.name === 'Pro' ? 'btn-outline' : p.popular ? 'btn-primary' : 'btn-outline'} btn-block js-plan" data-plan="${p.name}" style="margin-top:auto" ${p.name === 'Pro' ? 'disabled' : ''}>${p.name === 'Pro' ? 'Current plan' : p.cta}</button>
        </div>`).join('')}
    </div>

    <h3 class="h3 mb-4">Invoices</h3>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Invoice</th><th>Date</th><th>Amount</th><th>Status</th><th style="text-align:right">Download</th></tr></thead>
        <tbody>
          ${DB.invoices.map(i => `
            <tr><td class="mono" style="color:var(--text-primary)">${i.id}</td><td>${i.date}</td><td class="mono">${i.amount}</td>
            <td><span class="badge ${i.status === 'Paid' ? 'badge-good' : 'badge-warn'}">${i.status}</span></td>
            <td style="text-align:right"><button class="btn btn-icon btn-ghost js-inv" data-tip="Download PDF">${icon('download')}</button></td></tr>`).join('')}
        </tbody>
      </table>
    </div>`,
  mount(root) {
    $('.js-topup', root).addEventListener('click', () => {
      const host = modal(`
        <h3 class="h3 mb-4">Top up credits</h3>
        <div class="grid grid-3 mb-4" style="gap:10px">
          ${[['500', '$5'], ['1,200', '$10'], ['3,000', '$20']].map(([c, p], i) => `
            <button class="pick-card js-pack ${i === 1 ? 'active' : ''}"><b style="font-size:18px">${c}</b><span class="muted small">${p}</span></button>`).join('')}
        </div>
        <div class="row" style="justify-content:flex-end"><button class="btn btn-ghost js-close">Cancel</button><button class="btn btn-primary js-buy">${icon('zap')} Purchase</button></div>`);
      $$('.js-pack', host).forEach(b => b.addEventListener('click', () => { $$('.js-pack', host).forEach(x => x.classList.remove('active')); b.classList.add('active'); }));
      $('.js-buy', host).addEventListener('click', () => { closeOverlay(host); toast('Credits added', 'Your top-up is live — happy creating.'); });
    });
    $('.js-upgrade', root).addEventListener('click', () => confirmDialog('Upgrade to Studio?', 'You\'ll be charged a prorated $70 today, then $99/month. Team seats unlock immediately.', 'Confirm upgrade', () => navigate('#/success?type=upgrade')));
    $$('.js-plan', root).forEach(b => b.addEventListener('click', () => {
      if (b.dataset.plan === 'Studio') confirmDialog('Upgrade to Studio?', 'You\'ll be charged a prorated $70 today, then $99/month.', 'Confirm upgrade', () => navigate('#/success?type=upgrade'));
      else confirmDialog('Downgrade to Starter?', 'You\'ll keep Pro until Aug 01, then move to the free plan.', 'Downgrade', () => toast('Plan scheduled', 'Downgrade takes effect Aug 01.', 'info'), true);
    }));
    $$('.js-inv', root).forEach(b => b.addEventListener('click', () => toast('Invoice downloading', 'PDF saved to your downloads.', 'info')));
    $('.js-manage', root).addEventListener('click', () => toast('Subscription portal', 'Stripe customer portal would open here.', 'info'));
    $('.js-editcard', root).addEventListener('click', () => toast('Payment method', 'Card update form would open here.', 'info'));
  },
};

/* ============================================================
   21 · SETTINGS
   ============================================================ */
Pages.settings = {
  title: 'Settings',
  render: () => `
    ${pageHead('Settings', 'Configure your account, workspace and preferences.')}
    <div class="settings-layout">
      <nav class="set-nav">
        ${[['user', 'Account'], ['sparkles', 'Preferences'], ['bell', 'Notifications'], ['users', 'Members'], ['lock', 'Security'], ['code', 'API keys'], ['alert', 'Danger zone']].map(([ic, l], i) =>
          `<button class="side-link js-setnav ${i === 0 ? 'active' : ''}" data-s="${l}">${icon(ic)}${l}</button>`).join('')}
      </nav>
      <div class="js-setbody"></div>
    </div>`,
  mount(root) {
    const sections = {
      Account: () => `
        <div class="card mb-4">
          <h3 class="h3 mb-4">Profile</h3>
          <div class="row mb-5"><span class="avatar avatar-lg">JR</span>
            <div><button class="btn btn-outline btn-sm js-toast" data-t="Photo upload">Change photo</button>
            <p class="hint mt-2">PNG or JPG, at least 400×400.</p></div></div>
          <div class="grid grid-2" style="gap:0 16px">
            <div class="field"><label>Full name</label><input class="input" value="Jordan Reyes"></div>
            <div class="field"><label>Role</label><input class="input" value="Creative Director"></div>
            <div class="field"><label>Email</label><input class="input" value="jordan@studio.co" type="email"></div>
            <div class="field"><label>Time zone</label><select class="select"><option>(GMT+5:30) India</option><option>(GMT-8) Pacific</option><option>(GMT) London</option></select></div>
          </div>
          <button class="btn btn-primary js-toast" data-t="Profile saved">Save changes</button>
        </div>`,
      Preferences: () => `
        <div class="card">
          <h3 class="h3 mb-4">Workspace preferences</h3>
          ${[['Default studio on launch', 'Open the AI Workspace when you sign in', true], ['Autosave generations to library', 'Every output is stored automatically', true], ['High-quality previews', 'Uses more bandwidth for sharper thumbnails', true], ['Reduce motion', 'Minimize animations across the app', false], ['Sound effects', 'Subtle audio feedback on completions', false]].map(([t, d, on]) => `
            <div class="row-between" style="padding:14px 0;border-bottom:1px solid var(--border-soft)">
              <div><b class="small">${t}</b><p class="muted small">${d}</p></div>
              <span class="switch"><input type="checkbox" ${on ? 'checked' : ''}><i></i></span>
            </div>`).join('')}
        </div>`,
      Notifications: () => `
        <div class="card">
          <h3 class="h3 mb-4">Notification rules</h3>
          ${[['Render completions', 'When a generation finishes', true, true], ['Comments & mentions', 'When someone replies to you', true, true], ['Team activity', 'Joins, shares and edits', true, false], ['Credit alerts', 'When credits run low', true, true], ['Product updates', 'New models and features', false, true]].map(([t, d, app, email]) => `
            <div class="row-between wrap" style="padding:14px 0;border-bottom:1px solid var(--border-soft)">
              <div style="flex:1;min-width:180px"><b class="small">${t}</b><p class="muted small">${d}</p></div>
              <label class="row small" style="gap:6px">In-app <span class="switch"><input type="checkbox" ${app ? 'checked' : ''}><i></i></span></label>
              <label class="row small" style="gap:6px">Email <span class="switch"><input type="checkbox" ${email ? 'checked' : ''}><i></i></span></label>
            </div>`).join('')}
        </div>`,
      Members: () => `
        <div class="card">
          <div class="row-between mb-4"><h3 class="h3">Workspace members</h3><button class="btn btn-primary btn-sm js-invite2">${icon('plus')} Invite</button></div>
          ${[['JR', 'Jordan Reyes', 'jordan@studio.co', 'Owner'], ['MK', 'Mira Kato', 'mira@kato.design', 'Editor'], ['AL', 'Alex Lin', 'alex@linworks.com', 'Editor'], ['TS', 'Theo Sanders', 'theo@novalabs.io', 'Viewer']].map(([av, n, e, r]) => `
            <div class="row" style="padding:12px 0;border-bottom:1px solid var(--border-soft)">
              <span class="avatar avatar-sm">${av}</span>
              <div style="flex:1"><b class="small">${n}</b><p class="muted small">${e}</p></div>
              <select class="select" style="width:110px;height:32px;font-size:12.5px" ${r === 'Owner' ? 'disabled' : ''}><option ${r === 'Owner' ? 'selected' : ''}>Owner</option><option ${r === 'Editor' ? 'selected' : ''}>Editor</option><option ${r === 'Viewer' ? 'selected' : ''}>Viewer</option></select>
            </div>`).join('')}
        </div>`,
      Security: () => `
        <div class="card mb-4">
          <h3 class="h3 mb-4">Password</h3>
          <div class="field"><label>Current password</label><input class="input" type="password" placeholder="Current password"></div>
          <div class="grid grid-2" style="gap:0 16px">
            <div class="field"><label>New password</label><input class="input" type="password"></div>
            <div class="field"><label>Confirm</label><input class="input" type="password"></div>
          </div>
          <button class="btn btn-primary js-toast" data-t="Password updated">Update password</button>
        </div>
        <div class="card">
          <div class="row-between"><div><h3 class="h3">Two-factor authentication</h3><p class="muted small mt-2">Add an extra layer of protection with an authenticator app.</p></div>
          <button class="btn btn-outline js-toast" data-t="2FA setup">Enable 2FA</button></div>
        </div>`,
      'API keys': () => `
        <div class="card">
          <div class="row-between mb-4"><div><h3 class="h3">API keys</h3><p class="muted small mt-2">Programmatic access for the Jackgen API (Studio plan).</p></div>
          <button class="btn btn-primary btn-sm js-newkey">${icon('plus')} New key</button></div>
          <div class="table-wrap">
            <table><thead><tr><th>Name</th><th>Key</th><th>Created</th><th></th></tr></thead>
            <tbody>
              <tr><td>Production</td><td class="mono">jg_live_********3f2a</td><td class="muted">Mar 2026</td><td style="text-align:right"><button class="btn btn-icon btn-ghost js-revoke" data-tip="Revoke">${icon('trash')}</button></td></tr>
              <tr><td>Staging</td><td class="mono">jg_test_********91cc</td><td class="muted">May 2026</td><td style="text-align:right"><button class="btn btn-icon btn-ghost js-revoke" data-tip="Revoke">${icon('trash')}</button></td></tr>
            </tbody></table>
          </div>
        </div>`,
      'Danger zone': () => `
        <div class="card" style="border-color:rgba(208,59,59,.35)">
          <h3 class="h3 mb-4" style="color:#f08a8a">Danger zone</h3>
          <div class="row-between wrap mb-4" style="gap:12px"><div><b class="small">Export all data</b><p class="muted small">Download every asset, project and prompt you own.</p></div>
            <button class="btn btn-outline js-toast" data-t="Export started">Export data</button></div>
          <hr class="divider">
          <div class="row-between wrap" style="gap:12px"><div><b class="small">Delete account</b><p class="muted small">Permanent. All assets and projects will be erased after 30 days.</p></div>
            <button class="btn btn-danger js-delacct">Delete account</button></div>
        </div>`,
    };
    const body = $('.js-setbody', root);
    function show(name) {
      body.innerHTML = `<div class="page">${sections[name]()}</div>`;
      $$('.js-toast', body).forEach(b => b.addEventListener('click', () => toast(b.dataset.t, 'Changes applied to your account.', 'success')));
      const inv = $('.js-invite2', body); if (inv) inv.addEventListener('click', inviteModal);
      const nk = $('.js-newkey', body); if (nk) nk.addEventListener('click', () => toast('API key created', 'jg_live_…d41b copied to clipboard.', 'info'));
      $$('.js-revoke', body).forEach(b => b.addEventListener('click', () => confirmDialog('Revoke API key?', 'Apps using this key will lose access immediately.', 'Revoke', () => toast('Key revoked', '', 'info'), true)));
      const del = $('.js-delacct', body); if (del) del.addEventListener('click', () => confirmDialog('Delete your account?', 'This is permanent. Type-to-confirm would be required in production.', 'Delete forever', () => toast('Account scheduled for deletion', 'You have 30 days to change your mind.', 'error'), true));
    }
    $$('.js-setnav', root).forEach(b => b.addEventListener('click', () => {
      $$('.js-setnav', root).forEach(x => x.classList.remove('active')); b.classList.add('active');
      show(b.dataset.s);
    }));
    show('Account');
  },
};

/* ============================================================
   22 · HELP CENTER
   ============================================================ */
Pages.help = {
  title: 'Help Center',
  render: () => `
    <div class="center" style="max-width:640px;margin:0 auto var(--s7)">
      <h1 class="h1 mb-2">How can we help?</h1>
      <p class="muted mb-5">Search the docs or browse by topic.</p>
      <div class="input-wrap">${icon('search')}<input class="input js-hsearch" placeholder="Search articles, e.g. 'credits'…" style="height:48px;border-radius:14px"></div>
    </div>
    <div class="grid grid-4 stagger mb-6 js-cats">
      ${DB.helpArticles.map(c => `
        <div class="card">
          <h4 class="h4 mb-2">${c.cat}</h4>
          <div class="col" style="gap:6px">
            ${c.items.map(a => `<a class="small js-article" style="color:var(--text-secondary);cursor:pointer;display:flex;gap:6px;align-items:center">${icon('fileText', 13)} ${a}</a>`).join('')}
          </div>
        </div>`).join('')}
    </div>
    <h3 class="h3 mb-4">Frequently asked</h3>
    <div class="accordion mb-6">
      ${DB.faqs.map(f => `
        <div class="acc-item">
          <button class="acc-head">${esc(f.q)} ${icon('chevronDown')}</button>
          <div class="acc-body"><div class="acc-body-inner">${esc(f.a)}</div></div>
        </div>`).join('')}
    </div>
    <div class="card row-between wrap" style="gap:16px">
      <div class="row">
        <div class="feature-ico" style="margin:0;background:rgba(6,182,212,.12);color:#67e8f9">${icon('chat')}</div>
        <div><b>Still stuck?</b><p class="muted small">Our support team replies within 4 hours on Pro plans.</p></div>
      </div>
      <div class="row"><button class="btn btn-outline js-mail">${icon('mail')} Email support</button>
      <a class="btn btn-primary" href="#/app/chat">${icon('chat')} Ask the assistant</a></div>
    </div>`,
  mount(root) {
    wireTabs(root);
    $$('.js-article', root).forEach(a => a.addEventListener('click', () => {
      modal(`<h3 class="h3 mb-2">${esc(a.textContent.trim())}</h3>
        <p class="text-2 small" style="line-height:1.8;margin-bottom:18px">This is a demo article. In production this opens the full doc with steps, screenshots and video walkthroughs. The complete knowledge base ships with backend integration.</p>
        <div class="row" style="justify-content:space-between">
          <span class="muted small">Was this helpful?</span>
          <div class="row"><button class="btn btn-sm btn-outline js-close" onclick="toast('Thanks for the feedback!','')">Yes</button><button class="btn btn-sm btn-ghost js-close">Not really</button></div>
        </div>`);
    }));
    $('.js-mail', root).addEventListener('click', () => toast('Opening mail', 'support@jackgen.ai', 'info'));
    $('.js-hsearch', root).addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      $$('.js-cats .card', root).forEach(c => {
        c.style.display = !q || c.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  },
};

/* ============================================================
   23 · PROFILE
   ============================================================ */
Pages.profile = {
  title: 'Profile',
  render: () => `
    <div class="card mb-4" style="background:linear-gradient(135deg,rgba(79,70,229,.18),rgba(236,72,153,.08)),var(--surface)">
      <div class="row wrap" style="gap:20px">
        <span class="avatar avatar-lg">JR</span>
        <div style="flex:1;min-width:200px">
          <div class="row wrap" style="gap:10px"><h2 class="h2">Jordan Reyes</h2><span class="badge badge-purple">${icon('star')} Pro</span></div>
          <p class="muted">Creative Director · Reyes Studio · joined Jan 2025</p>
        </div>
        <div class="row">
          <button class="btn btn-outline js-editp">${icon('edit')} Edit profile</button>
          <button class="btn btn-primary js-sharep">${icon('external')} Share portfolio</button>
        </div>
      </div>
      <div class="row wrap mt-5" style="gap:32px">
        ${[['4,812', 'Generations'], ['86', 'Shared works'], ['1.2k', 'Followers'], ['214', 'Following']].map(([v, l]) => `
          <div><b class="h3 mono">${v}</b><p class="muted small">${l}</p></div>`).join('')}
      </div>
    </div>
    <div class="tabs">
      <button class="tab active" data-tab="works">Public works</button>
      <button class="tab" data-tab="liked">Liked</button>
      <button class="tab" data-tab="activity">Activity</button>
    </div>
    <div data-tab-panel="works"><div class="grid grid-4 stagger">${DB.assets.slice(0, 8).map(a => assetTile(a)).join('')}</div></div>
    <div data-tab-panel="liked" style="display:none"><div class="grid grid-4">${DB.assets.slice(4, 8).map(a => assetTile(a)).join('')}</div></div>
    <div data-tab-panel="activity" style="display:none">
      <div class="card card-pad-0" style="padding:8px">
        ${[['sparkles', 'Generated 4 images in Image Studio', '2h ago'], ['users', 'Shared "Dusk city" to the community', '5h ago'], ['heart', 'Liked Mira Kato\'s neon rain study', '9h ago'], ['folder', 'Created project "Echo Podcast Intro"', '2d ago'], ['zap', 'Upgraded to the Pro plan', '1w ago']].map(([ic, t, when]) => `
          <div class="notif-row"><div class="notif-ico" style="background:rgba(79,70,229,.13);color:#a5b4fc">${icon(ic)}</div>
          <div style="flex:1"><p class="small text-2">${t}</p></div><span class="muted" style="font-size:11.5px">${when}</span></div>`).join('')}
      </div>
    </div>`,
  mount(root) {
    wireTabs(root); wireAssetTiles(root);
    $('.js-editp', root).addEventListener('click', () => navigate('#/app/settings'));
    $('.js-sharep', root).addEventListener('click', () => toast('Portfolio link copied', 'jackgen.ai/@jordanreyes', 'info'));
  },
};

/* ============================================================
   24 · GLOBAL SEARCH
   ============================================================ */
Pages.search = {
  title: 'Search',
  render: () => `
    <div style="max-width:760px;margin:0 auto">
      <div class="input-wrap mb-5">${icon('search')}<input class="input js-q" placeholder="Search assets, projects, templates, people…" style="height:52px;border-radius:14px;font-size:15px" autofocus></div>
      <div class="row wrap mb-5" style="gap:8px">
        ${['All', 'Assets', 'Projects', 'Templates', 'People'].map((c, i) => `<button class="chip ${i === 0 ? 'active' : ''}">${c}</button>`).join('')}
      </div>
      <div class="js-results">
        <div class="empty">
          <div class="empty-ico">${icon('search')}</div>
          <h3 class="h3">Search everything</h3>
          <p class="muted small">Try "nebula", "teaser" or "podcast" — or press <span class="kbd">Ctrl</span> <span class="kbd">K</span> anywhere.</p>
        </div>
      </div>
    </div>`,
  mount(root) {
    wireTabs(root);
    const q = $('.js-q', root), res = $('.js-results', root);
    q.addEventListener('input', () => {
      const v = q.value.toLowerCase().trim();
      if (!v) { res.innerHTML = `<div class="empty"><div class="empty-ico">${icon('search')}</div><h3 class="h3">Search everything</h3><p class="muted small">Try "nebula", "teaser" or "podcast".</p></div>`; return; }
      const assets = DB.assets.filter(a => a.name.toLowerCase().includes(v));
      const projects = DB.projects.filter(p => p.name.toLowerCase().includes(v));
      const templates = DB.templates.filter(t => t.name.toLowerCase().includes(v));
      if (!assets.length && !projects.length && !templates.length) {
        res.innerHTML = `<div class="empty"><div class="empty-ico">${icon('x')}</div><h3 class="h3">No results for "${esc(q.value)}"</h3><p class="muted small">Check the spelling or try a broader term.</p></div>`;
        return;
      }
      let html = '';
      if (projects.length) html += `<div class="cmdk-group" style="padding-left:0">Projects</div>` + projects.map(p => `
        <a class="card card-hover row mb-2" href="#/app/projects" style="padding:14px 16px">${icon('folder')}<div style="flex:1"><b class="small">${esc(p.name)}</b><p class="muted small">${p.type} · ${p.items} items</p></div><span class="badge badge-cyan">${p.status}</span></a>`).join('');
      if (assets.length) html += `<div class="cmdk-group" style="padding-left:0">Assets</div><div class="grid grid-4 mb-4">${assets.map(a => assetTile(a)).join('')}</div>`;
      if (templates.length) html += `<div class="cmdk-group" style="padding-left:0">Templates</div>` + templates.map(t => `
        <a class="card card-hover row mb-2" href="#/app/templates" style="padding:14px 16px">${icon('layout')}<div style="flex:1"><b class="small">${esc(t.name)}</b><p class="muted small">${t.cat} · by ${esc(t.by)}</p></div>${icon('chevronRight')}</a>`).join('');
      res.innerHTML = html;
      wireAssetTiles(res);
    });
  },
};

/* ============================================================
   25 · ADMIN PANEL
   ============================================================ */
Pages.admin = {
  title: 'Admin',
  render: () => `
    ${pageHead('Admin Panel', 'Platform health, users and moderation.', `<span class="badge badge-crit">${icon('shield')} Admin only</span>`)}
    <div class="grid grid-4 stagger mb-4">
      ${[['Total users', '241,882', '+2,214 this week'], ['MRR', '$412,940', '+4.1% MoM'], ['Renders / day', '1.82M', 'p95 latency 3.1s'], ['Open reports', '14', '3 urgent']].map(([l, v, d]) => `
        <div class="card stat"><span class="stat-label">${l}</span><span class="stat-value mono" style="font-size:26px">${v}</span><span class="muted small">${d}</span></div>`).join('')}
    </div>
    <div class="tabs">
      <button class="tab active" data-tab="users">Users</button>
      <button class="tab" data-tab="mod">Moderation queue</button>
      <button class="tab" data-tab="sys">System status</button>
    </div>
    <div data-tab-panel="users">
      <div class="table-wrap">
        <table>
          <thead><tr><th>User</th><th>Plan</th><th>Status</th><th>Joined</th><th>Generations</th><th></th></tr></thead>
          <tbody>
            ${DB.adminUsers.map(u => `
              <tr><td><b style="color:var(--text-primary)">${esc(u.name)}</b><br><span class="muted small">${esc(u.email)}</span></td>
              <td><span class="badge ${u.plan === 'Studio' ? 'badge-purple' : u.plan === 'Pro' ? 'badge-indigo' : 'badge-muted'}">${u.plan}</span></td>
              <td><span class="badge ${u.status === 'Active' ? 'badge-good' : u.status === 'Suspended' ? 'badge-crit' : 'badge-warn'}">${u.status}</span></td>
              <td class="muted">${u.joined}</td><td class="mono">${u.gens}</td>
              <td style="text-align:right"><button class="btn btn-icon btn-ghost js-umenu">${icon('more')}</button></td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="pagination mt-4">
        <button class="page-btn">${icon('chevronLeft', 14)}</button>
        <button class="page-btn active">1</button><button class="page-btn">2</button><button class="page-btn">3</button><span class="muted small">… 40,314</span>
        <button class="page-btn">${icon('chevronRight', 14)}</button>
      </div>
    </div>
    <div data-tab-panel="mod" style="display:none">
      <div class="card card-pad-0" style="padding:8px">
        ${[['Reported image — possible trademark', 'Flagged by 3 users · 2h ago', 'warn'], ['Community post — spam links', 'Auto-flagged · 5h ago', 'crit'], ['Voice clone request — consent check', 'Manual review required · 1d ago', 'warn']].map(([t, d, sev]) => `
          <div class="notif-row">
            <div class="notif-ico" style="background:${sev === 'crit' ? 'rgba(208,59,59,.13)' : 'rgba(250,178,25,.12)'};color:${sev === 'crit' ? '#f08a8a' : '#fbc95c'}">${icon('alert')}</div>
            <div style="flex:1"><b class="small">${t}</b><p class="muted small">${d}</p></div>
            <div class="row"><button class="btn btn-sm btn-outline js-appr">Approve</button><button class="btn btn-sm btn-danger js-rem">Remove</button></div>
          </div>`).join('')}
      </div>
    </div>
    <div data-tab-panel="sys" style="display:none">
      <div class="grid grid-2">
        ${[['JG Vision XL', 'Operational', 99.98], ['JG Motion', 'Operational', 99.91], ['JG Voice / Compose', 'Operational', 99.95], ['API Gateway', 'Degraded — elevated latency', 97.2]].map(([n, s, up]) => `
          <div class="card row-between">
            <div><b class="small">${n}</b><p class="muted small">${s}</p></div>
            <div class="center"><b class="mono" style="color:${up > 99 ? 'var(--good)' : 'var(--warning)'}">${up}%</b><p class="muted" style="font-size:11px">30-day uptime</p></div>
          </div>`).join('')}
      </div>
    </div>`,
  mount(root) {
    wireTabs(root);
    $$('.js-umenu', root).forEach(b => attachMenu(b, `
      <button data-act="view">${icon('eye')} View account</button>
      <button data-act="impersonate">${icon('user')} Impersonate</button>
      <hr><button data-act="suspend" class="danger">${icon('alert')} Suspend</button>`,
      act => toast(act === 'suspend' ? 'User suspended' : 'Action: ' + act, 'Admin action logged.', act === 'suspend' ? 'error' : 'info')));
    $$('.js-appr', root).forEach(b => b.addEventListener('click', () => { b.closest('.notif-row').remove(); toast('Content approved', 'Removed from the queue.'); }));
    $$('.js-rem', root).forEach(b => b.addEventListener('click', () => { b.closest('.notif-row').remove(); toast('Content removed', 'The author has been notified.', 'error'); }));
  },
};
