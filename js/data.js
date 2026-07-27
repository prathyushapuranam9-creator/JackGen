/* ============================================================
   Jacksfield — Mock data layer
   Realistic data for the demo; swap for a real API later.
   ============================================================ */

const DB = {

  user: {
    name: 'Jordan Reyes',
    email: 'jordan@studio.co',
    role: 'Creative Director',
    plan: 'Pro',
    credits: 1240,
    creditsMax: 2000,
    initials: 'JR',
  },

  /* Gradient seeds for generated-asset thumbnails (no external images) */
  gradients: [
    ['#312e81','#7c3aed','#0ea5e9'], ['#831843','#be185d','#f59e0b'],
    ['#064e3b','#0d9488','#38bdf8'], ['#1e1b4b','#4f46e5','#ec4899'],
    ['#7c2d12','#ea580c','#facc15'], ['#0c4a6e','#0284c7','#a5f3fc'],
    ['#4a044e','#a21caf','#f472b6'], ['#14532d','#16a34a','#bef264'],
    ['#111827','#475569','#94a3b8'], ['#450a0a','#dc2626','#fb923c'],
    ['#172554','#2563eb','#22d3ee'], ['#3b0764','#9333ea','#c4b5fd'],
  ],

  projects: [
    { id:'p1', name:'Nebula Brand Launch',  type:'Campaign',  items:34, status:'Active',   updated:'2h ago',   team:['JR','MK','AL'], progress:72 },
    { id:'p2', name:'Solstice Product Film',type:'Video',     items:12, status:'In review', updated:'5h ago',  team:['JR','TS'],      progress:45 },
    { id:'p3', name:'Aurora App Concepts',  type:'Images',    items:86, status:'Active',   updated:'Yesterday',team:['MK'],           progress:90 },
    { id:'p4', name:'Echo Podcast Intro',   type:'Audio',     items:6,  status:'Draft',    updated:'2d ago',   team:['JR','AL','TS','MK'], progress:20 },
    { id:'p5', name:'Q3 Pitch Deck',        type:'Docs',      items:18, status:'Complete', updated:'4d ago',   team:['AL'],           progress:100 },
    { id:'p6', name:'Orbit Site Redesign',  type:'Web',       items:41, status:'Active',   updated:'1w ago',   team:['TS','JR'],      progress:58 },
  ],

  assets: [
    { id:'a1',  name:'Reef nebula — orbital shot', kind:'image', size:'2.4 MB', dur:null, created:'Today',      seed:0,  img:'assets/studio-1.jpg' },
    { id:'a2',  name:'Deep sea drift — 1080p loop', kind:'video', size:'5.2 MB', dur:'0:10', created:'Today',    seed:1,  vid:'assets/video-1.mp4' },
    { id:'a3',  name:'Ambient intro track',     kind:'audio', size:'8.9 MB', dur:'6:13',  created:'Yesterday',  seed:2,  aud:'assets/audio-1.mp3' },
    { id:'a4',  name:'Fjord overlook — matte study', kind:'image', size:'6.8 MB', dur:null, created:'Yesterday', seed:3,  img:'assets/studio-2.jpg' },
    { id:'a5',  name:'Cinematic launch teaser',  kind:'video', size:'5.2 MB', dur:'0:10', created:'2d ago',     seed:4,  vid:'assets/video-2.mp4' },
    { id:'a6',  name:'Emerald falls concept',   kind:'image', size:'3.1 MB', dur:null,    created:'2d ago',     seed:5,  img:'assets/studio-3.jpg' },
    { id:'a7',  name:'Synth groove — demo mix', kind:'audio', size:'7.8 MB', dur:'5:25',  created:'3d ago',     seed:6,  aud:'assets/audio-2.mp3' },
    { id:'a8',  name:'Shark fin cove keyframe', kind:'image', size:'5.5 MB', dur:null,    created:'3d ago',     seed:7,  img:'assets/studio-4.jpg' },
  ],

  templates: [
    { id:'t1', name:'Product Launch Kit',     cat:'Marketing',    by:'Jacksfield Studio', uses:'12.4k', pro:false, seed:3,  img:'assets/tpl-b.jpg' },
    { id:'t2', name:'Cinematic Teaser',       cat:'Video',        by:'Nova Labs',       uses:'8.1k',  pro:true,  seed:4,  img:'assets/tpl-a.jpg' },
    { id:'t3', name:'SaaS Pitch Deck',        cat:'Presentation', by:'Deckcraft',       uses:'21.7k', pro:false, seed:11, img:'assets/tpl-c.jpg' },
    { id:'t4', name:'Podcast Identity Pack',  cat:'Audio',        by:'Waveform Co',     uses:'5.3k',  pro:true,  seed:2,  img:'assets/tpl-h.jpg' },
    { id:'t5', name:'Social Story Bundle',    cat:'Marketing',    by:'Jacksfield Studio', uses:'32.9k', pro:false, seed:1,  img:'assets/tpl-e.jpg' },
    { id:'t6', name:'3D Gradient Posters',    cat:'Images',       by:'Prism Studio',    uses:'9.8k',  pro:true,  seed:0,  img:'assets/tpl-f.jpg' },
    { id:'t7', name:'Landing Page Starter',   cat:'Web',          by:'Framecraft',      uses:'14.2k', pro:false, seed:10, img:'assets/tpl-g.jpg' },
    { id:'t8', name:'Brand Guidelines Doc',   cat:'Documents',    by:'Jacksfield Studio', uses:'7.6k',  pro:true,  seed:8,  img:'assets/tpl-d.jpg' },
  ],

  /* AI model connectors — routed by the JACK AI Director.
     Users never pick these directly; the Director selects per request.
     Versions current as of July 2026. */
  connectors: [
    { cat:'Reasoning Models', ico:'chat', tint:'indigo',
      blurb:'Prompt rewriting, story planning, script generation, workflow orchestration, camera language and task decomposition.',
      items:[
        { name:'GPT-5.6',              provider:'OpenAI',            ver:'gpt-5.6',           status:'Live' },
        { name:'Claude Fable 5',       provider:'Anthropic',         ver:'claude-fable-5',    status:'Live' },
        { name:'Claude Opus 5',        provider:'Anthropic',         ver:'claude-opus-5',     status:'Live' },
        { name:'Claude Sonnet 5',      provider:'Anthropic',         ver:'claude-sonnet-5',   status:'Live' },
        { name:'Gemini 3.1 Pro',       provider:'Google',            ver:'gemini-3.1-pro',    status:'Live' },
        { name:'Qwen3.7-Max',          provider:'Alibaba',           ver:'qwen3.7-max',       status:'Live' },
        { name:'DeepSeek V4 Pro',      provider:'DeepSeek',          ver:'deepseek-v4-pro',   status:'Live' },
        { name:'Llama 4 Maverick',     provider:'Meta',              ver:'llama-4-maverick',  status:'Live' },
        { name:'Mistral Large 3',      provider:'Mistral AI',        ver:'mistral-large-2512',status:'Live' },
      ]},
    { cat:'Image Models', ico:'image', tint:'cyan',
      blurb:'Text-to-image, image-to-image, inpainting, outpainting, style transfer, face restoration, super resolution and brand consistency.',
      items:[
        { name:'GPT Image 2',            provider:'OpenAI',            ver:'gpt-image-2',       status:'Live' },
        { name:'FLUX.2 Pro / Kontext',   provider:'Black Forest Labs', ver:'flux-2-pro',        status:'Live' },
        { name:'Nano Banana 2',          provider:'Google',            ver:'gemini-3.1-flash-image', status:'Live' },
        { name:'Ideogram 4.0',           provider:'Ideogram',          ver:'v4.0',              status:'Live' },
        { name:'Recraft V4.1',           provider:'Recraft',           ver:'recraft-v4.1',      status:'Live' },
        { name:'Seedream 5.0 Pro',       provider:'ByteDance',         ver:'seedream-5.0-pro',  status:'Live' },
        { name:'Stable Diffusion 4',     provider:'Stability AI',      ver:'sd4-ultra',         status:'Live' },
        { name:'Community LoRAs',        provider:'Open ecosystem',    ver:'10k+ styles',       status:'Live' },
      ]},
    { cat:'Video Models', ico:'film', tint:'purple',
      blurb:'Text-to-video, image-to-video, cinematic motion, video extension, AI cinematography and motion interpolation.',
      items:[
        { name:'Sora 2',            provider:'OpenAI',    ver:'sora-2',        status:'Limited' },
        { name:'Veo 3.1',           provider:'Google',    ver:'veo-3.1',       status:'Live' },
        { name:'Kling 3.0 Omni',    provider:'Kuaishou',  ver:'kling-v3',      status:'Live' },
        { name:'Seedance 2.5',      provider:'ByteDance', ver:'seedance-2.5',  status:'Limited' },
        { name:'Wan 2.7',           provider:'Alibaba',   ver:'wan-2.7',       status:'Live' },
        { name:'Hailuo 2.3',        provider:'MiniMax',   ver:'hailuo-2.3',    status:'Live' },
        { name:'Runway Gen-4.5',    provider:'Runway',    ver:'gen-4.5',       status:'Live' },
        { name:'Luma Ray3.14',      provider:'Luma AI',   ver:'ray-3.14',      status:'Live' },
        { name:'Vidu Q3',           provider:'Shengshu',  ver:'vidu-q3',       status:'Live' },
        { name:'PixVerse V6',       provider:'PixVerse',  ver:'pixverse-v6',   status:'Live' },
        { name:'Pika 2.5',          provider:'Pika Labs', ver:'v2.5',          status:'Live' },
      ]},
    { cat:'Audio Models', ico:'mic', tint:'pink',
      blurb:'Natural speech in 40+ languages, dubbing, sound design and original music generation.',
      items:[
        { name:'ElevenLabs v3',        provider:'ElevenLabs', ver:'eleven_v3',            status:'Live' },
        { name:'Gemini 3.1 Flash TTS', provider:'Google',     ver:'gemini-3.1-flash-tts', status:'Live' },
        { name:'OpenAI TTS',           provider:'OpenAI',     ver:'gpt-4o-mini-tts',      status:'Live' },
        { name:'Cartesia Sonic 3.5',   provider:'Cartesia',   ver:'sonic-3.5',            status:'Live' },
        { name:'Suno v5.5',            provider:'Suno',       ver:'v5.5',                 status:'Limited' },
        { name:'Udio v1.5',            provider:'Udio',       ver:'v1.5',                 status:'Limited' },
      ]},
    { cat:'3D Models', ico:'layers', tint:'indigo',
      blurb:'Text-to-3D and image-to-3D asset generation with clean topology and PBR materials.',
      items:[
        { name:'Tripo H3.1',      provider:'Tripo AI',  ver:'tripo-h3.1',     status:'Live' },
        { name:'TRELLIS.2',       provider:'Microsoft', ver:'open-source',    status:'Live' },
        { name:'Hunyuan3D 3.1',   provider:'Tencent',   ver:'hunyuan-3d-3.1', status:'Live' },
        { name:'Meshy-6',         provider:'Meshy',     ver:'meshy-6',        status:'Live' },
        { name:'Rodin Gen-2.5',   provider:'Deemos',    ver:'gen-2.5',        status:'Live' },
      ]},
    { cat:'Avatar & Lip Sync', ico:'users', tint:'cyan',
      blurb:'Talking avatars, digital humans and frame-accurate lip synchronization.',
      items:[
        { name:'HeyGen Avatar V',   provider:'HeyGen',    ver:'avatar-v',   status:'Live' },
        { name:'MuseTalk 1.5',      provider:'Tencent',   ver:'v1.5',       status:'Live' },
        { name:'Sync sync-3',       provider:'Sync Labs', ver:'sync-3',     status:'Live' },
        { name:'OmniHuman 1.5',     provider:'ByteDance', ver:'v1.5',       status:'Limited' },
      ]},
    { cat:'Enhancement Tools', ico:'wand', tint:'purple',
      blurb:'Upscaling, restoration and pro-grade finishing passes on any output.',
      items:[
        { name:'Topaz Gigapixel Pro',      provider:'Topaz Labs', ver:'wonder-3',        status:'Live' },
        { name:'Magnific Precision V2',    provider:'Magnific',   ver:'precision-v2',    status:'Live' },
        { name:'Photoshop / Firefly API',  provider:'Adobe',      ver:'firefly-image-5', status:'Live' },
      ]},
  ],

  notifications: [
    { id:'n1', kind:'success', title:'Render complete',            body:'"Product orbit loop" finished rendering in 1080p.',            time:'2m ago',  unread:true },
    { id:'n2', kind:'comment', title:'Mira commented',             body:'"Love the palette on Aurora 04 — can we try a warmer dusk?"',  time:'26m ago', unread:true },
    { id:'n3', kind:'team',    title:'Alex joined Nebula Launch',  body:'Alex Lin accepted your invite as an editor.',                   time:'1h ago',  unread:true },
    { id:'n4', kind:'billing', title:'Credits running low',        body:'You have used 62% of your monthly generation credits.',        time:'3h ago',  unread:false },
    { id:'n5', kind:'system',  title:'JG Motion v2.0 released',    body:'New camera controls and 1080p output are now available.',      time:'Yesterday', unread:false },
    { id:'n6', kind:'success', title:'Export ready',               body:'Your Q3 Pitch Deck was exported to PDF.',                      time:'2d ago',  unread:false },
  ],

  community: [
    { id:'c1', user:'Mira Kato',    handle:'@mirakato',  time:'3h',  seed:6,  title:'Dusk city — neon rain study',      likes:842,  comments:57, remix:120 },
    { id:'c2', user:'Theo Sanders', handle:'@theos',     time:'6h',  seed:4,  title:'Cinematic teaser built with JG Motion', likes:1290, comments:104, remix:311 },
    { id:'c3', user:'Alex Lin',     handle:'@alexlin',   time:'9h',  seed:0,  title:'Glass orb series, prompt in thread', likes:634,  comments:41, remix:98 },
    { id:'c4', user:'Priya Nair',   handle:'@priyacreates', time:'14h', seed:7, title:'Solstice palette experiments',    likes:428,  comments:22, remix:63 },
    { id:'c5', user:'Sam Ortega',   handle:'@samortega', time:'1d',  seed:11, title:'Full brand kit in one afternoon',   likes:1877, comments:203, remix:540 },
    { id:'c6', user:'Lena Voss',    handle:'@lenavoss',  time:'1d',  seed:2,  title:'Ambient loops for focus sessions',  likes:512,  comments:34, remix:71 },
  ],

  invoices: [
    { id:'INV-2041', date:'Jul 01, 2026', amount:'$29.00', status:'Paid' },
    { id:'INV-1987', date:'Jun 01, 2026', amount:'$29.00', status:'Paid' },
    { id:'INV-1902', date:'May 01, 2026', amount:'$29.00', status:'Paid' },
    { id:'INV-1846', date:'Apr 01, 2026', amount:'$19.00', status:'Paid' },
    { id:'INV-1790', date:'Mar 01, 2026', amount:'$19.00', status:'Refunded' },
  ],

  plans: [
    { name:'Starter', price:'$0',  per:'forever', popular:false, cta:'Current plan',
      feats:['200 credits / month','JG Vision standard model','720p exports','Community templates','1 project'] },
    { name:'Pro', price:'$29', per:'per month', popular:true, cta:'Upgrade to Pro',
      feats:['2,000 credits / month','All flagship models','4K image · 1080p video export','Priority render queue','Unlimited projects','Commercial license'] },
    { name:'Studio', price:'$99', per:'per month', popular:false, cta:'Contact sales',
      feats:['10,000 credits / month','Team workspace & roles','API access','Custom model fine-tuning','SSO & audit logs','Dedicated support'] },
  ],

  faqs: [
    { q:'What are generation credits?', a:'Every generation consumes credits based on the model and output settings — an image costs 2–8 credits, a video 40–120, an audio track 10–30. Credits reset at the start of each billing cycle and unused Pro credits roll over for one month.' },
    { q:'Can I use generated assets commercially?', a:'Yes — on Pro and Studio plans every asset you generate ships with a full commercial license. Starter-plan assets are licensed for personal and non-commercial use.' },
    { q:'Which models power Jacksfield?', a:'Jacksfield runs its own family of foundation models — JG Vision for images, JG Motion for video, JG Voice and JG Compose for audio, JG Draft for writing, and JG Code for development. You can pick a model per generation in any studio.' },
    { q:'How do team workspaces work?', a:'Studio plans include shared workspaces with roles (owner, editor, viewer), shared asset libraries, and real-time commenting. Invite teammates from Settings → Members.' },
    { q:'Can I cancel anytime?', a:'Yes. Downgrades take effect at the end of the current billing cycle and you keep access to everything you have generated.' },
  ],

  helpArticles: [
    { cat:'Getting started', items:['Create your first generation','Understanding credits','Workspace tour','Importing existing assets'] },
    { cat:'Studios', items:['Image Studio deep dive','Directing camera motion in Video Studio','Voice cloning safety & consent','Prompt writing guide'] },
    { cat:'Collaboration', items:['Inviting your team','Comments and approvals','Sharing to the community','Version history'] },
    { cat:'Account & billing', items:['Managing your subscription','Payment methods','Data export','Deleting your account'] },
  ],

  adminUsers: [
    { name:'Jordan Reyes', email:'jordan@studio.co',  plan:'Pro',     status:'Active',    joined:'Jan 2025', gens:'4,812' },
    { name:'Mira Kato',    email:'mira@kato.design',  plan:'Studio',  status:'Active',    joined:'Mar 2025', gens:'12,904' },
    { name:'Theo Sanders', email:'theo@novalabs.io',  plan:'Pro',     status:'Active',    joined:'Jun 2025', gens:'3,377' },
    { name:'Alex Lin',     email:'alex@linworks.com', plan:'Starter', status:'Suspended', joined:'Sep 2025', gens:'218' },
    { name:'Priya Nair',   email:'priya@create.studio', plan:'Studio', status:'Active',   joined:'Nov 2025', gens:'8,450' },
    { name:'Sam Ortega',   email:'sam@ortega.media',  plan:'Pro',     status:'Invited',   joined:'Jul 2026', gens:'—' },
  ],

  /* Dashboard charts */
  usage: {
    days: ['Jul 12','Jul 13','Jul 14','Jul 15','Jul 16','Jul 17','Jul 18','Jul 19','Jul 20','Jul 21','Jul 22','Jul 23','Jul 24','Jul 25'],
    images: [42, 38, 51, 47, 63, 22, 18, 55, 71, 66, 58, 74, 81, 69],
    videos: [6, 4, 9, 7, 11, 3, 2, 8, 13, 10, 9, 14, 12, 15],
  },
  creditsByStudio: [
    { label:'Image',  value: 486 },
    { label:'Video',  value: 214 },
    { label:'Audio',  value: 118 },
    { label:'Docs',   value: 64 },
    { label:'Code',   value: 38 },
  ],

  chatSeed: [
    { role:'ai', text:'Hey Jordan — I\'m your Jacksfield assistant. I can draft prompts, plan campaigns, summarize feedback, or kick off generations in any studio. What are we making today?' },
  ],

  chatReplies: [
    'Great direction. Here\'s a prompt you could run in Image Studio:\n\n"Ultra-wide product hero, floating glass device above a dark reflective surface, volumetric indigo-to-pink rim light, soft haze, premium tech-editorial style, 4K."\n\nWant me to send it to Image Studio with JG Vision XL?',
    'I\'d structure the campaign in three beats: a 12s teaser (Video Studio), a hero image set for social (Image Studio), and a launch page (JG Code). I can scaffold all three as one project — say the word.',
    'Based on your recent generations, warmer dusk palettes performed best with your audience. Try shifting the accent from cyan toward amber and re-running the top three frames.',
    'Done — I\'ve added that to the Nebula Brand Launch project notes. Anything else you want captured before the review tomorrow?',
  ],
};

/* Registered accounts (demo only — credentials live client-side) */
const ACCOUNTS = [
  { email: 'sudheerbabu.d@symbiosystech.com', password: 'Welcome#123!', name: 'Sudheer Babu' },
];

/* Mutable app state (persisted lightly) */
const State = {
  authed: false,
  onboarded: false,
  notifOpen: false,
  user: null,
  load() {
    try {
      const s = JSON.parse(localStorage.getItem('jackgen') || '{}');
      this.authed = !!s.authed; this.onboarded = !!s.onboarded; this.user = s.user || null;
    } catch (e) { /* fresh start */ }
  },
  save() {
    localStorage.setItem('jackgen', JSON.stringify({ authed: this.authed, onboarded: this.onboarded, user: this.user }));
  },
};
State.load();
