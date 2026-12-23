import * as THREE from 'three';

/* --- 0. REUSABLE WORDMARK INTRO: YASH PRAJAPATI© --- */
function playWordIntro() {
  let intro = document.getElementById('wordIntro');
  if (!intro) {
    intro = document.createElement('div');
    intro.className = 'word-intro';
    intro.id = 'wordIntro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = '<div class="word-stage" id="wordStage"></div>';
    document.body.appendChild(intro);
  }
  const stage = document.getElementById('wordStage');
  stage.innerHTML = '';
  stage.classList.remove('locked');
  intro.classList.remove('hide');

  const finalWord = 'YASH PRAJAPATI';
  const pool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_©';

  const spans = finalWord.split('').map(ch => {
    const s = document.createElement('span');
    s.className = 'w-ch';
    if (ch === ' ') s.style.width = '0.32em';
    stage.appendChild(s);
    return s;
  });
  const mark = document.createElement('span');
  mark.className = 'w-mark';
  mark.textContent = '©';
  stage.appendChild(mark);

  let ticks = 0;
  const maxTicks = 18;
  const iv = setInterval(() => {
    ticks++;
    const lockCount = Math.floor((ticks / maxTicks) * finalWord.length);

    spans.forEach((s, i) => {
      if (finalWord[i] === ' ') {
        s.textContent = ' ';
        return;
      }
      if (i < lockCount || ticks >= maxTicks) {
        s.textContent = finalWord[i];
        s.style.transform = 'translateY(0) scaleY(1)';
        s.style.opacity = '1';
      } else {
        s.textContent = pool[Math.floor(Math.random() * pool.length)];
        const sy = (0.55 + Math.random() * 0.7).toFixed(2);
        const ty = Math.round((Math.random() - 0.5) * 18);
        s.style.transform = `translateY(${ty}px) scaleY(${sy})`;
        s.style.opacity = (0.45 + Math.random() * 0.55).toFixed(2);
      }
    });

    if (ticks >= maxTicks) {
      clearInterval(iv);
      stage.classList.add('locked');
      setTimeout(() => intro.classList.add('hide'), 420);
    }
  }, 65);
}

playWordIntro();

const replayBtn = document.getElementById('replayIntroBtn');
if (replayBtn) {
  replayBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    playWordIntro();
  });
}

/* --- 1. CRISP WEB AUDIO ORDER BELL CHIME --- */
let audioCtx = null;
function playBellChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime;
    const tone = (freq, delay, dur, peak) => {
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(peak, now + delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now + delay); osc.stop(now + delay + dur + 0.02);
    };
    tone(1046.5, 0, 0.36, 0.14);
    tone(1568.0, 0.09, 0.44, 0.1);
  } catch {}
}
const bellBtn = document.getElementById('ringBellBtn');
if (bellBtn) bellBtn.addEventListener('click', playBellChime);

/* --- 2. METALLIC BEADED CHAIN + PULL/SWAY PHYSICS --- */
const beadsGroup = document.getElementById('beadsGroup');
for (let y = 5; y < 220; y += 9) {
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('cx', '5'); c.setAttribute('cy', String(y)); c.setAttribute('r', '2.7'); c.setAttribute('fill', 'url(#beadGrad)');
  beadsGroup.appendChild(c);
}
const ropeAnchor = document.getElementById('ropeAnchor');
const ropeWrap = document.getElementById('ropeWrap');
let pulling = false, startY = 0;

function releaseRope() {
  ropeWrap.style.transition = ''; ropeWrap.style.height = '166px';
  setTimeout(() => {
    playBellChime();
    document.body.classList.toggle('light-hero');
    ropeWrap.style.height = '';
    ropeAnchor.classList.remove('sway-hard'); void ropeAnchor.offsetWidth; ropeAnchor.classList.add('sway-hard');
    setTimeout(() => ropeAnchor.classList.remove('sway-hard'), 1350);
  }, 140);
}
ropeAnchor.addEventListener('pointerdown', e => { pulling = true; startY = e.clientY; ropeAnchor.setPointerCapture(e.pointerId); });
ropeAnchor.addEventListener('pointermove', e => {
  if (!pulling) return;
  const dy = Math.max(0, Math.min(82, e.clientY - startY));
  ropeWrap.style.transition = 'none'; ropeWrap.style.height = (118 + dy) + 'px';
});
ropeAnchor.addEventListener('pointerup', () => { if (!pulling) return; pulling = false; releaseRope(); });

/* --- 3. EXPANDABLE TABS ACTIVE STATE --- */
document.querySelectorAll('.exp-tab[href^="#"]').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.exp-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

/* --- 4. LIVE LOCAL TIME (IST) --- */
const timeEl = document.getElementById('localTime');
function updateClock() {
  const now = new Date();
  const t = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(now).toLowerCase();
  const d = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
  timeEl.textContent = `Local time ${t} · ${d}`;
}
updateClock(); setInterval(updateClock, 15000);

/* --- 5. THERMAL KOT RECEIPT 3D FLIP --- */
const kotRoles = [
  ['Cloud POS Builder',    'KOT #01 / 03', 'DinePlus · Firebase Cloud'],
  ['Creative Coder',       'KOT #02 / 03', '60FPS · Canvas & Motion'],
  ['Figma Brand Designer', 'KOT #03 / 03', 'Identity · Wordmarks & UI']
];
let kIdx = 0, isFlipping = false;
const sheetTop = document.getElementById('sheetTop'), roleTop = document.getElementById('roleTop'),
      idxTop = document.getElementById('idxTop'), subTop = document.getElementById('subTop'),
      roleUnder = document.getElementById('roleUnder'), idxUnder = document.getElementById('idxUnder'), subUnder = document.getElementById('subUnder');

function flipKot() {
  if (isFlipping) return;
  isFlipping = true;
  const nextIdx = (kIdx + 1) % kotRoles.length;
  roleUnder.textContent = kotRoles[nextIdx][0];
  idxUnder.textContent = kotRoles[nextIdx][1];
  subUnder.textContent = kotRoles[nextIdx][2];
  sheetTop.classList.remove('is-flipping');
  void sheetTop.offsetWidth;
  sheetTop.classList.add('is-flipping');
  setTimeout(() => {
    kIdx = nextIdx;
    roleTop.textContent = kotRoles[kIdx][0];
    idxTop.textContent = kotRoles[kIdx][1];
    subTop.textContent = kotRoles[kIdx][2];
    sheetTop.classList.remove('is-flipping');
    isFlipping = false;
  }, 630);
}
document.getElementById('kotPad').addEventListener('click', flipKot);
setInterval(flipKot, 3400);

/* --- 6. PORTRAIT FALLBACK --- */
const hImg = document.getElementById('heroImg'), hFb = document.getElementById('heroFallback');
hImg.addEventListener('error', () => { hImg.style.display = 'none'; hFb.style.display = 'block'; });

/* --- 7. WHATSAPP FORM (Pairs cleanly with backend.js Firebase save) --- */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const n = document.getElementById('inqName').value.trim();
  const s = document.getElementById('inqService').value;
  const m = document.getElementById('inqMsg').value.trim();
  if (!n || !m) return;
  const txt = `Hi Yash! I visited your portfolio.\n\n*Name / Brand:* ${n}\n*Need:* ${s}\n*Details:* ${m}`;
  window.open(`https://wa.me/919737903340?text=${encodeURIComponent(txt)}`, '_blank', 'noopener');
  e.target.reset();
});

/* --- 8. VANTE 3D RIBBON -> 3×2 GRID (6 CARDS) --- */
const WORK = [
  ['DinePlus POS',     'assets/dineplus-pos.png',  '#0e241d', '#e07a38', 'Live SaaS · Firebase Cloud', 'https://bunnyprajapati.github.io/dineplus-pos/'],
  ['Starlight Studio', 'assets/starlight-studio.png', '#0d1629', '#60a5fa', 'Creative Coding · 60FPS',    'https://bunnyprajapati.github.io/starlight-studio/'],
  ['Figma Branding',   'assets/figma-design.png',     '#26141a', '#e07a38', 'Identity · Wordmarks & UI',  '#contact'],
  ['04 · Lab',         '',                     '#141416', '#242429', 'Next build in progress',     ''],
  ['05 · Concepts',    '',                     '#141416', '#242429', 'Upcoming UI experiments',    ''],
  ['06 · Next Build',  '',                     '#141416', '#242429', 'Reserved for new launches',  ''],
];

const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const out = t => 1 - (1 - t) ** 3;
const span = (p, a, b) => clamp((p - a) / (b - a));

function makeCardTexture(title, c1, c2, sub) {
  const cv = document.createElement('canvas'); cv.width = 1050; cv.height = 660;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = 'rgba(10,10,11,0.38)'; ctx.fillRect(0, 0, cv.width, cv.height);
  const isSlot = title.startsWith('04') || title.startsWith('05') || title.startsWith('06');
  ctx.fillStyle = isSlot ? 'rgba(244,241,234,0.42)' : 'rgba(244,241,234,0.78)';
  ctx.font = '500 26px "Inter", sans-serif'; ctx.fillText(sub, 64, 515);
  ctx.fillStyle = isSlot ? 'rgba(244,241,234,0.52)' : '#f4f1ea';
  ctx.font = '700 84px "Plus Jakarta Sans", sans-serif'; ctx.fillText(title, 64, 602);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.NoColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter;
  return tex;
}

const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setClearColor(0, 0); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
const scene = new THREE.Scene();
const FOV = 35, camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

let path, PATH_L = 1;
const SAMPLES = 1200, pathP = [], pathT = [];
const PH0 = -1.5, PH1 = Math.PI * 2 + 1.35;
function buildPath() {
  const pts = [];
  for (let i = 0; i <= 160; i++) {
    const t = i / 160, ph = mix(PH0, PH1, t), cs = Math.cos(ph), u = 2 * t - 1;
    const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
    const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
    pts.push(new THREE.Vector3(edge * Math.sin(ph) * depth * 0.561, 0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63, -depth));
  }
  path = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  path.arcLengthDivisions = 1500; PATH_L = path.getLength();
  pathP.length = pathT.length = 0;
  for (let i = 0; i <= SAMPLES; i++) { const u = i / SAMPLES; pathP.push(path.getPointAt(u)); pathT.push(path.getTangentAt(u)); }
}
const at = (s, op, ot) => {
  const f = clamp(s / PATH_L) * SAMPLES, i = Math.min(SAMPLES - 1, Math.floor(f)), k = f - i;
  op.lerpVectors(pathP[i], pathP[i + 1], k); ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
};

const CARD_W = 2.1, CARD_H = 1.32, GAP = 0.03, STEP = CARD_W + GAP, NX = 28, NY = 3;
const vs = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fs = `uniform sampler2D map;uniform vec2 cover;uniform float aspect,ready,radius;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
  vec3 c=mix(vec3(.075),texture2D(map,(uv-.5)*cover+.5).rgb,ready);
  float edge=smoothstep(-.012-px,-.012,d);
  gl_FragColor=vec4(mix(c,vec3(1.),edge*.12),a);
}`;

const imgLoader = new THREE.TextureLoader();
const cards = WORK.map(([title, src, c1, c2, sub, url], i) => {
  const fallbackTex = makeCardTexture(title, c1, c2, sub);
  const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vs, fragmentShader: fs, transparent: true, side: THREE.DoubleSide,
    uniforms: { map: { value: fallbackTex }, cover: { value: new THREE.Vector2(1, 1) }, aspect: { value: CARD_W / CARD_H }, ready: { value: 1 }, radius: { value: 0.018 } }
  });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; scene.add(mesh);
  if (src) {
    imgLoader.load(
      src,
      tex => {
        tex.colorSpace = THREE.NoColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter;
        const va = tex.image.width / tex.image.height, ca = CARD_W / CARD_H;
        mat.uniforms.cover.value.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca);
        mat.uniforms.map.value = tex;
      },
      undefined,
      () => { /* Keep fallback gradient card if screenshot file isn't added yet */ }
    );
  }
  return { i, title, url, geo, mat, mesh, rect: null };
});

const GZ = 8;
let W = 1, H = 1, asp = 1, cols = 3, rows = 2, tanH = 0.3153;
function resize() {
  W = innerWidth; H = innerHeight; asp = W / H;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
  camera.aspect = asp; camera.fov = asp < 16 / 9 ? Math.atan(0.561 / asp) * 360 / Math.PI : FOV;
  camera.updateProjectionMatrix(); tanH = Math.tan(camera.fov * Math.PI / 360);
  cols = asp < 0.9 ? 2 : 3; rows = asp < 0.9 ? 3 : 2;
}
addEventListener('resize', resize); resize(); buildPath();

function grid(i) {
  const vh = 2 * GZ * tanH, vw = vh * asp, gw = vw * (cols === 3 ? 0.74 : 0.88), gap = gw * 0.017;
  const cw = (gw - gap * (cols - 1)) / cols, ch = cw / (CARD_W / CARD_H), gh = ch * rows + gap * 1.6 * (rows - 1);
  const c = i % cols, r = Math.floor(i / cols);
  return { x: -gw / 2 + cw / 2 + c * (cw + gap), y: gh / 2 - ch / 2 - r * (ch + gap * 1.6), w: cw, h: ch, vw, vh, c, r };
}

const nameEl = $('name');
let target = 0, p = 0, hovered = null;
function readScroll() {
  const t = $('track'), rect = t.getBoundingClientRect();
  target = clamp(-rect.top / Math.max(1, t.offsetHeight - innerHeight), 0, 1);
  if (rect.bottom < innerHeight * 0.35 || rect.top > innerHeight * 0.35 || target < 0.86) {
    hovered = null;
    nameEl.style.opacity = 0;
  }
}
addEventListener('scroll', readScroll, { passive: true }); readScroll();

const op = new THREE.Vector3(), ot = new THREE.Vector3(), up = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), vp = new THREE.Vector3();
function poseRibbon(c, head) {
  const pos = c.geo.attributes.position, centre = head - c.i * STEP;
  for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
    const k = iy * (NX + 1) + ix, lu = ix / NX - 0.5, lv = 0.5 - iy / NY;
    at(centre + lu * CARD_W, op, ot); up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
    vp.copy(op).addScaledVector(up, lv * CARD_H); pos.setXYZ(k, vp.x, vp.y, vp.z);
  }
  pos.needsUpdate = true;
}
function poseGrid(c, q) {
  const g = grid(c.i), pos = c.geo.attributes.position;
  const dx = (g.c - (cols - 1) / 2) * 1.2, dy = g.r < rows / 2 ? 1 : -1;
  const ox = dx * g.vw * 0.62 * (1 - q), oy = dy * g.vh * (g.c === 1 ? 0.95 : 0.34) * (1 - q);
  const tilt = (1 - q) * 0.22 * (g.c - 1 || 0.5) * dy, cs = Math.cos(tilt), sn = Math.sin(tilt);
  for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
    const k = iy * (NX + 1) + ix, x = (ix / NX - 0.5) * g.w, y = (0.5 - iy / NY) * g.h;
    pos.setXYZ(k, g.x + ox + x * cs - y * sn, g.y + oy + x * sn + y * cs, -GZ - (1 - q) * 0.6 * Math.sin(ix / NX * Math.PI));
  }
  pos.needsUpdate = true; c.rect = g;
}

const RIB_A = 0.14, RIB_B = 0.63;
function render() {
  const pp = p;
  const rise = 1 - out(span(pp, 0, 0.12));
  const run = mix(-50, 76, span(pp, 0, 0.58));
  $('l1').style.transform = `translate3d(${run}vw,${rise * 34}vh,0)`;
  $('l2').style.transform = `translate3d(${-run}vw,${rise * 34}vh,0)`;
  $('cap').style.opacity = 1 - span(pp, 0.52, 0.57);
  $('cap').style.transform = `translate(-50%,calc(-50% + ${rise * 34}vh))`;
  $('rule').style.transform = `scaleX(${ease(span(pp, 0.72, 0.86))})`;

  const pr = span(pp, RIB_A, RIB_B), head = mix(0, PATH_L + cards.length * STEP, pr);
  for (const c of cards) {
    const s = head - c.i * STEP, end = PATH_L - CARD_W;
    if (s < end) {
      c.mesh.visible = s > CARD_W; c.rect = null;
      if (c.mesh.visible) poseRibbon(c, head);
    } else if (c.i < cols * rows) {
      const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (PATH_L + cards.length * STEP));
      const q = out(span(pp, st, st + 0.13));
      c.mesh.visible = q > 0.001;
      if (c.mesh.visible) poseGrid(c, q);
    } else { c.mesh.visible = false; c.rect = null; }
  }
  renderer.render(scene, camera);
}

$('stage').addEventListener('pointermove', e => {
  hovered = null;
  if (p > 0.86) {
    const nx = (e.clientX / W - 0.5), ny = (0.5 - e.clientY / H);
    for (const c of cards) {
      const g = c.rect; if (!g) continue;
      if (Math.abs(nx * g.vw - g.x) < g.w / 2 && Math.abs(ny * g.vh - g.y) < g.h / 2) hovered = c;
    }
  }
  nameEl.style.opacity = hovered ? 1 : 0;
  if (hovered) {
    nameEl.textContent = hovered.url ? hovered.title + ' ↗' : hovered.title;
    nameEl.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`;
  }
});
$('stage').addEventListener('pointerleave', () => {
  hovered = null;
  nameEl.style.opacity = 0;
});
$('stage').addEventListener('click', () => {
  if (!hovered || !hovered.url) return;
  if (hovered.url.startsWith('#')) document.querySelector(hovered.url)?.scrollIntoView({ behavior: 'smooth' });
  else window.open(hovered.url, '_blank', 'noopener');
});

(function loop() {
  p += (target - p) * 0.09;
  if (Math.abs(target - p) < 0.00005) p = target;
  render();
  requestAnimationFrame(loop);

  /* --- MOBILE HAMBURGER MENU & SIDE-TOGGLE PILL --- */
const mobMenuBtn = document.getElementById('mobMenuBtn');
const mobDrawer = document.getElementById('mobDrawer');
const mobReplayBtn = document.getElementById('mobReplayBtn');

function setMobMenu(open) {
  if (!mobMenuBtn || !mobDrawer) return;
  mobMenuBtn.classList.toggle('open', open);
  mobDrawer.classList.toggle('open', open);
  mobDrawer.setAttribute('aria-hidden', String(!open));
}

if (mobMenuBtn && mobDrawer) {
  mobMenuBtn.addEventListener('click', () => {
    setMobMenu(!mobDrawer.classList.contains('open'));
  });
}

const mobTabs = document.querySelectorAll('#mobDrawer a.exp-tab');
mobTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    mobTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    setMobMenu(false);
  });
});

if (mobReplayBtn) {
  mobReplayBtn.addEventListener('click', () => {
    setMobMenu(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    playWordIntro();
  });
}

/* --- SCROLL-REACTIVE COLOR GLOW BEHIND "2026" --- */
const timelineSec = document.getElementById('timeline');
const yearGlow = document.getElementById('yearGlow');
const bigYear = document.getElementById('bigYear');

const YEAR_COLORS = [
  [224, 122, 56],   // Copper (#e07a38)
  [168, 85, 247],   // Purple (#a855f7)
  [59, 130, 246],   // Blue (#3b82f6)
  [52, 211, 153]    // Emerald (#34d399)
];

function lerpColor(t) {
  const scaled = Math.max(0, Math.min(1, t)) * (YEAR_COLORS.length - 1);
  const i = Math.min(YEAR_COLORS.length - 2, Math.floor(scaled));
  const f = scaled - i;
  const c1 = YEAR_COLORS[i], c2 = YEAR_COLORS[i + 1];
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * f);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * f);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * f);
  return `rgb(${r}, ${g}, ${b})`;
}

function updateYearGlow() {
  if (!timelineSec || !yearGlow || !bigYear) return;
  const rect = timelineSec.getBoundingClientRect();
  const total = Math.max(1, rect.height + window.innerHeight * 0.4);
  const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.85 - rect.top) / total));
  const col = lerpColor(progress);

  yearGlow.style.setProperty('--yr-color', col);
  bigYear.style.setProperty('--yr-color', col);
  yearGlow.style.transform = `translate3d(${Math.sin(progress * Math.PI) * 28}px, ${(progress - 0.5) * 32}px, 0) scale(${0.92 + progress * 0.16})`;
}

window.addEventListener('scroll', updateYearGlow, { passive: true });
updateYearGlow();
})();