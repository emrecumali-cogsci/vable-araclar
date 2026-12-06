/* Fonksiyonel Nöroanatomi · uygulama (MIT) — V-Able Bilişsel Bilimler Laboratuvarı */
(() => {
'use strict';
const {SYS, IMG, MAP, S, L, UI, FOC} = window.NA;
const $ = id => document.getElementById(id);
const embedded = document.documentElement.classList.contains('embedded');
const qs = new URLSearchParams(location.search);
const EDIT = qs.has('duzenle') || qs.has('edit');
let lang = 'tr';
try { const s = localStorage.getItem('vable-lang'); if (s === 'en' || s === 'tr') lang = s; } catch (e) {}
if (/-en$/.test(location.hash)) lang = 'en';
const t = k => UI[lang][k];
const T = a => Array.isArray(a) ? a[lang === 'tr' ? 0 : 1] : a;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const st = {li: 0, view: 'yanal', sel: null, split: 0, v3: 'yan'};
const realOk = {};          // gerçek fotoğrafların yüklenip yüklenmediği
const views = Object.keys(IMG);

/* ============ statik metinler / static text ============ */
function applyStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i]').forEach(el => { const v = t(el.dataset.i); if (typeof v === 'string') el.innerHTML = v; });
  $('l-tr').setAttribute('aria-pressed', String(lang === 'tr'));
  $('l-en').setAttribute('aria-pressed', String(lang === 'en'));
  $('split').setAttribute('aria-label', t('slider'));
  document.title = t('titlePlain') + ' · V-Able';
}

/* ============ ders sekmeleri / lesson tabs ============ */
function renderTabs() {
  $('tablist').innerHTML = L.map((l, i) =>
    `<button class="tab" role="tab" id="tab-${l.id}" aria-controls="lesson" aria-selected="${i === st.li}" tabindex="${i === st.li ? 0 : -1}"><span class="n">${String(i + 1).padStart(2, '0')}</span><i class="sdot" style="--c:${SYS[l.sys].c}"></i>${esc(T(l.n))}</button>`).join('');
  $('tablist').querySelectorAll('.tab').forEach((b, i) => b.addEventListener('click', () => showLesson(i)));
  $('meter').style.width = ((st.li + 1) / L.length * 100) + '%';
}
$('tablist').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { showLesson((st.li + 1) % L.length, true); e.preventDefault(); }
  if (e.key === 'ArrowLeft') { showLesson((st.li - 1 + L.length) % L.length, true); e.preventDefault(); }
});
function showLesson(i, focus) {
  st.li = i; const l = L[i];
  st.sel = l.s[0]; st.view = l.view; st.v3 = l.v3;
  renderTabs();
  if (focus) $('tab-' + l.id).focus({preventScroll: true});
  scrollTab();
  renderLesson();
  if (embedded) $('scroller').scrollTop = 0;
  else { const nav = document.querySelector('nav.rail'); const y = nav.getBoundingClientRect().top + scrollY - 4; if (scrollY > y) scrollTo({top: y}); }
  updateHash();
}
function scrollTab() {
  const tb = $('tab-' + L[st.li].id), tl = $('tablist'); if (!tb) return;
  if (tb.offsetLeft < tl.scrollLeft) tl.scrollLeft = tb.offsetLeft - 8;
  else if (tb.offsetLeft + tb.offsetWidth > tl.scrollLeft + tl.clientWidth) tl.scrollLeft = tb.offsetLeft + tb.offsetWidth - tl.clientWidth + 8;
}
function updateHash() { try { history.replaceState(null, '', location.pathname + location.search + '#' + L[st.li].id + (lang === 'en' ? '-en' : '')); } catch (e) {} }

/* ============ ders içeriği / lesson body ============ */
function lessonStructs() { return L[st.li].s; }
function renderLesson() {
  const l = L[st.li];
  $('lnum').textContent = t('lesson') + ' ' + String(st.li + 1).padStart(2, '0');
  $('ltitle').textContent = T(l.n);
  $('llede').textContent = T(l.lede);
  $('prevBtn').hidden = st.li === 0; $('nextBtn').hidden = st.li === L.length - 1;
  renderViews(); renderStage(); renderCards(); renderLegend();
}
function countIn(v) {
  if (IMG[v].kind === '3d') return lessonStructs().filter(id => S[id].g3).length;
  return lessonStructs().filter(id => S[id].hs && S[id].hs[v]).length;
}
function renderViews() {
  const mk = v => {
    const n = countIn(v), I = IMG[v];
    if (I.kind === 'real' && realOk[v] === false) return '';
    const badge = I.kind === 'real' ? '<span class="cam" aria-hidden="true">●</span>' : (n ? `<span class="cnt">${n}</span>` : '');
    return `<button class="chip vchip ${I.kind}" data-v="${v}" aria-pressed="${st.view === v}">${esc(T(I.n))}${badge}</button>`;
  };
  $('views').innerHTML = `<span class="kick">${t('views')}</span>` + views.filter(v => IMG[v].kind !== 'real').map(mk).join('') + '<span class="vsep"></span>' + views.filter(v => IMG[v].kind === 'real').map(mk).join('');
  $('views').querySelectorAll('.vchip').forEach(b => b.addEventListener('click', () => setView(b.dataset.v)));
}
function setView(v) { st.view = v; renderViews(); renderStage(); renderCards(true); }

/* ============ sahne / stage ============ */
const frame = $('frame'), img = $('img'), svg = $('mapsvg'), pins = $('pins');
function renderStage() {
  const I = IMG[st.view];
  frame.dataset.kind = I.kind;
  frame.style.setProperty('--ar', I.kind === '3d' ? (4 / 3) : I.ar);
  if (I.kind === '3d') {
    img.hidden = true; svg.innerHTML = '';
    Viewer.show(true);
    Viewer.setPreset(st.v3);
  } else {
    Viewer.show(false);
    img.hidden = false;
    if (img.dataset.src !== I.src) {
      img.dataset.src = I.src; img.src = I.src;
      if (I.kind === 'real') img.onerror = () => { realOk[st.view] = false; $('note').innerHTML = `<span class="warn">${t('realFail')}</span>`; };
      else img.onerror = null;
    }
    img.alt = T(I.alt);
    drawMap();
  }
  const hasMap = I.kind === '3d' || !!MAP[st.view];
  $('sbar').hidden = !hasMap; $('handle').hidden = !hasMap;
  applySplit();
  drawPins();
  $('v3bar').hidden = I.kind !== '3d';
  $('v3bar').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.p === st.v3)));
  let note = '';
  if (I.kind === 'ai') note = `<span class="ai">${t('ai')}</span>`;
  else if (I.kind === 'real') note = `<span class="realtag">${t('realNote')}</span> · ${t('source')}: <a href="${I.page}" target="_blank" rel="noopener">${esc(T(I.credit))}</a>`;
  else note = `<span class="dim">${t('model3d')}</span>` + (window.FOCUS ? `<br><span class="dim">${t('focusNote')} · <a href="https://www.focusatlas.org" target="_blank" rel="noopener">focusatlas.org</a></span>` : '');
  $('note').innerHTML = note;
  if (EDIT) renderEdit();
}
function drawMap() {
  const polys = MAP[st.view] || [], cur = L[st.li].sys;
  svg.innerHTML = polys.map(([sys, pts]) =>
    `<path d="${smooth(pts)}" fill="${SYS[sys].c}" class="${sys === cur ? 'on' : 'off'}"/>`).join('');
}
// kapalı Catmull-Rom eğrisi → yumuşak bölge sınırları / closed Catmull-Rom → soft region outlines
function smooth(P) {
  const n = P.length, f = v => v.toFixed(2); let d = `M${f(P[0][0])},${f(P[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n], k = 1 / 6;
    d += `C${f(p1[0] + (p2[0] - p0[0]) * k)},${f(p1[1] + (p2[1] - p0[1]) * k)} ${f(p2[0] - (p3[0] - p1[0]) * k)},${f(p2[1] - (p3[1] - p1[1]) * k)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + 'Z';
}
function applySplit() {
  const s = st.split;
  frame.style.setProperty('--split', s + '%');
  $('split').value = s;
  Viewer.setSplit(s / 100);
}
$('split').addEventListener('input', e => { st.split = +e.target.value; applySplit(); });
// tutamaç sürükleme / dragging the handle on the image
(() => {
  const h = $('handle'); let drag = false;
  const move = e => { const r = frame.getBoundingClientRect(); st.split = Math.round(Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100))); applySplit(); };
  h.addEventListener('pointerdown', e => { drag = true; h.setPointerCapture(e.pointerId); e.preventDefault(); });
  h.addEventListener('pointermove', e => { if (drag) move(e); });
  h.addEventListener('pointerup', () => drag = false);
  h.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { st.split = Math.min(100, st.split + 5); applySplit(); } if (e.key === 'ArrowLeft') { st.split = Math.max(0, st.split - 5); applySplit(); } });
})();

/* ============ hotspotlar / pins ============ */
function pinHTML(id, i, x, y) {
  const s = S[id], on = st.sel === id;
  return `<button class="pin${on ? ' on' : ''}${x > 52 ? ' flip' : ''}" data-id="${id}" style="left:${x}%;top:${y}%;--c:${SYS[s.sys].c}" aria-label="${esc(T(s.n))}" aria-pressed="${on}"><b>${i + 1}</b><span class="plabel">${esc(T(s.n))}</span></button>`;
}
function drawPins() {
  const I = IMG[st.view];
  if (I.kind === '3d') { pins.innerHTML = lessonStructs().map((id, i) => S[id].g3 ? pinHTML(id, i, -50, -50) : '').join(''); Viewer.pinsChanged(); }
  else pins.innerHTML = lessonStructs().map((id, i) => { const p = S[id].hs && S[id].hs[st.view]; return p ? pinHTML(id, i, p[0], p[1]) : ''; }).join('');
  pins.querySelectorAll('.pin').forEach(b => {
    b.addEventListener('click', e => { if (b.dataset.dragged) { delete b.dataset.dragged; return; } select(b.dataset.id, true); });
    if (EDIT && I.kind !== '3d') makeDraggable(b);
  });
}
function select(id, fromPin) {
  st.sel = st.sel === id && fromPin ? null : id;
  pins.querySelectorAll('.pin').forEach(b => { const on = b.dataset.id === st.sel; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  Viewer.highlight(st.sel);
  renderCards();
  if (fromPin && st.sel) { const c = $('card-' + st.sel); if (c) c.scrollIntoView({block: 'nearest', behavior: 'smooth'}); }
  if (EDIT) renderEdit();
}

/* ============ kartlar / cards ============ */
function renderCards() {
  const v = st.view, I = IMG[v];
  $('cards').innerHTML = lessonStructs().map((id, i) => {
    const s = S[id], on = st.sel === id;
    const here = I.kind === '3d' ? !!s.g3 : !!(s.hs && s.hs[v]);
    const other = here ? null : views.find(w => w !== v && (IMG[w].kind === '3d' ? !!s.g3 : !!(s.hs && s.hs[w])));
    return `<article class="card${on ? ' open' : ''}" id="card-${id}" style="--c:${SYS[s.sys].c}">
      <button class="chead" data-id="${id}" aria-expanded="${on}"><span class="cnum">${i + 1}</span><span class="cname">${esc(T(s.n))}</span><span class="here ${here ? 'y' : 'n'}" title="${here ? t('inView') : ''}"></span></button>
      ${on ? `<div class="cbody">
        ${!here ? `<p class="miss">${t('noHs')}${other ? ` <button class="mini" data-go="${other}">${esc(T(IMG[other].n))} →</button>` : ''}</p>` : ''}
        <dl><dt>${t('fn')}</dt><dd>${esc(T(s.fn))}</dd><dt class="d">${t('dmg')}</dt><dd>${esc(T(s.dmg))}</dd><dt class="p">${t('sp')}</dt><dd>${esc(T(s.sp))}</dd></dl>
      </div>` : ''}
    </article>`;
  }).join('');
  $('cards').querySelectorAll('.chead').forEach(b => b.addEventListener('click', () => select(b.dataset.id)));
  $('cards').querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => setView(b.dataset.go)));
}
function renderLegend() {
  const cur = L[st.li].sys;
  $('legend').innerHTML = Object.entries(SYS).map(([k, s]) => `<span class="lg${k === cur ? ' on' : ''}"><i style="background:${s.c}"></i>${esc(T(s.n))}</span>`).join('');
}

/* ============ düzenleme modu / edit mode ============ */
let editSel = null;
function renderEdit() {
  const box = $('editbox'); box.hidden = false;
  const v = st.view; if (IMG[v].kind === '3d') { box.innerHTML = '<p class="small">3D: —</p>'; return; }
  editSel = st.sel || editSel || lessonStructs()[0];
  const out = {}; Object.keys(S).forEach(id => { if (S[id].hs && S[id].hs[v]) out[id] = S[id].hs[v]; });
  box.innerHTML = `<p class="small">${t('edit')}</p><p class="small">→ <b>${esc(editSel)}</b> @ <code>${v}</code></p><textarea id="editjson" readonly rows="5">${esc(JSON.stringify(out))}</textarea><button class="btn" id="editcopy">${t('copy')}</button>`;
  $('editcopy').addEventListener('click', () => { const ta = $('editjson'); ta.select(); try { navigator.clipboard.writeText(ta.value); } catch (e) { document.execCommand('copy'); } $('editcopy').textContent = t('copied'); });
}
function pctOf(e) { const r = frame.getBoundingClientRect(); return [+((e.clientX - r.left) / r.width * 100).toFixed(1), +((e.clientY - r.top) / r.height * 100).toFixed(1)]; }
function makeDraggable(b) {
  let d = false;
  b.addEventListener('pointerdown', e => { d = true; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', e => { if (!d) return; const [x, y] = pctOf(e); b.style.left = x + '%'; b.style.top = y + '%'; b.dataset.dragged = 1; const s = S[b.dataset.id]; s.hs = s.hs || {}; s.hs[st.view] = [x, y]; });
  b.addEventListener('pointerup', () => { d = false; renderEdit(); });
}
if (EDIT) frame.addEventListener('click', e => {
  if (IMG[st.view].kind === '3d' || e.target.closest('.pin,#handle')) return;
  const id = st.sel || editSel; if (!id) return; const s = S[id]; s.hs = s.hs || {}; s.hs[st.view] = pctOf(e); drawPins(); renderEdit(); renderViews();
});

/* ============ 3D: ıslak doku görünümlü fsaverage / wet-tissue fsaverage ============ */
const Viewer = (() => {
  const api = {show(){}, setPreset(){}, setSplit(){}, highlight(){}, pinsChanged(){}, setLesson(){}};
  const T3 = window.THREE, B = window.BRAIN, canvasBox = $('gl');
  let renderer;
  try { if (!T3 || !B) throw 0; renderer = new T3.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'}); }
  catch (e) { api.show = on => { canvasBox.hidden = !on; if (on) canvasBox.innerHTML = `<div class="loading">${t('nowebgl')}</div>`; }; return api; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.localClippingEnabled = true; renderer.outputEncoding = T3.sRGBEncoding;
  renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
  canvasBox.appendChild(renderer.domElement);

  /* veri / data */
  function dec(s, Ty) { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Ty(u.buffer); }
  const O = [0, -18, 12];
  const toS = (x, y, z) => [x - O[0], z - O[2], -(y - O[1])];   // MNI → sahne (y yukarı, ön = −z)
  const nv = B.cortex.nv, q = dec(B.cortex.v, Int16Array), pos = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) pos.set(toS(q[3 * i] / 300, q[3 * i + 1] / 300, q[3 * i + 2] / 300), 3 * i);
  const idx = dec(B.cortex.f, Uint16Array), reg = dec(B.cortex.reg, Uint8Array);

  /* bölge → sistem / region → system (Desikan-Killiany) */
  const REG = {24:'motor',17:'motor',3:'motor',22:'duyu',35:'duyu',29:'dikkat',27:'dikkat',28:'dikkat',32:'dikkat',26:'dikkat',2:'dikkat',25:'dikkat',
    8:'dil',31:'dil',34:'dil',30:'dil',1:'dil',18:'dil',20:'dil',15:'dil',19:'dil',21:'gorme',5:'gorme',13:'gorme',11:'gorme',7:'gorme',9:'gorme',
    23:'limbik',10:'limbik',14:'limbik',12:'limbik',6:'limbik',16:'limbik',33:'limbik'};
  const SUBSYS = {thalamus:'duyu', caudate:'bg', putamen:'bg', pallidum:'bg', accumbens:'bg', hippocampus:'limbik', amygdala:'limbik'};

  const scene = new T3.Scene();
  const cam = new T3.PerspectiveCamera(30, 4 / 3, 1, 3000);
  const controls = new T3.OrbitControls(cam, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 170; controls.maxDistance = 620;
  scene.add(new T3.HemisphereLight(0xfff1e6, 0x1a2436, .32));
  const key = new T3.DirectionalLight(0xfff4ea, 1.05); key.position.set(-1.2, 1.4, -.8); scene.add(key);
  const fill = new T3.DirectionalLight(0xbfe6ff, .35); fill.position.set(1, .2, 1); scene.add(fill);
  const rim = new T3.DirectionalLight(0x9ff2ef, .45); rim.position.set(.4, .6, 1.6); scene.add(rim);
  key.target.position.set(0, 0, 0); scene.add(key.target);
  // yansımalar için oda ortamı / room environment for wet reflections
  if (T3.RoomEnvironment) { const pm = new T3.PMREMGenerator(renderer); scene.environment = pm.fromScene(new T3.RoomEnvironment(), .04).texture; }
  const clip = new T3.Plane(new T3.Vector3(-1, 0, 0), 400), clips = [clip];

  /* ıslak doku malzemesi / wet tissue material */
  const uni = {uSplit: {value: 0}, uRes: {value: new T3.Vector2(1, 1)}, uTime: {value: 0}};
  const NOISE = `
    float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    float vnoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
      return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
                 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
    float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vnoise(p);p*=2.03;a*=.5;}return s;}
    vec3 pNA(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd){vec3 sx=dFdx(surf_pos),sy=dFdy(surf_pos);vec3 r1=cross(sy,surf_norm),r2=cross(surf_norm,sx);
      float det=dot(sx,r1)*fd;vec3 g=sign(det)*(dHdxy.x*r1+dHdxy.y*r2);return normalize(abs(det)*surf_norm-g);}`;
  function wet(opts, withMap) {
    const m = new T3.MeshPhysicalMaterial(Object.assign({roughness: .42, metalness: 0, clearcoat: 1, clearcoatRoughness: .09, sheen: .3, sheenRoughness: .5,
      sheenColor: new T3.Color(0xffd2c2).convertSRGBToLinear(), envMapIntensity: .38, clippingPlanes: clips, side: T3.DoubleSide}, opts));
    const own = {uHl: {value: 0}, uFC: {value: new T3.Vector3(-1, -1, -1)}}; m.userData.u = own;
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, uni, own);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>\n${withMap ? 'attribute vec3 fcol; attribute float hl;' : ''}\nuniform vec3 uFC; varying vec3 vF; varying float vH; varying vec3 vP;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\n${withMap ? 'vF=fcol; vH=hl;' : 'vF=uFC; vH=0.;'}\nvP=position;`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>\nuniform float uSplit; uniform vec2 uRes; uniform float uTime; uniform float uHl; varying vec3 vF; varying float vH; varying vec3 vP;\n${NOISE}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float mott=fbm(vP*.35);
          diffuseColor.rgb*=.9+.18*mott;
          float vn=fbm(vP*.07+3.1), vmask=smoothstep(.45,.7,fbm(vP*.05+11.));
          float vein=smoothstep(.022,.0,abs(vn-.5))*vmask;
          float vn2=fbm(vP*.16+7.3); vein=max(vein,.6*smoothstep(.018,.0,abs(vn2-.5))*vmask);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.08,.12),vein*.42);
          bool inMap=vF.x>=0. && gl_FragCoord.x < uSplit*uRes.x;
          if(inMap) diffuseColor.rgb=vF;
          float hh=max(vH,uHl);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.62,.6),hh*(.45+.2*sin(uTime*3.2)));`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { float hb=fbm(vP*.55); vec2 dH=vec2(dFdx(hb),dFdy(hb))*1.6; normal=pNA(-vViewPosition,normal,dH,faceDirection); }`);
      m.userData.sh = sh;
    };
    return m;
  }

  /* korteks / cortex */
  const geo = new T3.BufferGeometry();
  geo.setAttribute('position', new T3.BufferAttribute(pos, 3)); geo.setIndex(new T3.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  const N = geo.attributes.normal.array;
  // eğrilik → doku rengi (girus tepesi açık, oluk dibi koyu) / curvature → tissue colour
  const cv = new Float32Array(nv); {
    const acc = new Float32Array(nv * 3), cnt = new Uint16Array(nv), nb = Array.from({length: nv}, () => []);
    for (let f = 0; f < idx.length; f += 3) { const a = idx[f], b = idx[f + 1], c = idx[f + 2]; [[a, b], [b, c], [c, a]].forEach(([i, j]) => { nb[i].push(j); nb[j].push(i); }); }
    for (let i = 0; i < nv; i++) { let x = 0, y = 0, z = 0; for (const j of nb[i]) { x += pos[3 * j]; y += pos[3 * j + 1]; z += pos[3 * j + 2]; } const n = nb[i].length || 1;
      cv[i] = (pos[3 * i] - x / n) * N[3 * i] + (pos[3 * i + 1] - y / n) * N[3 * i + 1] + (pos[3 * i + 2] - z / n) * N[3 * i + 2]; }
    for (let k = 0; k < 2; k++) { const c2 = cv.slice(); for (let i = 0; i < nv; i++) { let s = c2[i]; for (const j of nb[i]) s += c2[j]; cv[i] = s / (nb[i].length + 1); } }
    let s = 0, s2 = 0; for (let i = 0; i < nv; i++) { s += cv[i]; s2 += cv[i] * cv[i]; } const m = s / nv, sd = Math.sqrt(s2 / nv - m * m) || 1;
    for (let i = 0; i < nv; i++) cv[i] = Math.max(-1, Math.min(1, (cv[i] - m) / sd / 1.6));
  }
  const tissue = new Float32Array(nv * 3), crest = new T3.Color('#dcac8c'), deep = new T3.Color('#6a3a30'), mid = new T3.Color('#b98068'), tc = new T3.Color();
  for (let i = 0; i < nv; i++) { const k = (cv[i] + 1) / 2; if (k > .5) tc.copy(mid).lerp(crest, (k - .5) * 2); else tc.copy(deep).lerp(mid, k * 2); tc.convertSRGBToLinear(); tissue.set([tc.r, tc.g, tc.b], 3 * i); }
  geo.setAttribute('color', new T3.BufferAttribute(tissue, 3));
  const fcol = new Float32Array(nv * 3), hl = new Float32Array(nv);
  geo.setAttribute('fcol', new T3.BufferAttribute(fcol, 3)); geo.setAttribute('hl', new T3.BufferAttribute(hl, 1));
  const cmat = wet({vertexColors: true}, true);
  const cortex = new T3.Mesh(geo, cmat); scene.add(cortex);

  /* derin yapılar / deep structures */
  const subs = [];
  B.sub.forEach(s => {
    const qq = dec(s.v, Int16Array), f = dec(s.f, Uint16Array), p = new Float32Array(s.nv * 3);
    for (let i = 0; i < s.nv; i++) p.set(toS(qq[3 * i] / 300, qq[3 * i + 1] / 300, qq[3 * i + 2] / 300), 3 * i);
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(p, 3)); g.setIndex(new T3.BufferAttribute(f, 1)); g.computeVertexNormals();
    const base = s.name === 'thalamus' ? '#a07e6c' : s.name === 'hippocampus' || s.name === 'amygdala' ? '#b48a74' : '#8f7264';
    const m = new T3.Mesh(g, wet({color: new T3.Color(base).convertSRGBToLinear()}, false));
    let cx = 0, cy = 0, cz = 0; for (let i = 0; i < s.nv; i++) { cx += p[3 * i]; cy += p[3 * i + 1]; cz += p[3 * i + 2]; }
    m.userData = {name: s.name, h: s.h, c: new T3.Vector3(cx / s.nv, cy / s.nv, cz / s.nv), base: new T3.Color(base)};
    subs.push(m); scene.add(m);
  });
  /* şematik beyincik ve beyin sapı / schematic cerebellum and brainstem */
  const schem = {};
  { const g = new T3.SphereGeometry(1, 96, 64), pa = g.attributes.position;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i); const r = 1 + .045 * Math.sin(y * 34 + z * 4) * (1 - Math.abs(y) * .5); pa.setXYZ(i, x * r, y, z * r); }
    g.computeVertexNormals();
    const mat = wet({color: new T3.Color('#b4826a').convertSRGBToLinear()}, false);
    const grp = new T3.Group();
    [-1, 1].forEach(sx => { const m = new T3.Mesh(g, mat); m.position.set(...toS(sx * 24, -62, -36)); m.scale.set(26, 17, 22); grp.add(m); });
    scene.add(grp); schem.cerebellum = {obj: grp, c: new T3.Vector3(...toS(-34, -66, -34)), mat};
    const a = new T3.Vector3(...toS(0, -26, -12)), b = new T3.Vector3(...toS(0, -40, -64));
    const cg = new T3.CylinderGeometry(9, 6.5, a.distanceTo(b), 40, 8); const sm = wet({color: new T3.Color('#c0947a').convertSRGBToLinear()}, false);
    const stem = new T3.Mesh(cg, sm); stem.position.copy(a.clone().add(b).multiplyScalar(.5)); stem.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), a.clone().sub(b).normalize());
    scene.add(stem); schem.stem = {obj: stem, c: new T3.Vector3(...toS(-7, -37, -54)), mat: sm};
  }

  /* FOCUS derin yapılar ve lif yolları (Friedrich ve ark., 2026; MGB Open Access License 1.0) */
  const focus = [];   // {id,h,sys,kind,obj,mat,c}
  if (window.FOCUS && FOC) {
    const F = window.FOCUS;
    F.nuc.forEach(n => {
      const meta = FOC[n.id]; if (!meta) return;
      const q = dec(n.v, Int16Array), f = dec(n.f, Uint16Array), p = new Float32Array(n.nv * 3);
      for (let i = 0; i < n.nv; i++) p.set(toS(q[3 * i] / 100, q[3 * i + 1] / 100, q[3 * i + 2] / 100), 3 * i);
      const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(p, 3)); g.setIndex(new T3.BufferAttribute(f, 1)); g.computeVertexNormals();
      const m = new T3.Mesh(g, wet({color: new T3.Color(meta.c).convertSRGBToLinear()}, false));
      g.computeBoundingSphere(); m.visible = false; scene.add(m);
      focus.push({id: n.id, h: n.h === 'm' ? 'lh' : n.h, mid: n.h === 'm', sys: meta.sys, obj: m, mat: m.material, c: g.boundingSphere.center.clone()});
    });
    const merge = T3.BufferGeometryUtils && (T3.BufferGeometryUtils.mergeBufferGeometries || T3.BufferGeometryUtils.mergeGeometries);
    F.tr.forEach(t => {
      const meta = FOC[t.id]; if (!meta || !merge) return;
      const q = dec(t.v, Int16Array), geos = [];
      for (let k = 0; k < t.n; k++) {
        const pts = []; for (let j = 0; j < t.p; j++) { const o = 3 * (k * t.p + j); pts.push(new T3.Vector3(...toS(q[o] / 100, q[o + 1] / 100, q[o + 2] / 100))); }
        geos.push(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), t.p * 2, .32, 5, false));
      }
      const g = merge(geos); geos.forEach(x => x.dispose());
      const m = new T3.Mesh(g, wet({color: new T3.Color('#efe3cc').convertSRGBToLinear(), roughness: .3}, false));
      g.computeBoundingSphere(); m.visible = false; scene.add(m);
      focus.push({id: t.id, h: t.h, sys: meta.sys, tract: true, obj: m, mat: m.material, c: g.boundingSphere.center.clone()});
    });
    // FOCUS pallidum (GPe/GPi) varsa ENIGMA pallidum gizlenir / hide ENIGMA pallidum when FOCUS GPe/GPi exist
    if (focus.some(x => x.id === 'GPi')) subs.forEach(m => { if (m.userData.name === 'pallidum') m.userData.off = true; });
  }
  const focusOf = id => { const g = S[id] && S[id].g3; return g && g.focus ? g.focus : []; };

  /* bağlantı noktaları / anchors per structure and hemisphere */
  const anchors = {};
  Object.entries(S).forEach(([id, s]) => {
    if (!s.g3) return; anchors[id] = {};
    if (s.g3.reg) ['lh', 'rh'].forEach(h => {
      const set = new Set(s.g3.reg); let cx = 0, cy = 0, cz = 0, n = 0;
      for (let i = 0; i < nv; i++) if (set.has(reg[i]) && (h === 'lh' ? pos[3 * i] < 0 : pos[3 * i] > 0)) { cx += pos[3 * i]; cy += pos[3 * i + 1]; cz += pos[3 * i + 2]; n++; }
      if (!n) return; cx /= n; cy /= n; cz /= n;
      // görünür girus tepesi tercih edilir / prefer an exposed gyral crown near the centroid
      let best = -1, bd = 1e9; for (let i = 0; i < nv; i++) if (set.has(reg[i]) && (h === 'lh' ? pos[3 * i] < 0 : pos[3 * i] > 0)) { const d = (pos[3 * i] - cx) ** 2 + (pos[3 * i + 1] - cy) ** 2 + (pos[3 * i + 2] - cz) ** 2 + (cv[i] < .35 ? 4e4 : 0); if (d < bd) { bd = d; best = i; } }
      anchors[id][h] = {p: new T3.Vector3(pos[3 * best], pos[3 * best + 1], pos[3 * best + 2]), n: new T3.Vector3(N[3 * best], N[3 * best + 1], N[3 * best + 2]), kind: 'cortex'};
    });
    else if (s.g3.sub) { const names = [].concat(s.g3.sub); ['lh', 'rh'].forEach(h => { const m = subs.find(x => x.userData.name === names[0] && x.userData.h === h); if (m) anchors[id][h] = {p: m.userData.c.clone(), kind: 'deep'}; }); }
    else if (s.g3.sch) { const c = schem[s.g3.sch].c; anchors[id].lh = {p: c.clone(), kind: 'sch'}; anchors[id].rh = {p: new T3.Vector3(-c.x, c.y, c.z), kind: 'sch'}; }
    else if (s.g3.focus) ['lh', 'rh'].forEach(h => { const it = focus.find(x => x.id === s.g3.focus[0] && (x.h === h || x.mid)); if (it) anchors[id][h] = {p: it.c.clone(), kind: 'deep'}; });
  });

  /* işlev renkleri / function colours for the current lesson */
  const grey = new T3.Color('#33465c');
  function lessonColours() {
    const cur = L[st.li].sys, c = new T3.Color(), g = new T3.Color();
    for (let i = 0; i < nv; i++) {
      const sy = REG[reg[i]];
      if (!sy) c.copy(grey); else { c.set(SYS[sy].c); if (sy !== cur) { g.copy(c); c.lerp(grey, .62); } }
      const k = .8 + .2 * (cv[i] + 1) / 2; c.multiplyScalar(k); c.convertSRGBToLinear();
      fcol.set([c.r, c.g, c.b], 3 * i);
    }
    geo.attributes.fcol.needsUpdate = true;
    const put = (mat, sy) => { c.set(SYS[sy].c); if (sy !== cur) c.lerp(grey, .62); c.convertSRGBToLinear(); mat.userData.u.uFC.value.set(c.r, c.g, c.b); };
    subs.forEach(m => put(m.material, SUBSYS[m.userData.name]));
    put(schem.cerebellum.mat, 'bg'); put(schem.stem.mat, 'motor');
    focus.forEach(x => put(x.mat, x.sys));
  }
  let hlId = null;
  function applyHighlight() {
    hl.fill(0); const s = hlId && S[hlId], g = s && s.g3;
    if (g && g.reg) { const set = new Set(g.reg); for (let i = 0; i < nv; i++) if (set.has(reg[i])) hl[i] = 1; }
    geo.attributes.hl.needsUpdate = true;
    const subNames = g && g.sub ? [].concat(g.sub) : [];
    subs.forEach(m => setHl(m.material, subNames.includes(m.userData.name)));
    Object.entries(schem).forEach(([k, o]) => setHl(o.mat, !!(g && g.sch === k)));
    const fset = g && g.focus ? g.focus : [];
    focus.forEach(x => setHl(x.mat, fset.includes(x.id)));
    cmat.userData.need = true;
  }
  function setHl(mat, on) { mat.userData.u.uHl.value = on ? 1 : 0; }

  /* ön ayarlar / camera presets */
  let preset = 'yan', active = false;
  const P = {
    yan:   {pos: [-330, 30, -20], tgt: [0, -8, 0], clip: 400, deep: false, h: 'lh'},
    ust:   {pos: [0, 360, 20], tgt: [0, 0, 0], clip: 400, deep: false, h: 'lh'},
    ic:    {pos: [-330, 10, -10], tgt: [0, -8, 0], clip: 0, deep: false, h: 'rh', keep: 'rh'},
    derin: {pos: [-290, 90, -150], tgt: [0, -12, 0], clip: 400, deep: true, h: 'lh'}
  };
  // her ön ayar için kameraya bakan en dış yüzeyden nokta seç / per-preset anchors on the outermost camera-facing surface
  const pAnch = {};
  Object.entries(P).forEach(([pk, c]) => {
    pAnch[pk] = {}; const dir = new T3.Vector3(...c.pos).sub(new T3.Vector3(...c.tgt)).normalize();
    Object.entries(S).forEach(([id, s]) => {
      if (!s.g3 || !s.g3.reg) return; const set = new Set(s.g3.reg), h = c.h; let mx = -1e9; const cand = [];
      for (let i = 0; i < nv; i++) { if (!set.has(reg[i]) || (h === 'lh' ? pos[3 * i] >= 0 : pos[3 * i] <= 0)) continue;
        const dn = N[3 * i] * dir.x + N[3 * i + 1] * dir.y + N[3 * i + 2] * dir.z; if (dn < .45) continue;
        const dp = pos[3 * i] * dir.x + pos[3 * i + 1] * dir.y + pos[3 * i + 2] * dir.z; cand.push([i, dp]); if (dp > mx) mx = dp; }
      const shell = cand.filter(([, dp]) => dp > mx - 10).map(([i]) => i); if (!shell.length) return;
      let cx = 0, cy = 0, cz = 0; shell.forEach(i => { cx += pos[3 * i]; cy += pos[3 * i + 1]; cz += pos[3 * i + 2]; }); cx /= shell.length; cy /= shell.length; cz /= shell.length;
      let best = shell[0], bd = 1e9; shell.forEach(i => { const d = (pos[3 * i] - cx) ** 2 + (pos[3 * i + 1] - cy) ** 2 + (pos[3 * i + 2] - cz) ** 2; if (d < bd) { bd = d; best = i; } });
      pAnch[pk][id] = {p: new T3.Vector3(pos[3 * best], pos[3 * best + 1], pos[3 * best + 2]), kind: 'cortex'};
    });
  });
  const anchorOf = (id, h) => (!P[preset].deep && pAnch[preset][id]) || (anchors[id] && anchors[id][h]);
  function setPreset(p) {
    preset = p; const c = P[p];
    cam.position.set(...c.pos); controls.target.set(...c.tgt); cam.up.set(0, 1, 0); controls.update();
    // iç yüz: sol yarıküreyi gizle, sağ yarıkürenin iç yüzüne soldan bak / medial: hide left hemisphere, view right medial surface
    if (c.keep === 'rh') { clip.normal.set(1, 0, 0); clip.constant = 0; } else { clip.normal.set(-1, 0, 0); clip.constant = 400; }
    const deepOn = c.deep;
    cmat.transparent = deepOn; cmat.opacity = deepOn ? .16 : 1; cmat.depthWrite = !deepOn; cmat.needsUpdate = true;
    subs.forEach(m => m.visible = (deepOn || c.keep === 'rh') && !(deepOn && m.userData.off));
    // FOCUS yüklüyse derin görünümde ENIGMA yapıları yarı saydam: içteki küçük çekirdekler görünsün
    const seeThru = deepOn && focus.length > 0;
    subs.forEach(m => { m.material.transparent = seeThru; m.material.opacity = seeThru ? .42 : 1; m.material.depthWrite = !seeThru; m.material.needsUpdate = true; });
    focusVis();
    schem.cerebellum.obj.visible = true; schem.stem.obj.visible = true;
    $('v3bar').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.p === p)));
  }
  // derin görünümde yalnızca dersle ilgili FOCUS yapıları / in deep view show only lesson-relevant FOCUS items
  function focusVis() {
    const deepOn = P[preset].deep, l = L[st.li], want = new Set();
    l.s.forEach(id => focusOf(id).forEach(f => want.add(f)));
    focus.forEach(x => x.obj.visible = deepOn && (x.sys === l.sys || want.has(x.id)));
  }
  api.setPreset = p => setPreset(p);
  api.setSplit = s => { uni.uSplit.value = s; };
  api.highlight = id => { hlId = id; applyHighlight(); };
  api.pinsChanged = () => {};
  api.show = on => {
    active = on; canvasBox.hidden = !on;
    if (on) { lessonColours(); hlId = st.sel; applyHighlight(); focusVis(); resize(); }
  };

  function resize() {
    const r = canvasBox.getBoundingClientRect(); if (!r.width) return;
    renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix();
    const v = new T3.Vector2(); renderer.getDrawingBufferSize(v); uni.uRes.value.copy(v);
  }
  new ResizeObserver(resize).observe(canvasBox);

  const v3 = new T3.Vector3(), camDir = new T3.Vector3(), ray = new T3.Raycaster(), occ = {}; let occKey = '';
  // kortekse gömülü noktaları gizle (kesit düzlemini dikkate alarak) / hide anchors hidden behind cortex, respecting the clip plane
  function updateOcclusion(h) {
    const k = cam.position.toArray().map(v => v.toFixed(1)).join() + preset;
    if (k === occKey) return; occKey = k;
    Object.keys(anchors).forEach(id => { const a = anchorOf(id, h); if (!a) return;
      const d = cam.position.distanceTo(a.p); camDir.copy(a.p).sub(cam.position).normalize(); ray.set(cam.position, camDir); ray.far = d;
      const hit = ray.intersectObject(cortex, false).find(x => clip.distanceToPoint(x.point) >= 0);
      occ[id] = !!hit && hit.distance < d - 4; });
  }
  function placePins() {
    const h = P[preset].h, deepOn = P[preset].deep;
    if (!deepOn) updateOcclusion(h);
    pins.querySelectorAll('.pin').forEach(b => {
      const a = anchorOf(b.dataset.id, h);
      let vis = !!a;
      if (a) {
        if (a.kind === 'deep' && !deepOn && !P[preset].keep) vis = false;
        if (vis && !deepOn && occ[b.dataset.id]) vis = false;
        if (vis) { v3.copy(a.p).project(cam); if (v3.z > 1) vis = false; b.style.left = ((v3.x + 1) / 2 * 100) + '%'; b.classList.toggle('flip', v3.x > .05); b.style.top = ((1 - v3.y) / 2 * 100) + '%'; }
      }
      b.classList.toggle('hid', !vis);
    });
  }
  // FOCUS yapı adı ipucu / hover label for FOCUS structures
  const tip = document.createElement('div'); tip.className = 'ftip'; tip.hidden = true; canvasBox.appendChild(tip);
  const hray = new T3.Raycaster(), mp = new T3.Vector2();
  renderer.domElement.addEventListener('pointermove', e => {
    if (!active || !focus.length || !P[preset].deep) { tip.hidden = true; return; }
    const r = renderer.domElement.getBoundingClientRect(); mp.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    hray.setFromCamera(mp, cam); const vis = focus.filter(x => x.obj.visible).map(x => x.obj);
    const hit = hray.intersectObjects(vis, false)[0];
    if (!hit) { tip.hidden = true; return; }
    const it = focus.find(x => x.obj === hit.object), meta = FOC[it.id];
    tip.innerHTML = `<i style="background:${SYS[it.sys].c}"></i>${esc(T(meta.n))}<small>${t('focusHover')}</small>`;
    tip.style.left = (e.clientX - r.left + 14) + 'px'; tip.style.top = (e.clientY - r.top + 10) + 'px'; tip.hidden = false;
  });
  renderer.domElement.addEventListener('pointerleave', () => tip.hidden = true);
  const clock = new T3.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    if (!active || document.hidden) return;
    uni.uTime.value = clock.getElapsedTime();
    controls.update(); renderer.render(scene, cam); placePins();
  })();
  $('v3bar').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { st.v3 = b.dataset.p; setPreset(b.dataset.p); }));
  api.ok = true;
  if (EDIT) window.__na = {anchors, occ, cam, P: () => preset};
  return api;
})();

/* ============ gerçek fotoğrafları önceden dene / probe real photos ============ */
views.filter(v => IMG[v].kind === 'real').forEach(v => { const im = new Image(); im.onload = () => { realOk[v] = true; }; im.onerror = () => { realOk[v] = false; renderViews(); }; im.src = IMG[v].src; });

/* ============ dil ve başlangıç / language and start ============ */
function setLang(l) { lang = l; try { localStorage.setItem('vable-lang', l); } catch (e) {} applyStatic(); renderTabs(); renderLesson(); updateHash(); }
$('l-tr').addEventListener('click', () => setLang('tr')); $('l-en').addEventListener('click', () => setLang('en'));
$('prevBtn').addEventListener('click', () => showLesson(Math.max(0, st.li - 1)));
$('nextBtn').addEventListener('click', () => showLesson(Math.min(L.length - 1, st.li + 1)));
const h0 = location.hash.replace('#', '').replace(/-en$/, ''); const i0 = L.findIndex(l => l.id === h0);
if (i0 >= 0) { st.li = i0; }
st.view = L[st.li].view; st.v3 = L[st.li].v3; st.sel = L[st.li].s[0];
applyStatic(); renderTabs(); renderLesson(); requestAnimationFrame(scrollTab);
})();
