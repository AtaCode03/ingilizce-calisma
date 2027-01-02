/* The word net and the metro-style paths. */
(function () {
  "use strict";
  const App = window.App;
  const { $, $$, esc, icon, clamp, narrow, reduced, vt, onLeave } = App;

  /* ---------- Net: one word in the middle, related words around it ---------- */
  const WIDE = { 1: [[0.9, 0]], 2: [[-0.9, 0], [0.9, 0]], 3: [[-0.9, -0.5], [0.9, -0.5], [0, 1]], 4: [[-0.9, -0.85], [0.9, -0.85], [-0.9, 0.85], [0.9, 0.85]], 5: [[-0.9, -0.85], [0.9, -0.85], [-0.9, 0.85], [0.9, 0.85], [1, 0]], 6: [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9], [-1, 0], [1, 0]] };
  const SLIM = { 1: [[0, 1]], 2: [[0, -1], [0, 1]], 3: [[-0.95, -0.95], [0.95, -0.95], [0, 1]], 4: [[-0.95, -1], [0.95, -1], [-0.95, 1], [0.95, 1]] };

  /* nodes: { en, tr, opposite, label, name }. With onPick the nodes are buttons. */
  App.Net = function (host, hub, nodes, onPick) {
    nodes = nodes.slice(0, narrow() ? 4 : 6);
    const tag = onPick ? "button" : "div";
    const label = (n) => n.label ?? (n.opposite ? "tersi" : "yakın anlamlı");
    host.innerHTML = `<svg class="wires" aria-hidden="true">${nodes.map((n) => `<line class="${n.opposite ? "is-opposite" : ""}"/>`).join("")}</svg>
      <div class="hub" style="${vt(hub.name)}"><b lang="en" class="${hub.en.length > 9 ? "is-long" : ""}">${esc(hub.en)}</b><span>${esc(hub.tr)}</span></div>
      ${nodes.map((n) => `<span class="wire-label ${n.opposite ? "is-opposite" : ""}" aria-hidden="true">${esc(label(n))}</span>`).join("")}
      ${nodes.map((n) => `<${tag} ${onPick ? 'type="button"' : ""} class="node ${onPick ? "is-tap" : ""}" style="${n.name ? vt(n.name) : ""}" aria-label="${esc([n.en, n.tr, label(n)].filter(Boolean).join(", "))}"><b lang="en">${esc(n.en)}</b><span>${esc(n.tr)}</span></${tag}>`).join("")}`;
    const lines = $$("line", host);
    const labels = $$(".wire-label", host);
    const els = [$(".hub", host), ...$$(".node", host)];
    const pts = els.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    let W = 0;
    let H = 0;
    let homes = [];
    let held = null;
    let off = [0, 0];
    let id = null;
    let alive = true;

    const measure = () => {
      const r = host.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const spots = (narrow() ? SLIM : WIDE)[nodes.length] || [];
      homes = [[W / 2, H / 2], ...spots.map(([x, y], i) => {
        const b = els[i + 1];
        return [W / 2 + x * Math.min(W / 2 - b.offsetWidth / 2 - 4, 430), H / 2 + y * Math.min(H / 2 - b.offsetHeight / 2 - 4, 250)];
      })];
    };
    const paint = () => {
      pts.forEach((p, i) => (els[i].style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%)`));
      const m = pts[0];
      const R = els[0].offsetWidth / 2;
      lines.forEach((l, i) => {
        const k = pts[i + 1];
        l.setAttribute("x1", m.x);
        l.setAttribute("y1", m.y);
        l.setAttribute("x2", k.x);
        l.setAttribute("y2", k.y);
        /* The label sits in the middle of the visible part of the line, between the two shapes. */
        const [dx, dy] = [k.x - m.x, k.y - m.y];
        const d = Math.hypot(dx, dy) || 1;
        const b = els[i + 1];
        const edge = Math.min(b.offsetWidth / 2 / (Math.abs(dx / d) || 1e-3), b.offsetHeight / 2 / (Math.abs(dy / d) || 1e-3));
        const at = (R + (d - edge)) / 2 / d;
        labels[i].style.transform = `translate(${m.x + dx * at}px,${m.y + dy * at}px) translate(-50%,-50%)`;
        labels[i].style.opacity = d - edge - R > 24 ? 1 : 0;
      });
    };
    let t0 = performance.now();
    const loop = (t) => {
      if (!alive) return;
      const dt = Math.min(0.03, Math.max(0.001, (t - t0) / 1000));
      t0 = t;
      let energy = 0;
      pts.forEach((p, i) => {
        const [hx0, hy0] = homes[i];
        if (i === held) {
          p.x = hx0 + off[0];
          p.y = hy0 + off[1];
          energy = 9;
          return;
        }
        const pull = held === null ? 0 : held === 0 ? 0.5 : i === 0 ? 0.3 : 0.1;
        const hx = hx0 + off[0] * pull;
        const hy = hy0 + off[1] * pull;
        for (let q = 0; q < 3; q++) {
          p.vx += ((hx - p.x) * 130 - p.vx * 15) * (dt / 3);
          p.vy += ((hy - p.y) * 130 - p.vy * 15) * (dt / 3);
          p.x += p.vx * (dt / 3);
          p.y += p.vy * (dt / 3);
        }
        energy += Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(hx - p.x) + Math.abs(hy - p.y);
      });
      paint();
      id = energy > 0.6 ? requestAnimationFrame(loop) : null;
    };
    const wake = () => {
      if (reduced.matches) {
        pts.forEach((p, i) => ([p.x, p.y] = [homes[i][0] + (i === held ? off[0] : 0), homes[i][1] + (i === held ? off[1] : 0)]));
        paint();
      } else if (!id) {
        t0 = performance.now();
        id = requestAnimationFrame(loop);
      }
    };
    measure();
    pts.forEach((p, i) => {
      const s = reduced.matches || i === 0 ? 1 : onPick ? 0.82 : 0.3;
      p.x = homes[0][0] + (homes[i][0] - homes[0][0]) * s;
      p.y = homes[0][1] + (homes[i][1] - homes[0][1]) * s;
    });
    paint();
    wake();
    els.forEach((el, i) => {
      let p = null;
      let moved = false;
      el.onpointerdown = (e) => {
        if (e.button) return;
        p = [e.clientX, e.clientY];
        moved = false;
        el.setPointerCapture(e.pointerId);
      };
      el.onpointermove = (e) => {
        if (!p) return;
        const d = [e.clientX - p[0], e.clientY - p[1]];
        if (Math.hypot(...d) > 7) moved = true;
        if (!moved) return;
        held = i;
        off = [clamp(d[0], -homes[i][0], W - homes[i][0]), clamp(d[1], -homes[i][1], H - homes[i][1])];
        wake();
      };
      el.onpointerup = el.onpointercancel = () => {
        p = null;
        held = null;
        off = [0, 0];
        wake();
      };
      if (i && onPick)
        el.onclick = () => {
          if (moved) moved = false;
          else onPick(nodes[i - 1]);
        };
    });
    const ro = new ResizeObserver(() => {
      measure();
      wake();
    });
    ro.observe(host);
    onLeave(() => {
      alive = false;
      cancelAnimationFrame(id);
      ro.disconnect();
    });
  };

  /* ---------- Home path: five stops, the yellow one is where you are ---------- */
  /* stops: { title, sub, done, now } */
  App.HomePath = function (host, stops, celebrate, onGo) {
    host.innerHTML = `<svg aria-hidden="true"><path/><path class="is-done"/></svg>${stops
      .map((s) => `<${s.now ? 'button type="button"' : "div"} class="stop ${s.done ? "is-done" : s.now ? "is-now" : ""}"><i>${s.done ? icon.check : s.now ? icon.right : ""}</i><span><b>${esc(s.title)}</b><br>${esc(s.sub)}</span></${s.now ? "button" : "div"}>`)
      .join("")}`;
    $("button.stop", host) && ($("button.stop", host).onclick = onGo);
    const [all, done] = $$("path", host);
    const now = stops.findIndex((s) => s.now);
    let first = true;
    const draw = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      let d;
      let at;
      if (narrow()) {
        const a = 46;
        const k = 64;
        at = [[a, 50], [a, 170], [a + k, 290], [a + k, 410], [a, 530]];
        d = `M${a} 50V200L${a + k} 264V440L${a} 504V${h}`;
      } else {
        const low = h * 0.64;
        const high = h * 0.16;
        const k = low - high;
        const mid = high + k * 0.7;
        at = [[w * 0.1, low], [w * 0.26 + k, high], [w * 0.55, high], [w * 0.66 + k * 0.7, mid], [w * 0.89, mid]];
        d = `M0 ${low}H${w * 0.2}L${w * 0.2 + k} ${high}H${w * 0.64}L${w * 0.64 + k * 0.7} ${mid}H${w}`;
      }
      all.setAttribute("d", d);
      done.setAttribute("d", d);
      $$(".stop", host).forEach((s, i) => {
        s.style.left = `${at[i][0]}px`;
        s.style.top = `${at[i][1]}px`;
      });
      const total = done.getTotalLength();
      const lengthAt = ([x, y]) => {
        let best = 0;
        let gap = 1e9;
        for (let s = 0; s <= total; s += 4) {
          const q = done.getPointAtLength(s);
          const m = Math.hypot(q.x - x, q.y - y);
          if (m < gap) [gap, best] = [m, s];
        }
        return best;
      };
      done.style.strokeDasharray = `${total} ${total}`;
      const end = now < 0 ? total : lengthAt(at[now]);
      if (first && celebrate && now > 0) {
        done.style.strokeDashoffset = total - lengthAt(at[now - 1]);
        done.getBoundingClientRect();
        setTimeout(() => (done.style.strokeDashoffset = total - end), 450);
      } else done.style.strokeDashoffset = total - end;
      first = false;
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(host);
    onLeave(() => ro.disconnect());
  };

  /* ---------- Line: every item of a book as stations on one snaking line ---------- */
  /* stops: { id, label, title, fill, now } */
  App.Line = function (host, stops, onPick) {
    host.innerHTML = `<svg aria-hidden="true"><path/></svg>${stops.map((s) => `<button type="button" class="station ${s.fill >= 1 ? "is-full" : ""} ${s.now ? "is-now" : ""}" data-id="${s.id}" aria-label="${esc(s.title)}"><span style="--f:${s.fill}">${s.fill >= 1 ? icon.check : esc(s.label)}</span></button>`).join("")}`;
    host.onclick = (e) => {
      const b = e.target.closest(".station");
      if (b) onPick(b.dataset.id);
    };
    const path = $("path", host);
    const els = $$(".station", host);
    const draw = () => {
      const w = host.clientWidth;
      const cols = clamp(Math.floor(w / 84), 4, 12);
      const gap = w / cols;
      const rowH = 88;
      const at = els.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return [(r % 2 ? cols - 1 - c : c) * gap + gap / 2, r * rowH + rowH / 2];
      });
      host.style.height = `${Math.ceil(els.length / cols) * rowH}px`;
      els.forEach((el, i) => {
        el.style.left = `${at[i][0]}px`;
        el.style.top = `${at[i][1]}px`;
      });
      path.setAttribute("d", at.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(""));
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(host);
    onLeave(() => ro.disconnect());
  };
})();
