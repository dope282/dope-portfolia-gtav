// ---------------------------------------------------------------------------
// All editable content for the portfolio lives here.
// Swap the copy, links and `image` paths for your own. Images placed in the
// /public folder can be referenced as "/my-shot.jpg".
// ---------------------------------------------------------------------------

// Character-wheel / pause-menu navigation. `tx`/`ty` position each node on the
// radial wheel; `mono` is the single-letter glyph; `tag` is the wheel subtitle.
export const nav = [
  { id: 'about',      label: 'ABOUT',    color: '#4d8fc4', mono: 'M',  tag: 'Biography', tx: 0,    ty: -150 },
  { id: 'projects',   label: 'PROJECTS', color: '#6fae2f', mono: 'F',  tag: 'Missions',  tx: 130,  ty: -75 },
  { id: 'skills',     label: 'SKILLS',   color: '#ef8b27', mono: 'T',  tag: 'Stats',     tx: 130,  ty: 75 },
  { id: 'experience', label: 'MAP',      color: '#ec1e79', mono: 'L',  tag: 'Locations', tx: 0,    ty: 150 },
  { id: 'contact',    label: 'CONTACT',  color: '#21d4d4', mono: 'P',  tag: 'iFruit',    tx: -130, ty: 75 },
  { id: 'resume',     label: 'RESUME',   color: '#ffcf2b', mono: '$',  tag: 'Payday',    tx: -130, ty: -75 },
]

export const projects = [
  {
    code: '01',
    name: 'Night City Exchange',
    type: 'WEB APP',
    stars: '★★★★★',
    payout: '$320K',
    desc: 'Real-time crypto trading terminal with live charts and sub-second order routing.',
    tags: ['React', 'WebSocket', 'D3.js'],
    image: null, // e.g. "/projects/exchange.jpg"
  },
  {
    code: '02',
    name: 'Chrome Garage',
    type: '3D / WEBGL',
    stars: '★★★★★',
    payout: '$540K',
    desc: 'Browser-based 3D car configurator — swap paint, rims and body kits in real time.',
    tags: ['Three.js', 'Blender', 'GLSL'],
    image: null,
  },
  {
    code: '03',
    name: 'Vinewood Nights',
    type: 'BRAND SITE',
    stars: '★★★★☆',
    payout: '$210K',
    desc: 'Motion-heavy launch site for a nightlife brand, built for awards season.',
    tags: ['Next.js', 'GSAP', 'WebGL'],
    image: null,
  },
  {
    code: '04',
    name: 'Payday',
    type: 'MOBILE',
    stars: '★★★★☆',
    payout: '$180K',
    desc: 'Peer-to-peer payments app with split-the-bill and instant cashout.',
    tags: ['React Native', 'Node', 'Stripe'],
    image: null,
  },
]

export const skills = [
  { label: 'Frontend Engineering', value: 94 },
  { label: '3D / Blender',         value: 85 },
  { label: 'Three.js / WebGL',     value: 87 },
  { label: 'UI / UX Design',       value: 90 },
  { label: 'Backend / Node',       value: 92 },
  { label: 'DevOps / Cloud',       value: 75 },
]

export const tools = [
  'TypeScript', 'React', 'Next.js', 'Node', 'Three.js','Tailwind CSS','Express','MySQL','Git & GitHub', 'Blender',
  'GLSL', 'Figma', 'PostgreSQL', 'Docker', 'GSAP', 'AWS',
]

export const experience = [
  { num: '1', year: '2024-08  — 2024-12',  role: 'It Engineer', org: 'The National Library of Mongolia', note: 'Network and server work, Website development.', x: '62%', y: '34%' },
  { num: '2', year: '2025-01 — 2025-05', role: 'It Engineer',     org: 'Playhouse',   note: '',      x: '38%', y: '52%' },
  { num: '3', year: '2025-09 — 2026-03', role: 'Network Engineer',        org: 'SKYMEDIA',       note: '',             x: '26%', y: '72%' },
  { num: '4', year: '2026-03 — NOW',        role: 'It Engineer',                 org: 'Dreamers',             note: 'Logos, sites, and the occasional weekend heist.',                   x: '74%', y: '66%' },
]

export const contacts = [
  { label: 'Email',      icon: '@',  color: '#ec1e79', href: 'mailto:jaamaaj26@gmail.com' },
  { label: 'GitHub',     icon: 'G',  color: '#f5f5f0', href: '#' },
]

// Hero theme presets toggled by the VIBE chips.
export const themes = {
  neon: {
    bg: 'radial-gradient(circle at 72% 28%, rgba(236,30,121,.38), transparent 55%), radial-gradient(circle at 18% 82%, rgba(33,212,212,.30), transparent 52%), #0a0a0c',
    ink: '#f5f5f0',
    sub: 'rgba(245,245,240,.62)',
    accent: '#ec1e79',
  },
  popart: {
    bg: 'linear-gradient(160deg,#ffcf2b 0%, #ef8b27 46%, #ec1e79 100%)',
    ink: '#0b0b0d',
    sub: 'rgba(11,11,13,.72)',
    accent: '#ffffff',
  },
  mono: {
    bg: 'repeating-linear-gradient(135deg,#0d0d0f,#0d0d0f 40px,#121215 40px,#121215 80px)',
    ink: '#f5f5f0',
    sub: 'rgba(245,245,240,.5)',
    accent: '#21d4d4',
  },
}

// Optional artwork. Drop files in /public and point these at them, e.g.
// loadingArt: ['/loading-1.jpg', '/loading-2.jpg'].
export const art = {
  loadingArt: [null, null],
  heroPortrait: '/portrait.jpg',
  aboutPortrait: '/public/about.jpg',
}
