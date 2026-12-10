(() => {
  'use strict';

  const FILES = [
    { path: 'Cargo.toml',     name: 'Cargo.toml',  folder: '',    ext: 'toml' },
    { path: 'src/math.rs',    name: 'math.rs',     folder: 'src', ext: 'rs'   },
    { path: 'src/bouquet.rs', name: 'bouquet.rs',  folder: 'src', ext: 'rs'   },
    { path: 'src/pond.rs',    name: 'pond.rs',     folder: 'src', ext: 'rs'   },
    { path: 'src/lib.rs',     name: 'lib.rs',      folder: 'src', ext: 'rs'   },
    { path: 'index.html',     name: 'index.html',  folder: '',    ext: 'html' },
    { path: 'styles.css',     name: 'styles.css',  folder: '',    ext: 'css'  },
    { path: 'main.js',        name: 'main.js',     folder: '',    ext: 'js'   },
  ];

  // Real multi-file workflow acts switching across Rust, TOML, HTML, CSS, and WebGL2 JS
  const ACTS = [
    {
      file: 'Cargo.toml',
      showcase: false,
      label: '1 · Configuring Rust + wasm-bindgen crate',
      anchor: '',
      offset: 0,
      cam: { zoom: 1.0, panX: 0, panY: 0, dragY: 0.04, bloom: 0.0 },
      vis: { pts: 0.0, water: 0.0, refl: 0.0, koi: 0.0, constLines: 0.0, halo: 0.0, hair: 0.0, glow: 0.0, ff: 0.0 },
      lines: [
        '[package]',
        'name = "lily_wasm"',
        'version = "0.1.0"',
        'edition = "2021"',
        '',
        '[lib]',
        'crate-type = ["cdylib"]',
        '',
        '[dependencies]',
        'wasm-bindgen = "0.2"',
        'js-sys = "0.3"',
        '',
        '[profile.release]',
        'opt-level = 3',
        'lto = true',
        'codegen-units = 1',
      ],
    },
    {
      file: 'src/math.rs',
      showcase: false,
      label: '2 · Writing 3D vector math & PRNG in src/math.rs',
      anchor: '',
      offset: 0,
      cam: { zoom: 1.04, panX: 0, panY: 0, dragY: 0.06, bloom: 0.0 },
      vis: { pts: 0.04, water: 0.0, refl: 0.0, koi: 0.0, constLines: 0.0, halo: 0.0, hair: 0.0, glow: 0.0, ff: 0.0 },
      lines: [
        'pub const TAU: f64 = std::f64::consts::TAU;',
        '',
        '#[inline]',
        'pub fn clamp(x: f64, a: f64, b: f64) -> f64 {',
        '    if x < a { a } else if x > b { b } else { x }',
        '}',
        '',
        '#[inline]',
        'pub fn smoothstep(a: f64, b: f64, x: f64) -> f64 {',
        '    let t = clamp((x - a) / (b - a), 0.0, 1.0);',
        '    t * t * (3.0 - 2.0 * t)',
        '}',
        '',
        'pub fn norm(v: [f64; 3]) -> [f64; 3] {',
        '    let l = (v[0] * v[0] + v[1] * v[1] + v[2] * v[2]).sqrt().max(1e-9);',
        '    [v[0] / l, v[1] / l, v[2] / l]',
        '}',
        '',
        'pub fn cross(a: [f64; 3], b: [f64; 3]) -> [f64; 3] {',
        '    [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]]',
        '}',
      ],
    },
    {
      file: 'src/bouquet.rs',
      showcase: true,
      showcaseLabel: 'Zooming in · Growing stems & emerald leaves',
      label: '3 · Sculpting stems & leaves in src/bouquet.rs',
      anchor: '',
      offset: 0,
      cam: { zoom: 1.38, panX: 0.0, panY: 0.42, dragY: 0.12, bloom: 0.0 },
      vis: { pts: 0.34, water: 0.0, refl: 0.0, koi: 0.0, constLines: 0.0, halo: 0.0, hair: 0.0, glow: 0.0, ff: 0.0 },
      lines: [
        'use crate::math::*;',
        '',
        'pub fn add_stem(buf: &mut Vec<u32>, top: [f64; 3], c1: [f64; 3], root: [f64; 3]) {',
        '    for i in 0..3500 {',
        '        let t = (i as f64) / 3500.0;',
        '        let m = 1.0 - t;',
        '        let p = [',
        '            m*m*top[0] + 2.0*m*t*c1[0] + t*t*root[0],',
        '            m*m*top[1] + 2.0*m*t*c1[1] + t*t*root[1],',
        '            m*m*top[2] + 2.0*m*t*c1[2] + t*t*root[2],',
        '        ];',
        '        pack_vertex(buf, p, [0.22, 0.48, 0.14], 0.0);',
        '    }',
        '}',
      ],
    },
    {
      file: 'src/bouquet.rs',
      showcase: true,
      showcaseLabel: 'Zooming in · Crimson & golden silk lilies',
      label: '4 · Weaving ruffled silk petals in src/bouquet.rs',
      anchor: 'pub fn add_stem(',
      offset: 14,
      cam: { zoom: 1.62, panX: 0.04, panY: -0.28, dragY: 0.16, bloom: 0.18 },
      vis: { pts: 0.86, water: 0.0, refl: 0.0, koi: 0.0, constLines: 0.0, halo: 0.45, hair: 0.35, glow: 0.0, ff: 0.0 },
      lines: [
        '',
        'pub fn add_lily(buf: &mut Vec<u32>, center: [f64; 3], axis: [f64; 3], len: f64, gold: bool) {',
        '    let base_col = if gold { [0.99, 0.74, 0.34] } else { [0.98, 0.31, 0.53] };',
        '    for ring in 0..2 {',
        '        for i in 0..3 {',
        '            let az = (i as f64) * TAU / 3.0 + (ring as f64) * TAU / 6.0;',
        '            ruffled_petal(buf, center, axis, az, len, base_col);',
        '        }',
        '    }',
        '    add_stamens(buf, center, axis, len);',
        '}',
      ],
    },
    {
      file: 'src/pond.rs',
      showcase: true,
      showcaseLabel: 'Zooming out · Moonlit pond & mirror reflections',
      label: '5 · Building moonlit water & reflections in src/pond.rs',
      anchor: '',
      offset: 0,
      cam: { zoom: 1.12, panX: 0.0, panY: -0.24, dragY: 0.24, bloom: 0.36 },
      vis: { pts: 1.0, water: 1.0, refl: 1.0, koi: 0.0, constLines: 0.0, halo: 0.75, hair: 0.65, glow: 0.0, ff: 0.0 },
      lines: [
        'use crate::math::*;',
        '',
        'pub const WATER_Y: f64 = -2.88;',
        '',
        'pub fn build_pond_surface(water: &mut Vec<u32>, top: &mut Vec<u32>) {',
        '    for i in 0..14000 {',
        '        let r = 6.2 * ((i as f64) / 14000.0).sqrt();',
        '        let th = (i as f64) * 2.3999632;',
        '        let p = [r * th.cos(), WATER_Y, r * th.sin()];',
        '        let shimmer = 0.08 + 0.14 * (-r * 0.35).exp();',
        '        pack_pond_dot(water, top, p, [0.04, 0.12 + shimmer, 0.24 + shimmer]);',
        '    }',
        '}',
      ],
    },
    {
      file: 'src/pond.rs',
      showcase: true,
      showcaseLabel: 'Macro pond · Swimming koi & luminous wakes',
      label: '6 · Animating swimming koi fish in src/pond.rs',
      anchor: 'pub fn build_pond_surface(',
      offset: 13,
      cam: { zoom: 1.44, panX: -0.10, panY: -0.46, dragY: 0.30, bloom: 0.45 },
      vis: { pts: 1.0, water: 1.0, refl: 1.0, koi: 1.0, constLines: 0.0, halo: 0.85, hair: 0.75, glow: 0.0, ff: 0.0 },
      lines: [
        '',
        'pub fn build_koi_school(koi: &mut Vec<u32>, wake: &mut Vec<u32>) {',
        '    for idx in 0..5 {',
        '        let scale = 0.42 + (idx as f64) * 0.04;',
        '        sculpt_koi_body(koi, idx, scale, [1.0, 0.42, 0.14], [1.0, 0.96, 0.90]);',
        '        emit_bioluminescent_wake(wake, idx, scale);',
        '    }',
        '}',
      ],
    },
    {
      file: 'src/lib.rs',
      showcase: true,
      showcaseLabel: 'Atmosphere · Butterflies, sakura & Morton Z-order',
      label: '7 · Wiring SceneEngine & butterflies in src/lib.rs',
      anchor: '',
      offset: 0,
      cam: { zoom: 1.06, panX: 0.0, panY: 0.0, dragY: 0.14, bloom: 0.58 },
      vis: { pts: 1.0, water: 1.0, refl: 1.0, koi: 1.0, constLines: 1.0, halo: 1.0, hair: 1.0, glow: 0.0, ff: 1.0 },
      lines: [
        'mod bouquet;',
        'mod math;',
        'mod pond;',
        '',
        'use wasm_bindgen::prelude::*;',
        '',
        '#[wasm_bindgen]',
        'pub struct SceneEngine {',
        '    pts: Vec<u32>,',
        '    koi: Vec<u32>,',
        '    actors: Vec<ActorBrain>,',
        '}',
        '',
        '#[wasm_bindgen]',
        'impl SceneEngine {',
        '    #[wasm_bindgen(constructor)]',
        '    pub fn new() -> SceneEngine {',
        '        let mut engine = SceneEngine::build_all();',
        '        morton_sort_verts(&mut engine.pts);',
        '        append_moon_and_sakura(&mut engine);',
        '        engine',
        '    }',
        '}',
      ],
    },
    {
      file: 'index.html',
      showcase: false,
      label: '8 · Structuring viewport & dock in index.html',
      anchor: '',
      offset: 0,
      cam: { zoom: 1.02, panX: 0.0, panY: 0.0, dragY: 0.10, bloom: 0.62 },
      vis: { pts: 1.0, water: 1.0, refl: 1.0, koi: 1.0, constLines: 1.0, halo: 1.0, hair: 1.0, glow: 0.0, ff: 1.0 },
      lines: [
        '<!DOCTYPE html>',
        '<html lang="en">',
        '<head>',
        '  <meta charset="utf-8">',
        '  <meta name="viewport" content="width=device-width,initial-scale=1">',
        '  <title>Grand Silk Lilies — Rust + Wasm + WebGL2</title>',
        '  <link rel="stylesheet" href="./styles.css">',
        '</head>',
        '<body>',
        '  <canvas id="gl"></canvas>',
        '  <div class="bloom-dock" id="dock"></div>',
        '  <script type="module" src="./main.js"></script>',
        '</body>',
        '</html>',
      ],
    },
    {
      file: 'styles.css',
      showcase: false,
      label: '9 · Styling glassmorphism dock in styles.css',
      anchor: '',
      offset: 0,
      cam: { zoom: 1.02, panX: 0.0, panY: 0.0, dragY: 0.08, bloom: 0.68 },
      vis: { pts: 1.0, water: 1.0, refl: 1.0, koi: 1.0, constLines: 1.0, halo: 1.0, hair: 1.0, glow: 0.0, ff: 1.0 },
      lines: [
        'html, body {',
        '  margin: 0; height: 100%;',
        '  background: #02040a; overflow: hidden;',
        '}',
        '.bloom-dock {',
        '  position: fixed; left: 50%; bottom: 26px;',
        '  transform: translateX(-50%);',
        '  background: rgba(10, 14, 22, 0.62);',
        '  backdrop-filter: blur(16px);',
        '  border-radius: 999px;',
        '}',
      ],
    },
    {
      file: 'main.js',
      showcase: false,
      label: '10 · Binding WebGL2 shaders & zero-copy Wasm views in main.js',
      anchor: '',
      offset: 0,
      cam: { zoom: 1.04, panX: 0.0, panY: 0.0, dragY: 0.05, bloom: 0.80 },
      vis: { pts: 1.0, water: 1.0, refl: 1.0, koi: 1.0, constLines: 1.0, halo: 1.0, hair: 1.0, glow: 0.0, ff: 1.0 },
      lines: [
        "import init, { SceneEngine } from './pkg/lily_wasm.js';",
        '',
        'const VS = `#version 300 es',
        'precision highp float;',
        'in vec3 aPos;',
        'in vec4 aColSeed;',
        'uniform mat3 uR;',
        'uniform float uT, uZoom, uBloom;',
        'void main() {',
        '  vec3 p = morphFlower(aPos, uBloom);',
        '  vec3 q = uR * p;',
        '  gl_Position = project(q, uZoom);',
        '}`;',
        '',
        'async function boot() {',
        '  await init();',
        '  const engine = new SceneEngine();',
        '  uploadBuf(engine.pts());',
        '  requestAnimationFrame(frameLoop);',
        '}',
      ],
    },
    {
      file: 'src/bouquet.rs',
      showcase: true,
      showcaseLabel: 'Grand Bloom · Opening all 12 silk lilies',
      label: '11 · Tuning grand-bloom petal spread in src/bouquet.rs',
      anchor: 'add_stamens(buf, center, axis, len);',
      offset: 2,
      cam: { zoom: 1.05, panX: 0.0, panY: 0.0, dragY: 0.0, bloom: 1.0 },
      vis: { pts: 1.0, water: 1.0, refl: 1.0, koi: 1.0, constLines: 1.0, halo: 1.0, hair: 1.0, glow: 0.0, ff: 1.0 },
      lines: [
        '',
        'pub fn grand_bloom_curve(bloom: f64) -> f64 {',
        '    smoothstep(0.62, 1.0, bloom)',
        '}',
      ],
    },
  ];

  const TOTAL_SCRIPT_LINES = ACTS.reduce((acc, a) => acc + a.lines.length, 0);
  const editQueue = [];
  for (let aIdx = 0; aIdx < ACTS.length; aIdx++) {
    const act = ACTS[aIdx];
    editQueue.push({ type: 'switch', actIndex: aIdx, act });
    for (let lIdx = 0; lIdx < act.lines.length; lIdx++) {
      editQueue.push({
        type: 'line',
        actIndex: aIdx,
        act,
        text: act.lines[lIdx],
        isLastInAct: lIdx === act.lines.length - 1,
      });
    }
  }

  // DOM References
  const directorStage = document.getElementById('director-stage');
  const codeStage = document.getElementById('code-stage');
  const codeCamera = document.getElementById('code-camera');
  const codePanel = document.getElementById('code-panel');
  const ideBreadcrumb = document.getElementById('ide-breadcrumb');
  const ideTree = document.getElementById('ide-tree');
  const ideTabs = document.getElementById('ide-tabs');
  const ideViewport = document.getElementById('ide-viewport');
  const codeScroll = document.getElementById('code-scroll');
  const glowCursor = document.getElementById('glow-cursor');
  const cursorHalo = document.getElementById('cursor-halo');
  const trailCanvas = document.getElementById('cursor-trail');
  const trailCtx = trailCanvas.getContext('2d');

  const hudBar = document.getElementById('hud-bar');
  const statusDot = document.getElementById('status-dot');
  const statusLabel = document.getElementById('status-label');
  const lineCounter = document.getElementById('line-counter');
  const btnSpeed = document.getElementById('btnSpeed');
  const btnSkip = document.getElementById('btnSkip');
  const btnReplay = document.getElementById('btnReplay');
  const dock = document.getElementById('dock');

  // Build Explorer Tree & Tab Elements
  const fileBuffers = new Map();
  let folderSrcEl = null;

  function initIdeTree() {
    ideTree.innerHTML = '';
    ideTabs.innerHTML = '';
    fileBuffers.clear();

    folderSrcEl = document.createElement('div');
    folderSrcEl.className = 'ide-tree-folder';
    folderSrcEl.textContent = '▾ src';
    folderSrcEl.style.display = 'none';

    let insertedSrcFolder = false;
    for (const f of FILES) {
      if (f.folder === 'src' && !insertedSrcFolder) {
        ideTree.appendChild(folderSrcEl);
        insertedSrcFolder = true;
      }

      const treeItem = document.createElement('div');
      treeItem.className = 'ide-tree-item' + (f.folder === 'src' ? ' nested' : '');
      treeItem.innerHTML = `<span class="ide-tree-name"><span class="ide-ext ext-${f.ext}">${f.ext.toUpperCase()}</span><span>${f.name}</span></span><span class="ide-git-tag">U</span>`;
      ideTree.appendChild(treeItem);

      const tabEl = document.createElement('div');
      tabEl.className = 'ide-tab';
      tabEl.style.display = 'none';
      tabEl.innerHTML = `<span class="ide-ext ext-${f.ext}">${f.ext.toUpperCase()}</span><span>${f.name}</span>`;
      ideTabs.appendChild(tabEl);

      const containerEl = document.createElement('div');
      containerEl.style.display = 'none';
      codeScroll.appendChild(containerEl);

      fileBuffers.set(f.path, {
        meta: f,
        created: false,
        editCount: 0,
        lines: [],
        lineEls: [],
        activeLineEl: null,
        cursorLine: 0,
        cursorCol: 0,
        scrollX: 0,
        scrollY: 0,
        treeItem,
        gitTag: treeItem.querySelector('.ide-git-tag'),
        tabEl,
        containerEl,
      });
    }
  }
  initIdeTree();

  let activeFilePath = 'Cargo.toml';
  function getBuf(path = activeFilePath) {
    return fileBuffers.get(path);
  }

  function switchToFile(path, isNewEditBatch = true) {
    const prev = getBuf(activeFilePath);
    if (prev) {
      prev.containerEl.style.display = 'none';
      prev.treeItem.classList.remove('active');
      prev.tabEl.classList.remove('active');
    }

    activeFilePath = path;
    const cur = getBuf(path);
    if (!cur) return;

    if (!cur.created) {
      cur.created = true;
      if (cur.meta.folder === 'src' && folderSrcEl) folderSrcEl.style.display = 'block';
      cur.treeItem.classList.add('created');
      cur.tabEl.style.display = 'inline-flex';
      cur.gitTag.textContent = 'U';
      cur.gitTag.classList.remove('mod');
    } else if (isNewEditBatch) {
      cur.editCount++;
      cur.gitTag.textContent = 'M';
      cur.gitTag.classList.add('mod');
    }

    cur.containerEl.style.display = 'block';
    cur.treeItem.classList.add('active');
    cur.tabEl.classList.add('active');
    ideBreadcrumb.textContent = `GrandSilkLilies / ${path.replace(/\//g, ' / ')}`;
    try { cur.tabEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }); } catch (_) {}
  }

  // Measure Font Metrics once
  let charW = 6.3, lineH = 16.0, gutterW = 30;
  function measureEditorMetrics() {
    const probe = document.createElement('div');
    probe.className = 'code-line';
    probe.style.visibility = 'hidden';
    probe.innerHTML = '<span class="ln">1</span><span class="src">MMMMMMMMMM</span>';
    codeScroll.appendChild(probe);
    const lnRect = probe.querySelector('.ln').getBoundingClientRect();
    const srcRect = probe.querySelector('.src').getBoundingClientRect();
    gutterW = lnRect.width || 30;
    charW = (srcRect.width / 10) || 6.3;
    lineH = probe.getBoundingClientRect().height || 16.0;
    codeScroll.removeChild(probe);
  }
  measureEditorMetrics();

  function sizeTrailCanvas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = ideViewport.getBoundingClientRect();
    trailCanvas.width = Math.max(1, Math.round(rect.width * dpr));
    trailCanvas.height = Math.max(1, Math.round(rect.height * dpr));
    trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  sizeTrailCanvas();
  window.addEventListener('resize', () => {
    measureEditorMetrics();
    sizeTrailCanvas();
  }, { passive: true });

  // Syntax Highlighter (Rust + TOML + GLSL + JS/HTML/CSS)
  const KW_SET = new Set([
    'pub', 'fn', 'struct', 'impl', 'mod', 'use', 'const', 'let', 'mut', 'for', 'in',
    'if', 'else', 'return', 'as', 'async', 'await', 'import', 'from', 'function',
    'uniform', 'attribute', 'varying', 'precision', 'highp', 'mediump', 'void', 'discard'
  ]);
  const TYPE_SET = new Set([
    'f64', 'f32', 'u32', 'usize', 'bool', 'Vec', 'SceneEngine', 'ActorBrain',
    'float', 'vec2', 'vec3', 'vec4', 'mat3', 'String'
  ]);
  const FN_SET = new Set([
    'clamp', 'smoothstep', 'norm', 'cross', 'sqrt', 'cos', 'sin', 'exp', 'max', 'min',
    'pack_vertex', 'ruffled_petal', 'add_stamens', 'pack_pond_dot', 'sculpt_koi_body',
    'emit_bioluminescent_wake', 'morton_sort_verts', 'append_moon_and_sakura',
    'morphFlower', 'project', 'init', 'uploadBuf', 'requestAnimationFrame'
  ]);

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlightCode(line) {
    if (!line) return '';
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('#[')) {
      return `<span class="tok-com">${escapeHtml(line)}</span>`;
    }
    const tokenRegex = /('(?:\\.|[^'])*'|"(?:\\.|[^"])*"|`[^`]*`|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b|[=+\-*/<>!&|?:]+)/g;
    let out = '';
    let lastIdx = 0;
    let match;
    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIdx) out += escapeHtml(line.slice(lastIdx, match.index));
      const tok = match[0];
      const first = tok[0];
      if (first === "'" || first === '"' || first === '`') {
        out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
      } else if (first >= '0' && first <= '9') {
        out += `<span class="tok-num">${tok}</span>`;
      } else if (KW_SET.has(tok)) {
        out += `<span class="tok-kw">${tok}</span>`;
      } else if (TYPE_SET.has(tok)) {
        out += `<span class="tok-type">${tok}</span>`;
      } else if (FN_SET.has(tok) || line[match.index + tok.length] === '(') {
        out += `<span class="tok-fn">${tok}</span>`;
      } else if (/^[A-Za-z_]/.test(first)) {
        out += escapeHtml(tok);
      } else {
        out += `<span class="tok-op">${escapeHtml(tok)}</span>`;
      }
      lastIdx = match.index + tok.length;
    }
    if (lastIdx < line.length) out += escapeHtml(line.slice(lastIdx));
    return out;
  }

  function insertLineInBuf(buf, idx, text, flash = false) {
    buf.lines.splice(idx, 0, text);
    const div = document.createElement('div');
    div.className = 'code-line' + (flash ? ' flash' : '');
    const ln = document.createElement('span');
    ln.className = 'ln';
    ln.textContent = String(idx + 1);
    const src = document.createElement('span');
    src.className = 'src';
    src.innerHTML = highlightCode(text);
    div.appendChild(ln);
    div.appendChild(src);

    if (idx >= buf.lineEls.length) {
      buf.containerEl.appendChild(div);
      buf.lineEls.push(div);
    } else {
      buf.containerEl.insertBefore(div, buf.lineEls[idx]);
      buf.lineEls.splice(idx, 0, div);
      for (let i = idx + 1; i < buf.lineEls.length; i++) {
        buf.lineEls[i].firstChild.textContent = String(i + 1);
      }
    }

    if (buf.activeLineEl) buf.activeLineEl.classList.remove('active');
    buf.activeLineEl = div;
    div.classList.add('active');
  }

  function updateLineInBuf(buf, idx, text) {
    buf.lines[idx] = text;
    if (buf.lineEls[idx]) {
      buf.lineEls[idx].lastChild.innerHTML = highlightCode(text);
    }
  }

  // Director & Progressive Layer Visibility State
  const visTarget = { pts: 0, water: 0, refl: 0, koi: 0, constLines: 0, halo: 0, hair: 0, glow: 0, ff: 0 };
  const visCur = { pts: 0, water: 0, refl: 0, koi: 0, constLines: 0, halo: 0, hair: 0, glow: 0, ff: 0, layoutX: 0, layoutY: 0, black: true };

  let codingPhase = 'black'; // 'black' -> 'coding' -> 'done'
  let directorMode = 'typing'; // 'typing' | 'showcase'
  let showcaseTimer = 0;
  let activeActLabel = ACTS[0].label;
  let wasmReady = false;
  let pendingIntroReset = false;

  const startClock = performance.now();
  let queueIdx = 0;
  let currentLineText = '';
  let charFloat = 0;
  let jumpPauseTimer = 0;
  let writtenLineCount = 0;
  let speedMultiplier = 1.0;

  const dirCam = { scale: 1.0, x: 0, y: 0, tScale: 1.0, tX: 0, tY: 0 };
  let targetCam = { zoom: 1.0, panX: 0, panY: 0, dragY: 0, bloom: 0.0 };
  const trailPoints = [];

  function enterTypingFocus() {
    directorMode = 'typing';
    glowCursor.classList.remove('paused');
    codePanel.classList.add('focused');
    statusDot.classList.remove('showcase');
    statusLabel.textContent = activeActLabel;

    const W = window.innerWidth;
    const isPortrait = W <= 720;
    if (isPortrait) {
      dirCam.tScale = 1.18;
      dirCam.tX = -W * 0.03;
      dirCam.tY = -12;
    } else {
      dirCam.tScale = 1.26;
      dirCam.tX = 0;
      dirCam.tY = -10;
    }
  }

  function enterShowcaseFocus(act) {
    directorMode = 'showcase';
    showcaseTimer = 1.65 / speedMultiplier;
    glowCursor.classList.add('paused');
    codePanel.classList.remove('focused');
    statusDot.classList.add('showcase');
    if (act.showcaseLabel) statusLabel.textContent = act.showcaseLabel;

    Object.assign(visTarget, act.vis);
    targetCam = act.cam;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const isPortrait = W <= 720;
    if (isPortrait) {
      dirCam.tScale = 1.03;
      dirCam.tX = -W * 0.015;
      dirCam.tY = -H * 0.03;
    } else {
      dirCam.tScale = 1.03;
      dirCam.tX = -W * 0.03;
      dirCam.tY = 0;
    }
  }

  function resetLiveCoding() {
    codingPhase = 'coding';
    initIdeTree();
    queueIdx = 0;
    currentLineText = '';
    charFloat = 0;
    jumpPauseTimer = 0.16;
    writtenLineCount = 0;
    trailPoints.length = 0;
    Object.keys(visTarget).forEach(k => { visTarget[k] = 0; visCur[k] = 0; });
    visCur.black = false;

    switchToFile(ACTS[0].file, false);
    activeActLabel = ACTS[0].label;
    enterTypingFocus();

    codeStage.classList.remove('dissolved');
    codeStage.classList.add('visible');
    hudBar.classList.add('visible');
    dock.classList.remove('visible');
    btnSpeed.style.display = '';
    btnSkip.style.display = '';
    btnReplay.style.display = 'none';
    lineCounter.textContent = `Ln 1 · 1 / ${TOTAL_SCRIPT_LINES}`;
  }

  function finishLiveCoding(instant = false) {
    if (codingPhase === 'done' && !instant) return;
    while (queueIdx < editQueue.length) {
      const item = editQueue[queueIdx++];
      if (item.type === 'switch') {
        switchToFile(item.act.file, true);
        const buf = getBuf(item.act.file);
        const anchorIdx = item.act.anchor ? buf.lines.findIndex(l => l.includes(item.act.anchor)) : -1;
        buf.cursorLine = anchorIdx >= 0 ? Math.min(buf.lines.length, anchorIdx + item.act.offset) : buf.lines.length;
      } else {
        const buf = getBuf(item.act.file);
        insertLineInBuf(buf, buf.cursorLine, item.text, false);
        buf.cursorLine++;
        writtenLineCount++;
      }
      Object.assign(visTarget, item.act.vis);
    }

    Object.keys(visTarget).forEach(k => {
      visTarget[k] = 1.0;
      if (instant) visCur[k] = 1.0;
    });
    visCur.black = false;

    codingPhase = 'done';
    directorMode = 'typing';
    dirCam.tScale = 1.0;
    dirCam.tX = 0;
    dirCam.tY = 0;
    glowCursor.classList.remove('paused');
    codePanel.classList.remove('focused');
    statusDot.classList.remove('showcase');

    codeStage.classList.add('dissolved');
    codeStage.classList.remove('visible');
    dock.classList.add('visible');
    btnSpeed.style.display = 'none';
    btnSkip.style.display = 'none';
    btnReplay.style.display = '';
    statusLabel.textContent = 'Grand Silk Lilies · Interactive';
    lineCounter.textContent = `${writtenLineCount} lines · 8 files`;
    pendingIntroReset = true;
  }

  btnSpeed.addEventListener('click', e => {
    e.stopPropagation();
    speedMultiplier = speedMultiplier < 1.5 ? 2.2 : 1.0;
    btnSpeed.textContent = speedMultiplier > 1.5 ? '2.2× Speed' : '1× Speed';
  });
  btnSkip.addEventListener('click', e => {
    e.stopPropagation();
    finishLiveCoding(true);
  });
  btnReplay.addEventListener('click', e => {
    e.stopPropagation();
    resetLiveCoding();
  });

  function stepLiveCoding(dt, now) {
    if (codingPhase === 'black') {
      if (wasmReady && now - startClock >= 420) {
        resetLiveCoding();
      }
      return;
    }
    if (codingPhase !== 'coding') return;

    if (directorMode === 'showcase') {
      showcaseTimer -= dt;
      if (showcaseTimer <= 0) {
        enterTypingFocus();
        targetCam = {
          zoom: Math.min(1.18, targetCam.zoom),
          panX: 0,
          panY: 0,
          dragY: 0.08,
          bloom: targetCam.bloom,
        };
      }
      return;
    }

    if (jumpPauseTimer > 0) {
      jumpPauseTimer -= dt * speedMultiplier;
      return;
    }

    const charsPerSec = 148 * speedMultiplier;
    charFloat += dt * charsPerSec;

    let stepsGuard = 0;
    while (charFloat >= 1 && queueIdx < editQueue.length && stepsGuard++ < 36) {
      const item = editQueue[queueIdx];
      if (item.type === 'switch') {
        switchToFile(item.act.file, true);
        const buf = getBuf(item.act.file);
        const anchorIdx = item.act.anchor ? buf.lines.findIndex(l => l.includes(item.act.anchor)) : -1;
        buf.cursorLine = anchorIdx >= 0 ? Math.min(buf.lines.length, anchorIdx + item.act.offset) : buf.lines.length;
        buf.cursorCol = 0;
        currentLineText = '';
        activeActLabel = item.act.label;
        statusLabel.textContent = activeActLabel;
        if (!item.act.showcase) {
          Object.assign(visTarget, item.act.vis);
          targetCam = item.act.cam;
        }
        queueIdx++;
        jumpPauseTimer = 0.24;
        break;
      } else {
        const buf = getBuf(item.act.file);
        if (buf.cursorCol === 0 && currentLineText === '') {
          insertLineInBuf(buf, buf.cursorLine, '', true);
        }
        const fullText = item.text;
        if (fullText.length === 0) {
          buf.cursorCol = 0;
          buf.cursorLine++;
          writtenLineCount++;
          queueIdx++;
          charFloat -= 1;
          lineCounter.textContent = `Ln ${buf.cursorLine + 1} · ${Math.min(writtenLineCount, TOTAL_SCRIPT_LINES)} / ${TOTAL_SCRIPT_LINES}`;
          if (item.isLastInAct && item.act.showcase) {
            enterShowcaseFocus(item.act);
            break;
          }
        } else {
          const take = Math.min(fullText.length - buf.cursorCol, Math.max(1, Math.floor(charFloat)));
          buf.cursorCol += take;
          charFloat -= take;
          currentLineText = fullText.slice(0, buf.cursorCol);
          updateLineInBuf(buf, buf.cursorLine, currentLineText);

          if (buf.cursorCol >= fullText.length) {
            buf.cursorCol = 0;
            currentLineText = '';
            buf.cursorLine++;
            writtenLineCount++;
            queueIdx++;
            lineCounter.textContent = `Ln ${buf.cursorLine + 1} · ${Math.min(writtenLineCount, TOTAL_SCRIPT_LINES)} / ${TOTAL_SCRIPT_LINES}`;
            if (item.isLastInAct && item.act.showcase) {
              enterShowcaseFocus(item.act);
              break;
            }
          }
        }
      }
    }

    if (queueIdx >= editQueue.length && directorMode !== 'showcase') {
      finishLiveCoding(false);
    }
  }

  function updateDirectorAndEditor(dt) {
    const W = window.innerWidth;
    const isPortrait = W <= 720;

    const targetLayoutX = codingPhase === 'coding' ? (isPortrait ? 0.0 : 0.42) : 0.0;
    const targetLayoutY = codingPhase === 'coding' ? (isPortrait ? -0.40 : 0.0) : 0.0;
    const layoutRate = Math.min(1, dt * 6.0);
    visCur.layoutX += (targetLayoutX - visCur.layoutX) * layoutRate;
    visCur.layoutY += (targetLayoutY - visCur.layoutY) * layoutRate;

    const whipRate = Math.min(1, dt * 9.0);
    dirCam.scale += (dirCam.tScale - dirCam.scale) * whipRate;
    dirCam.x += (dirCam.tX - dirCam.x) * whipRate;
    dirCam.y += (dirCam.tY - dirCam.y) * whipRate;
    directorStage.style.transform = `translate3d(${dirCam.x.toFixed(2)}px, ${dirCam.y.toFixed(2)}px, 0) scale(${dirCam.scale.toFixed(4)})`;

    const matRate = Math.min(1, dt * 2.8);
    for (const k of Object.keys(visTarget)) {
      visCur[k] += (visTarget[k] - visCur[k]) * matRate;
    }

    if (codingPhase !== 'coding') return;
    const buf = getBuf(activeFilePath);
    if (!buf) return;

    const viewRect = ideViewport.getBoundingClientRect();
    const invScale = 1.0 / Math.max(0.5, dirCam.scale);
    const viewH = (viewRect.height * invScale) || 320;
    const viewW = (viewRect.width * invScale) || 260;

    const rawY = 10 + buf.cursorLine * lineH;
    const rawX = gutterW + buf.cursorCol * charW;

    const desiredScrollY = Math.max(0, rawY - viewH * 0.44);
    const desiredScrollX = Math.max(0, rawX - viewW * 0.72);

    buf.scrollY += (desiredScrollY - buf.scrollY) * Math.min(1, dt * 13.0);
    buf.scrollX += (desiredScrollX - buf.scrollX) * Math.min(1, dt * 13.0);

    codeScroll.style.transform = `translate3d(${(-buf.scrollX).toFixed(2)}px, ${(-buf.scrollY).toFixed(2)}px, 0)`;

    const cx = rawX - buf.scrollX;
    const cy = rawY - buf.scrollY + 1;
    glowCursor.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
    cursorHalo.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;

    if (directorMode === 'typing') {
      trailPoints.push({ x: cx + 1, y: cy + 7.0, life: 1.0 });
      if (trailPoints.length > 26) trailPoints.shift();
    }

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    trailCtx.clearRect(0, 0, trailCanvas.width / dpr, trailCanvas.height / dpr);
    for (let i = trailPoints.length - 1; i >= 0; i--) {
      const pt = trailPoints[i];
      pt.life -= dt * 3.5;
      if (pt.life <= 0) {
        trailPoints.splice(i, 1);
        continue;
      }
      if (i > 0) {
        const prev = trailPoints[i - 1];
        trailCtx.beginPath();
        trailCtx.moveTo(prev.x, prev.y);
        trailCtx.lineTo(pt.x, pt.y);
        trailCtx.strokeStyle = `rgba(130, 236, 255, ${(pt.life * 0.44).toFixed(3)})`;
        trailCtx.lineWidth = 2.2 * pt.life;
        trailCtx.lineCap = 'round';
        trailCtx.stroke();
      }
    }
  }

  window.__LILY_DIRECTOR = {
    onWasmReady() {
      wasmReady = true;
    },
    tick(dt, now, state) {
      stepLiveCoding(dt, now);
      updateDirectorAndEditor(dt);

      const resetIntro = pendingIntroReset;
      pendingIntroReset = false;

      return {
        resetIntro,
        overrideCam: codingPhase === 'coding' && !state.dragging && !state.pinching,
        camRate: directorMode === 'showcase' ? Math.min(1, dt * 7.5) : Math.min(1, dt * 4.5),
        cam: targetCam,
        vis: visCur,
      };
    },
  };
})();
