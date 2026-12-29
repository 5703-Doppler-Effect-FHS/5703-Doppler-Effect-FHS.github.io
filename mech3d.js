// Small 3D viewer for the mechanism models (m3d-*.bin). Each .bin file is a gzip of: header length, JSON header, then vertex data.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { nameTag, firstSolid } from "./nametag.js";

// A move is a list of [time, x, y, z, turns]. The part glides through the points and stops wherever two points match.
const glide = (K, t, v) => {
  let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const b = K[i], c = K[i + 1]; if (!c || t <= b[0]) return (v.set(b[1], b[2], b[3]), b[4]); if (t >= c[0]) return (v.set(c[1], c[2], c[3]), c[4]);
  const same = (p, q) => !p || !q || (p[1] === q[1] && p[2] === q[2] && p[3] === q[3]), a = K[i - 1], d = K[i + 2], L = c[0] - b[0], u = (t - b[0]) / L, u2 = u * u, u3 = u2 * u;
  const out = [1, 2, 3, 4].map(k => { const m0 = same(a, b) ? 0 : (c[k] - a[k]) / (c[0] - a[0]) * L, m1 = same(c, d) ? 0 : (d[k] - b[k]) / (d[0] - b[0]) * L; return (2 * u3 - 3 * u2 + 1) * b[k] + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * c[k] + (u3 - u2) * m1; });
  v.set(out[0], out[1], out[2]); return out[3];
};
// One file can hold several stories about the same robot
export const story = (d, name) => { const w = name && d.h.variants && d.h.variants[name]; if (!w) return d; const gone = new Set(w.hide || []), out = g => g && (gone.has(g) || gone.has((w.groups[g] || {}).pa)); return { ...d, h: { ...d.h, ...w, items: d.h.items.filter(i => !out(i.g)) } }; };
const M4 = a => new THREE.Matrix4().set(...a, 0, 0, 0, 1);
export async function readModel(url) {
  const r = await fetch(url); if (!r.ok) throw Error("The 3D model did not load.");
  let buf = await r.arrayBuffer(); const b = new Uint8Array(buf);
  if (b[0] === 31 && b[1] === 139) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
  return { h, buf, base: 4 + n };
}
export function mount(el, model, opt = {}) {
  const { h, buf, base } = model, scene = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opt.still });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.setPixelRatio(opt.still ? 1 : Math.min(2, devicePixelRatio || 1)); el.append(renderer.domElement);
  const cv = renderer.domElement; cv.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y";
  const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environment = env;
  const key = new THREE.DirectionalLight(0xffffff, 1.6), rim = new THREE.DirectionalLight(0xffffff, .8); scene.add(new THREE.HemisphereLight(0xffffff, 0xb8bcc2, .9), key, rim, key.target, rim.target);
  let st = { pull: 0 };
  const mats = h.mats.map(([c, m, r, a, e]) => new THREE.MeshStandardMaterial({ color: e ? "#000" : c, emissive: e ? c : "#000", metalness: m, roughness: r, transparent: a < 1, opacity: a, depthWrite: a === 1, side: THREE.DoubleSide, envMapIntensity: m > .5 ? 1.5 : 1.1 }));
  // on plain parts, show the inside of a cut as a darker flat color
  if (h.solid) for (const m of mats) m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <dithering_fragment>", "#include <dithering_fragment>\n if(!gl_FrontFacing) gl_FragColor.rgb = diffuse * 0.32;"); };
  const geos = h.parts.map(p => p.q.map(([m, a, b, n, c, ni, big, lo, sc]) => {
    const g = new THREE.BufferGeometry(), q = new Uint16Array(buf, base + a, n * 4), pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = lo[k] + q[i * 4 + k] * (sc.length ? sc[k] : sc);
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Int8Array(buf, base + b, n * 4), 4), 3, 0, true));
    g.setIndex(new THREE.BufferAttribute(big ? new Uint32Array(buf, base + c, ni) : new Uint16Array(buf, base + c, ni), 1)); return [g, m];
  }));
  const world = new THREE.Group(); world.rotation.x = -Math.PI / 2; scene.add(world);   // models are z up
  const groups = {}; for (const k in h.groups) { groups[k] = new THREE.Group(); groups[k].matrixAutoUpdate = false; }
  for (const k in h.groups) (h.groups[k].pa ? groups[h.groups[k].pa] : world).add(groups[k]);
  const items = h.items.map(it => {
    const o = new THREE.Group(); o.matrixAutoUpdate = false; o.base = M4(it.m); o.matrix.copy(o.base); o.ex = it.x && new THREE.Vector3(...it.x);
    o.grp = it.g; o.part = h.parts[it.p]; o.label = it.l || o.part.l;
    for (const [g, m] of geos[it.p]) { const s = new THREE.Mesh(g, mats[m]); s.item = o; o.add(s); }
    (it.g ? groups[it.g] : world).add(o); return o;
  });
  const chains = h.paths.map(p => {
    const P = p.pts, N = P.length / 2, cum = new Float64Array(N + 1);
    for (let i = 0; i < N; i++) { const j = (i + 1) % N; cum[i + 1] = cum[i] + Math.hypot(P[j * 2] - P[i * 2], P[j * 2 + 1] - P[i * 2 + 1]); }
    const frame = M4(p.f), holder = new THREE.Group(); holder.matrixAutoUpdate = false; holder.base = frame; holder.matrix.copy(frame); holder.ex = p.x && new THREE.Vector3(...p.x); (p.g ? groups[p.g] : world).add(holder);
    const inst = p.p.flatMap((pi, k) => geos[pi].map(([g, m]) => { const c = Math.ceil((p.n - k) / p.p.length), im = new THREE.InstancedMesh(g, mats[m], c); im.frustumCulled = false; im.k = k; im.item = holder; holder.add(im); return im; }));
    holder.part = h.parts[p.p[0]]; holder.label = p.l || holder.part.l;
    const L = cum[N], at = s => { s = ((s % L) + L) % L; let a = 0, b = N; while (b - a > 1) { const c = a + b >> 1; cum[c] <= s ? a = c : b = c; } const f = (s - cum[a]) / (cum[a + 1] - cum[a] || 1), j = (a + 1) % N; return [P[a * 2] + (P[j * 2] - P[a * 2]) * f, P[a * 2 + 1] + (P[j * 2 + 1] - P[a * 2 + 1]) * f]; };
    return { p, inst, at, step: L / p.n, holder };
  });
  const cords = (h.cords || []).map(c => { const g = new THREE.CylinderGeometry(c.r, c.r, 1, 8), hold = new THREE.Group(); hold.label = c.l; hold.part = { l: c.l, k: "", u: "" }; world.add(hold); const segs = c.pts.slice(1).map(() => { const m = new THREE.Mesh(g, mats[c.m]); m.item = hold; m.matrixAutoUpdate = false; hold.add(m); return m; }); return { c, segs }; });
  const at3 = ([g, x, y, z]) => { const v = new THREE.Vector3(x, y, z); for (let k = g; k; k = h.groups[k].pa) v.applyMatrix4(groups[k].matrix); return v; }, yy = new THREE.Vector3(0, 1, 0);
  const tmp = new THREE.Matrix4(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), v0 = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), q1v = new THREE.Vector3();
  function pose(t, pull) {
    for (const k in h.groups) {
      const g = h.groups[k], m = groups[k].matrix;
      if (g.k) { const n = glide(g.k, ((t % h.loop) + h.loop) % h.loop, v0); q0.setFromAxisAngle(q1v.set(...g.a), n * Math.PI * 2); m.compose(v0, q0, one);
      } else if (g.pos) { const f = ((t / g.T) % 1 + 1) % 1 * g.n, a = Math.floor(f) % g.n, b = (a + 1) % g.n, u = f - Math.floor(f);
        v0.set(...[0, 1, 2].map(i => g.pos[a * 3 + i] * (1 - u) + g.pos[b * 3 + i] * u)); q0.fromArray(g.q, a * 4); q1.fromArray(g.q, b * 4); m.compose(v0, q0.slerp(q1, u), one);
      } else { v0.set(...g.a); m.makeRotationAxis(v0, g.w * t * Math.PI * 2 + (g.ph || 0)); m.premultiply(tmp.makeTranslation(...g.o)); m.multiply(tmp.makeTranslation(-g.o[0], -g.o[1], -g.o[2])); }
      groups[k].matrixWorldNeedsUpdate = true;
    }
    for (const o of [...items, ...chains.map(c => c.holder)]) if (o.ex) { o.matrix.copy(o.base); if (pull) { const G = new THREE.Matrix4(); for (let k = o.grp; k; k = h.groups[k].pa) G.premultiply(groups[k].matrix); o.matrix.premultiply(G); o.matrix.premultiply(tmp.makeTranslation(o.ex.x * pull, o.ex.y * pull, o.ex.z * pull)); o.matrix.premultiply(G.invert()); } o.matrixWorldNeedsUpdate = true; }
    for (const c of chains) for (const im of c.inst) {
      const n = c.p.p.length; for (let i = 0; i < im.count; i++) { const s = (i * n + im.k) * c.step + c.p.v * t, a = c.at(s), b = c.at(s + c.step), an = Math.atan2(b[1] - a[1], b[0] - a[0]); tmp.makeRotationZ(an); tmp.setPosition((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); im.setMatrixAt(i, tmp); }
      im.instanceMatrix.needsUpdate = true;
    }
    for (const { c, segs } of cords) { const p = c.pts.map(at3); segs.forEach((m, i) => { const d = p[i + 1].clone().sub(p[i]), L = d.length() || .001; m.matrix.compose(p[i].clone().add(p[i + 1]).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(yy, d.divideScalar(L)), new THREE.Vector3(1, L, 1)); m.matrixWorldNeedsUpdate = true; }); }
  }
  const world8 = p => { const b = new THREE.Box3(), pts = [], v = new THREE.Vector3(); for (const f of Object.values(h.groups).some(g => g.pos || g.k) ? [0, .12, .25, .37, .5, .62, .75, .87] : [0]) { pose(f * h.loop, p); scene.updateMatrixWorld(true); for (const o of items) { if (o.part.bg) continue; const c = new THREE.Box3().setFromObject(o); b.union(c); for (let i = 0; i < 8; i++) pts.push(new THREE.Vector3(i & 1 ? c.max.x : c.min.x, i & 2 ? c.max.y : c.min.y, i & 4 ? c.max.z : c.min.z)); } for (const c of chains) { const P = c.p.pts; for (let i = 0; i < P.length; i += 16) { v.set(P[i], P[i + 1], 0).applyMatrix4(c.holder.matrixWorld); b.expandByPoint(v); pts.push(v.clone()); } } } return { b, pts }; };
  const open = world8(1), shut = world8(0), bb = shut.b, mid = bb.getCenter(new THREE.Vector3()), size = bb.getSize(new THREE.Vector3()).length() / 2;
  const cam = new THREE.PerspectiveCamera(28, 1, size / 50, size * 60), ctl = new OrbitControls(cam, cv);
  // stand back just far enough for every part to be in the picture
  const frame = (pts, dir) => {
    const f = dir.clone().negate(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f), ty = Math.tan(cam.fov * Math.PI / 360) * .92, tx = ty * cam.aspect, c = mid.clone(), q = new THREE.Vector3(); let d = size;
    for (let k = 0; k < 6; k++) {
      d = 0; for (const p of pts) { q.copy(p).sub(c); const z = q.dot(f); d = Math.max(d, Math.abs(q.dot(r)) / tx - z, Math.abs(q.dot(u)) / ty - z); }
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of pts) { q.copy(p).sub(c); const z = d + q.dot(f), x = q.dot(r) / z, y = q.dot(u) / z; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      c.addScaledVector(r, (x0 + x1) / 2 * d).addScaledVector(u, (y0 + y1) / 2 * d);
    } return { c, d };
  };
  const dir0 = () => new THREE.Vector3(h.cam[0], h.cam[2], -h.cam[1]).normalize();
  const place = (d, p) => { const a = frame(shut.pts, d), b = p ? frame(open.pts, d) : a; return { c: a.c.clone().lerp(b.c, p), d: a.d + (b.d - a.d) * p }; };
  const home = () => { const d = dir0(), t = place(d, st.pull); ctl.target.copy(t.c); cam.position.copy(t.c).addScaledVector(d, t.d); ctl.update(); };
  const step = (a, b) => { const v = cam.position.clone().sub(ctl.target), n = v.clone().normalize(), A = place(n, a), B = place(n, b); ctl.target.add(B.c).sub(A.c); cam.position.copy(ctl.target).addScaledVector(v, B.d / A.d); ctl.update(); };
  key.position.copy(mid).add(v0.set(size * 1.5, size * 3, size * 2)); key.target.position.copy(mid); rim.position.copy(mid).add(v0.set(-size * 2, size, -size * 2)); rim.target.position.copy(mid);
  ctl.enableDamping = !opt.still; ctl.dampingFactor = .12; ctl.enableZoom = false; ctl.zoomToCursor = true; ctl.minDistance = size * .3; ctl.maxDistance = size * 14; ctl.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  cv.addEventListener("pointerdown", () => { ctl.enableZoom = true; }); const off = e => { if (!el.contains(e.target)) ctl.enableZoom = false; }; document.addEventListener("pointerdown", off);
  st = { t: 0, play: !opt.paused, speed: 1, pull: 0, dirty: true };
  const size2 = () => { const w = el.clientWidth, H = el.clientHeight; if (!w || !H) return; const first = !cam.sized; renderer.setSize(w, H, false); const was = cam.aspect; cam.aspect = w / H; cam.updateProjectionMatrix(); if (first || was < 1.1 !== cam.aspect < 1.1) home(); cam.sized = true; st.dirty = true; };
  ctl.addEventListener("change", () => { st.dirty = true; });
  // pointing at a part lights it up
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(); let lit = null;
  const tag = opt.still ? null : nameTag(el, cam);
  const light = (o, hit) => { if (o === lit) o = hit ? null : o; if (o === lit) return; if (tag) tag.show(o && o.label, o, hit, o ? { sku: o.part.k, url: o.part.u, info: (h.info || {})[o.label] } : {}); if (lit) lit.traverse(m => { if (m.isMesh) m.material = m.keep; }); lit = o; if (o) o.traverse(m => { if (m.isMesh) { m.keep = m.material; m.material = m.material.clone(); m.material.emissive.set("#2f7fff"); m.material.emissiveIntensity = .55; } }); st.dirty = true; opt.onpart && opt.onpart(o && { label: o.label, sku: o.part.k, url: o.part.u, info: (h.info || {})[o.label] }); };
  const pick = e => { const r = cv.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(mouse, cam); const hits = ray.intersectObject(world, true), named = hits.filter(q => q.object.item && q.object.item.label), x = firstSolid(named.length ? named : hits); return x ? [x.object.item, x.point] : [null]; };
  if (!opt.still) { let dx = 0, dy = 0; cv.addEventListener("pointerdown", e => { dx = e.clientX; dy = e.clientY; }); cv.addEventListener("pointerup", e => { if (Math.hypot(e.clientX - dx, e.clientY - dy) < 6) light(...pick(e)); }); }
  // how it works: labels tied to parts, lit parts and arrows that show which way things turn
  const everything = () => [...items, ...chains.map(c => c.holder)];
  const find = key => { const [l, g] = key.split("@"); return everything().filter(o => o.label === l && (g === undefined || String(o.grp) === g)); };
  const layerEl = document.createElement("div"); layerEl.className = "tags3d"; layerEl.setAttribute("aria-hidden", "true");
  const NS = "http://www.w3.org/2000/svg", lines = document.createElementNS(NS, "svg"); layerEl.append(lines); if (!opt.still) el.append(layerEl);
  const arrowMat = new THREE.MeshBasicMaterial({ color: "#1f7aff", depthTest: false, transparent: true, opacity: .9, toneMapped: false });
  let shown = [], tags = [], glow = [], blink = 0;
  // parts light up briefly, then go back to their real colors
  const unglow = () => { clearTimeout(blink); for (const m of glow) { m.material.dispose(); m.material = m.plain; } glow = []; st.dirty = true; };
  const arrowAt = (curve, head, dir, parent, r) => {
    const t = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, r, 8), arrowMat), c = new THREE.Mesh(new THREE.ConeGeometry(r * 3, r * 7, 14), arrowMat);
    c.position.copy(head); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    for (const m of [t, c]) { m.renderOrder = 9; m.raycast = () => {}; parent.add(m); shown.push(m); }
  };
  const spinArrow = key => {
    const g = h.groups[key]; if (!g || g.w == null) return;
    const axis = new THREE.Vector3(...g.a).normalize(), o = new THREE.Vector3(...g.o);
    // radius and thickness of the widest part on this axle, in model units
    let R = 0, lo = 0, hi = 0; const v = new THREE.Vector3(), p = new THREE.Vector3();
    for (const it of items) { if (it.grp !== key || /shaft/i.test(it.label)) continue; let r = 0, z0 = 1e9, z1 = -1e9;
      for (const m of it.children) { const a = m.geometry.getAttribute("position"), skip = Math.max(1, a.count / 600 | 0);
        for (let i = 0; i < a.count; i += skip) { p.fromBufferAttribute(a, i).applyMatrix4(it.base).sub(o); const z = p.dot(axis); r = Math.max(r, v.copy(p).addScaledVector(axis, -z).length()); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } }
      if (r > R + 1) { R = r; lo = z0; hi = z1; } }
    if (!R) return;
    const cam3 = new THREE.Vector3(...h.cam), side = cam3.dot(axis) < 0 ? -1 : 1, lift = side > 0 ? hi + 3 : lo - 3;
    const u = new THREE.Vector3(0, 0, 1); if (Math.abs(axis.z) > .9) u.set(1, 0, 0); u.addScaledVector(axis, -u.dot(axis)).normalize(); const w = new THREE.Vector3().crossVectors(axis, u);
    const rad = R + Math.max(3, size * .025), sign = g.w < 0 ? -1 : 1, at = t => new THREE.Vector3().copy(o).addScaledVector(axis, lift).addScaledVector(u, Math.cos(t) * rad).addScaledVector(w, Math.sin(t) * rad);
    const curve = new THREE.Curve(); curve.getPoint = (f, out = new THREE.Vector3()) => out.copy(at(sign * (f * 1.5 - .75)));
    const end = curve.getPoint(1), tangent = end.clone().sub(curve.getPoint(.98)).normalize();
    arrowAt(curve, end, tangent, g.pa ? groups[g.pa] : world, Math.max(.9, size * .007));
  };
  const goArrow = ([a, b]) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); arrowAt(new THREE.LineCurve3(A, B), B, B.clone().sub(A).normalize(), world, Math.max(.9, size * .008)); };
  const clearStep = () => { for (const m of shown) { m.removeFromParent(); m.geometry.dispose(); } shown = []; unglow(); for (const t of tags) { t.el.remove(); t.line.remove(); t.dot.remove(); } tags = []; };
  const showStep = s => {
    light(null); clearStep(); if (!s) { st.dirty = true; return; }
    (s.spin || []).forEach(spinArrow); (s.go || []).forEach(goArrow);
    for (const [key, text] of s.tag || []) {
      const found = find(key); if (!found.length) continue;
      for (const o of found) o.traverse(m => { if (m.isMesh && !glow.includes(m)) { m.plain = m.material; m.material = m.material.clone(); m.material.emissive.set("#2f7fff"); m.material.emissiveIntensity = .35; glow.push(m); } });
      const d = document.createElement("span"); d.textContent = text; layerEl.append(d);
      const line = document.createElementNS(NS, "line"), dot = document.createElementNS(NS, "circle"); dot.setAttribute("r", 3.5); lines.append(line, dot);
      tags.push({ o: found[0], el: d, line, dot });
    }
    blink = setTimeout(unglow, 1300);
    st.dirty = true;
  };
  const box3 = new THREE.Box3(), mid3 = new THREE.Vector3();
  // labels sit in a left and a right column so they never cover each other
  function placeTags() {
    if (!tags.length) return; const W = el.clientWidth, H = el.clientHeight;
    for (const t of tags) { if (t.o.isGroup && t.o.children[0] && t.o.children[0].isInstancedMesh) mid3.setFromMatrixPosition(t.o.matrixWorld); else box3.setFromObject(t.o).getCenter(mid3); mid3.project(cam); t.x = (mid3.x + 1) / 2 * W; t.y = (1 - mid3.y) / 2 * H; }
    const byX = [...tags].sort((a, b) => a.x - b.x), half = Math.ceil(byX.length / 2);
    [byX.slice(0, half), byX.slice(half)].forEach((col, right) => { col.sort((a, b) => a.y - b.y); let top = 10;
      col.forEach((t, i) => { const bw = t.el.offsetWidth, bh = t.el.offsetHeight, room = (col.length - i) * (bh + 8), y = Math.max(top, Math.min(t.y - bh / 2 - 26, H - room - 8)), x = right ? W - bw - 10 : 10; top = y + bh + 8;
        t.el.style.transform = `translate(${x}px,${y}px)`; t.line.setAttribute("x1", right ? x : x + bw); t.line.setAttribute("y1", y + bh / 2); t.line.setAttribute("x2", t.x); t.line.setAttribute("y2", t.y); t.dot.setAttribute("cx", t.x); t.dot.setAttribute("cy", t.y); }); });
  }
  const api = {
    explain: showStep,
    st, h, home: () => { home(); st.dirty = true; }, renderer, cam, ctl, scene,
    set(k, v) { if (k === "pull") step(st.pull, v); if (k === "cut") { const b = shut.b; renderer.clippingPlanes = v > 0 ? [new THREE.Plane(new THREE.Vector3(0, 0, -1), b.max.z - v * (b.max.z - b.min.z))] : []; } st[k] = v; st.dirty = true; }, lightLabel(l) { light(l == null ? null : [...items, ...chains.map(c => c.holder)].find(o => o.label === l) || null); },
    draw(t = st.t, pull = st.pull) { if (opt.still && pull !== st.pull) { step(st.pull, pull); st.pull = pull; } pose(t, pull); renderer.render(scene, cam); placeTags(); if (tag) tag.update(); },
    labels: () => { const seen = new Map(); for (const o of [...items, ...chains.map(c => c.holder)]) if (o.label && !seen.has(o.label)) seen.set(o.label, { label: o.label, sku: o.part.k, url: o.part.u }); return [...seen.values()]; },
    cap: () => { const c = h.caps; if (!c) return ""; const T = c.T, t = ((st.t % T) + T) % T; let r = ""; for (const [a, b] of c.list) if (t >= a) r = b; return r; },
    turns: r => { const g = h.groups[r.g]; return g && g.w != null ? g.w * st.t * (r.k || 1) : 0; },
    destroy() { clearStep(); if (tag) tag.remove(); arrowMat.dispose(); layerEl.remove(); cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener("pointerdown", off); ctl.dispose(); geos.flat().forEach(([g]) => g.dispose()); mats.forEach(m => m.dispose()); env.dispose(); pm.dispose(); renderer.dispose(); renderer.forceContextLoss(); cv.remove(); }
  };
  let raf = 0, last = 0; const ro = new ResizeObserver(size2); ro.observe(el); size2();
  const tick = now => { raf = requestAnimationFrame(tick); const dt = Math.min(.1, (now - last) / 1000 || 0); last = now; if (document.hidden) return; ctl.update(); const move = st.play && st.speed; if (move) st.t += dt * st.speed; if (move || st.dirty) { st.dirty = false; api.draw(); if (move && opt.ontick) opt.ontick(); } };
  if (!opt.still) raf = requestAnimationFrame(tick); else api.draw();
  return api;
}
