// The tag for the part you clicked: a dot on the part, a line, and a label with its name. Used by mech3d.js, lab3d.js and the planetary explorer.
import * as THREE from "three";
const NS = "http://www.w3.org/2000/svg";
export function nameTag(el, cam) {
  const d = document.createElement("div"), svg = document.createElementNS(NS, "svg"), line = document.createElementNS(NS, "line"), dot = document.createElementNS(NS, "circle"), v = new THREE.Vector3(), at = new THREE.Vector3(), box = new THREE.Box3(); let o = null;
  d.className = "nametag"; svg.setAttribute("class", "nameline"); dot.setAttribute("r", 6); svg.append(line, dot); d.hidden = true; svg.style.display = "none"; el.append(svg, d);
  const add = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; d.append(e); return e; };
  const api = {
    // text, the part, where it was clicked (leave out for the middle of the part), and more about it: { sku, info, url }
    show(text, part, hit, more = {}) {
      o = text && part ? part : null; d.hidden = !o; svg.style.display = o ? "" : "none"; if (!o) return;
      d.textContent = ""; add("b", text); if (more.sku) add("span", more.sku, "namesku"); if (more.info) add("p", more.info);
      if (more.url) { const a = add("a", "See it at the store"); a.href = more.url; a.target = "_blank"; a.rel = "noopener"; }
      part.updateWorldMatrix(true, true); if (hit) at.copy(hit); else if (box.setFromObject(part).isEmpty()) at.setFromMatrixPosition(part.matrixWorld); else box.getCenter(at); part.worldToLocal(at); api.update();
    },
    hide() { api.show(); },
    update() {
      if (!o) return; const W = el.clientWidth, H = el.clientHeight; v.copy(at); o.localToWorld(v).project(cam);
      const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, w = d.offsetWidth, h = d.offsetHeight, out = v.z > 1 || x < 0 || y < 0 || x > W || y > H;
      // the label sits up and to one side of the part, wherever there is room
      const right = x + 60 + w < W - 8 ? true : x - 60 - w > 8 ? false : x < W / 2;
      const left = Math.max(8, Math.min(W - w - 8, right ? x + 60 : x - 60 - w));
      let top = y - 56 - h; if (top < 8) top = y + 56; top = Math.max(8, Math.min(H - h - 8, top));
      d.style.transform = `translate(${Math.round(left)}px,${Math.round(top)}px)`; svg.style.opacity = out ? 0 : 1;
      const px = Math.max(left, Math.min(left + w, x)), py = Math.max(top, Math.min(top + h, y));
      line.setAttribute("x1", x); line.setAttribute("y1", y); line.setAttribute("x2", px); line.setAttribute("y2", py); dot.setAttribute("cx", x); dot.setAttribute("cy", y);
    },
    remove() { d.remove(); svg.remove(); } };
  return api;
}
// what is under the mouse: look through see-through plates when there is a solid part behind them
export const firstSolid = hits => { const real = hits.filter(h => h.object.visible && !(h.object.material && h.object.material.isMeshBasicMaterial)), m = h => h.object.keep || h.object.material; return real.find(h => m(h).opacity > .6) || real[0] || null; };
