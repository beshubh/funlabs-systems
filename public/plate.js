// Plate I: five machines running a small, honest-looking Raft.
// Click a machine to fail it; click again to revive it.
(() => {
  const svg = document.getElementById("plate");
  if (!svg) return;

  const NS = "http://www.w3.org/2000/svg";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = { x: 300, y: 320 };
  const R = 230;
  const NODE_R = 15;
  const LOG_CAP = 8;
  const NUMERALS = ["i", "ii", "iii", "iv", "v"];

  const make = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  };
  const $ = (id) => document.getElementById(id);

  const pos = NUMERALS.map((_, i) => {
    const a = ((-90 + 72 * i) * Math.PI) / 180;
    return { x: C.x + R * Math.cos(a), y: C.y + R * Math.sin(a) };
  });

  // Clock ticks around the circle: Lamport would approve.
  const ticks = $("ticks");
  for (let d = 0; d < 360; d += 6) {
    const a = (d * Math.PI) / 180;
    const long = d % 30 === 0;
    const r1 = R + 4;
    const r2 = R + (long ? 12 : 7);
    make("line", {
      x1: C.x + r1 * Math.cos(a), y1: C.y + r1 * Math.sin(a),
      x2: C.x + r2 * Math.cos(a), y2: C.y + r2 * Math.sin(a),
    }, ticks);
  }

  // Every pair of machines can talk: a pentagon and its star, drawn faint.
  const faint = $("edges-faint");
  for (let i = 0; i < 5; i++)
    for (let j = i + 1; j < 5; j++)
      make("line", { x1: pos[i].x, y1: pos[i].y, x2: pos[j].x, y2: pos[j].y }, faint);

  // The log.
  const CELL_W = 22, CELL_H = 26, LOG_X = 212, LOG_Y = 410;
  const cells = [];
  const cellGroup = $("log-cells");
  for (let i = 0; i < LOG_CAP; i++)
    cells.push(make("rect", { class: "log-cell", x: LOG_X + i * CELL_W, y: LOG_Y, width: CELL_W, height: CELL_H }, cellGroup));
  const commitMark = $("commit-mark");
  const commitLabel = $("commit-label");
  const logNote = $("log-note");

  const nodeEls = [...svg.querySelectorAll(".node")];
  const roleEls = [...svg.querySelectorAll(".role")];
  const edges = $("edges");
  const pulseLayer = $("pulses");
  const roTerm = $("ro-term");
  const roStatus = $("ro-status");

  const nodes = nodeEls.map((el, i) => ({ el, i, up: true, role: i === 0 ? "leader" : "follower" }));
  let term = 1;
  let leader = 0;
  let appended = 0;
  let committed = 0;
  let electionTimer = null;
  let electionToken = 0;
  let running = true;

  const upNodes = () => nodes.filter((n) => n.up);
  const hasQuorum = () => upNodes().length >= 3;

  function render() {
    nodes.forEach((n, i) => {
      const role = n.up ? n.role : "down";
      n.el.dataset.role = role;
      roleEls[i].dataset.role = role;
      roleEls[i].textContent = role;
      n.el.setAttribute("aria-label", `Machine ${NUMERALS[i]}, ${role}. Press to ${n.up ? "fail" : "revive"} it.`);
    });

    edges.replaceChildren();
    if (leader !== null) {
      const L = pos[leader];
      for (const n of nodes) {
        if (n.i === leader || !n.up) continue;
        make("line", { x1: L.x, y1: L.y, x2: pos[n.i].x, y2: pos[n.i].y }, edges);
      }
    }

    const up = upNodes().length;
    let status;
    if (leader !== null) status = hasQuorum() ? "quorum held" : "writes stall";
    else status = hasQuorum() ? "electing…" : "cannot elect";
    roTerm.textContent = `term ${term}`;
    roStatus.textContent = `${up}/5 up · ${status}`;
    roStatus.classList.toggle("alarm", !hasQuorum());
  }

  function renderLog() {
    cells.forEach((c, i) => {
      c.classList.toggle("committed", i < committed);
      c.classList.toggle("appended", i >= committed && i < appended);
    });
    commitMark.setAttribute("transform", `translate(${LOG_X + committed * CELL_W} ${LOG_Y + CELL_H + 4})`);
    commitLabel.textContent = `commit ${committed}`;
  }

  // Messages travel as small dots along the chords.
  const pulses = [];
  function send(from, to, kind, ms) {
    if (reduceMotion) return;
    const a = pos[from], b = pos[to];
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const p = {
      el: make("circle", { r: 3.2, class: `pulse ${kind}` }, pulseLayer),
      x0: a.x + ux * NODE_R, y0: a.y + uy * NODE_R,
      x1: b.x - ux * NODE_R, y1: b.y - uy * NODE_R,
      t0: performance.now(), ms,
    };
    pulses.push(p);
    if (pulses.length === 1) requestAnimationFrame(step);
  }
  function step(now) {
    for (let k = pulses.length - 1; k >= 0; k--) {
      const p = pulses[k];
      const t = Math.min(1, (now - p.t0) / p.ms);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      p.el.setAttribute("cx", p.x0 + (p.x1 - p.x0) * e);
      p.el.setAttribute("cy", p.y0 + (p.y1 - p.y0) * e);
      if (t >= 1) { p.el.remove(); pulses.splice(k, 1); }
    }
    if (pulses.length) requestAnimationFrame(step);
  }

  const TRAVEL = 620;

  function heartbeat() {
    if (!running || leader === null) return;
    const L = leader;
    const followers = upNodes().filter((n) => n.i !== L);

    // A client write arrives now and then, if the last one has been committed.
    if (appended === committed && Math.random() < 0.6) {
      if (appended >= LOG_CAP) {
        appended = committed = 0;
        logNote.textContent = "snapshot · compacted";
        setTimeout(() => (logNote.textContent = ""), 2200);
      }
      appended++;
      renderLog();
    }

    followers.forEach((n) => send(L, n.i, "append", TRAVEL));
    setTimeout(() => {
      if (leader !== L || !nodes[L].up) return;
      const acks = upNodes().filter((n) => n.i !== L).length;
      if (acks + 1 >= 3 && committed < appended) {
        committed = appended;
        renderLog();
      }
    }, TRAVEL + 40);
  }

  function scheduleElection(delay) {
    clearTimeout(electionTimer);
    const token = ++electionToken;
    electionTimer = setTimeout(() => token === electionToken && runElection(), delay ?? 500 + Math.random() * 700);
  }

  function runElection() {
    if (leader !== null) return;
    const ups = upNodes();
    if (!ups.length) return;
    const cand = ups[Math.floor(Math.random() * ups.length)];
    term++;
    ups.forEach((n) => (n.role = "follower"));
    cand.role = "candidate";
    render();
    ups.forEach((n) => n.i !== cand.i && send(cand.i, n.i, "vote", TRAVEL));

    const token = electionToken;
    setTimeout(() => {
      if (token !== electionToken || !cand.up || leader !== null) return;
      if (hasQuorum()) {
        leader = cand.i;
        cand.role = "leader";
        render();
        heartbeat();
      } else {
        // Not enough votes: wait out a fresh random timeout and try again.
        scheduleElection(900 + Math.random() * 900);
      }
    }, TRAVEL + 120);
  }

  function toggle(i) {
    const n = nodes[i];
    if (n.up) {
      n.up = false;
      if (leader === i) {
        leader = null;
        appended = committed; // the uncommitted entry dies with its leader
        renderLog();
        scheduleElection();
      } else if (n.role === "candidate") {
        n.role = "follower";
        scheduleElection();
      }
    } else {
      n.up = true;
      n.role = "follower";
      if (leader === null) scheduleElection();
    }
    render();
  }

  nodeEls.forEach((el, i) => {
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.addEventListener("click", () => toggle(i));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(i); }
    });
  });

  // Keep plate text at a constant on-screen size whatever the plate's width.
  new ResizeObserver(([e]) => {
    const w = e.contentRect.width;
    if (!w) return;
    svg.style.setProperty("--u", (600 / w).toFixed(3));
    svg.classList.toggle("compact", w < 480);
  }).observe(svg);

  // Only run while the plate is on screen and the tab is visible.
  let visible = true;
  const sync = () => (running = visible && !document.hidden);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(svg);
  document.addEventListener("visibilitychange", sync);

  render();
  renderLog();
  setTimeout(() => setInterval(heartbeat, 1500), reduceMotion ? 0 : 2200);
})();
