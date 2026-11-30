// src/App.jsx — Monika Upadhyaya · Robotics portfolio
import { useEffect, useRef, useState } from "react";

/* ✏️ Paste your real links here. Buttons only appear when a link is filled in. */
const LINKS = {
  email: "mupadhyaya2025@fau.edu",
  linkedin: "https://www.linkedin.com/in/monika-upadhyaya-056182263/",
  github: "https://github.com/monikaupd44",
};

const styles = `
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0 !important; display: block !important; background: #FDF2F6; min-width: 0 !important; }
#root { max-width: none !important; padding: 0 !important; margin: 0 !important; text-align: left !important; width: 100%; }

:root {
  --bg: #FDF2F6; --panel: rgba(255, 255, 255, 0.78); --line: rgba(190, 24, 93, 0.14);
  --text: #2A1F33; --muted: #6E5A73; --cyan: #DB2777; --teal: #9333EA; --amber: #D97706; --pink: #E11D48;
  --mono: ui-monospace, "JetBrains Mono", "SFMono-Regular", Menlo, Consolas, monospace;
}

@keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(147,51,234,.6); } 50% { box-shadow: 0 0 0 7px rgba(147,51,234,0); } }
@keyframes blink { 50% { opacity: 0; } }
@keyframes flow { to { background-position: 40px 0; } }

.wrap { max-width: 1160px; margin: 0 auto; padding: 0 22px; position: relative; }
.mono { font-family: var(--mono); }
.muted { color: var(--muted); }
.fade { animation: fadeUp 600ms ease both; }

.nav { position: sticky; top: 0; z-index: 20; backdrop-filter: blur(14px); background: rgba(253,242,246,.82); border-bottom: 1px solid var(--line); }
.nav a { color: var(--muted); text-decoration: none; font-size: 14px; font-weight: 600; transition: color .15s; }
.nav a:hover { color: var(--text); }

.panel { background: var(--panel); border: 1px solid var(--line); border-radius: 18px; backdrop-filter: blur(10px); }
.hoverable { transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease; }
.hoverable:hover { transform: translateY(-4px); border-color: rgba(219,39,119,.45); box-shadow: 0 18px 50px rgba(219,39,119,.08); }

.btn { display: inline-flex; align-items: center; gap: 8px; padding: 11px 16px; border-radius: 12px; font-weight: 700; font-size: 14px;
  text-decoration: none; border: 1px solid var(--line); color: var(--text); background: rgba(255,255,255,.75); transition: all .15s; cursor: pointer; }
.btn:hover { border-color: var(--cyan); transform: translateY(-2px); }
.btnPrimary { background: linear-gradient(135deg, var(--cyan), var(--teal)); color: #FFFFFF; border: none; }

.chip { font-family: var(--mono); font-size: 12px; padding: 5px 10px; border-radius: 999px; border: 1px solid var(--line);
  color: #4B3F55; background: rgba(255,255,255,.75); white-space: nowrap; }
.label { font-family: var(--mono); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--cyan); }
.grad { background: linear-gradient(120deg, var(--cyan), var(--teal) 50%, var(--pink)); -webkit-background-clip: text; background-clip: text; color: transparent; }

.heroGrid { display: grid; grid-template-columns: 1.05fr 1fr; gap: 34px; align-items: center; }
.grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; }
.grid3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
.grid4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }

.pipe { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.node { font-family: var(--mono); font-size: 13px; padding: 10px 12px; border-radius: 12px; border: 1px solid rgba(219,39,119,.35); background: rgba(219,39,119,.07); }
.node small { display: block; color: var(--muted); font-size: 11px; margin-top: 2px; }
.arrow { width: 34px; height: 2px; border-radius: 2px;
  background: repeating-linear-gradient(90deg, var(--teal) 0 8px, transparent 8px 14px); background-size: 40px 2px; animation: flow 1.2s linear infinite; }

.dot { width: 9px; height: 9px; border-radius: 50%; background: var(--teal); animation: pulse 2s infinite; display: inline-block; }
.cursor { display: inline-block; width: 8px; height: 15px; background: var(--teal); vertical-align: -2px; animation: blink 1s steps(1) infinite; }

.tl { border-left: 2px solid var(--line); padding-left: 22px; position: relative; }
.tl::before { content: ""; position: absolute; left: -7px; top: 6px; width: 12px; height: 12px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 14px var(--cyan); }

.navLinks { display: flex; gap: 22px; }
@media (max-width: 860px) {
  .heroGrid { grid-template-columns: 1fr; }
  .navLinks { display: none; }
  h1.hero { font-size: 38px !important; }
}
`;

/* ---------- Interactive hero: drones with a directed interaction graph ---------- */
function TopologyCanvas({ onSwitch }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    let w = 0, h = 0, raf = 0, last = -1e9, alpha = 0, count = 0;
    const mouse = { x: -1, y: -1 };

    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const onMove = (e) => { const r = c.getBoundingClientRect(); mouse.x = (e.clientX - r.left) / w; mouse.y = (e.clientY - r.top) / h; };
    const onLeave = () => { mouse.x = -1; mouse.y = -1; };
    c.addEventListener("mousemove", onMove);
    c.addEventListener("mouseleave", onLeave);

    const N = 7;
    const nodes = Array.from({ length: N }, () => ({
      x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.7,
      vx: (Math.random() - 0.5) * 0.0016, vy: (Math.random() - 0.5) * 0.0016, spin: Math.random() * 6,
    }));
    let edges = [];

    const pickTopology = () => {
      const order = [...Array(N).keys()].sort(() => Math.random() - 0.5);
      const set = new Set();
      for (let k = 1; k < N; k++) set.add(`${order[k - 1]}-${order[k]}`); // keep it connected
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++)
        if (i !== j && Math.random() < 0.12) set.add(`${i}-${j}`); // asymmetric extras
      edges = [...set].map((s) => s.split("-").map(Number));
      count += 1;
      onSwitch?.(count, edges.length);
    };

    const drawDrone = (x, y, spin, hot) => {
      const r = 13;
      ctx.strokeStyle = hot ? "#D97706" : "rgba(42,31,51,.8)";
      ctx.lineWidth = 1.5;
      for (let k = 0; k < 4; k++) {
        const a = Math.PI / 4 + (k * Math.PI) / 2;
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, py); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(px, py, 6, 2.2, spin + k, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = hot ? "#D97706" : "#DB2777";
      ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
    };

    const frame = (t) => {
      if (t - last > 2800) { pickTopology(); last = t; alpha = 0; }
      alpha = Math.min(1, alpha + 0.025);
      ctx.clearRect(0, 0, w, h);

      // grid
      ctx.strokeStyle = "rgba(190,24,93,.07)"; ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for (let gy = 0; gy < h; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      for (const n of nodes) {
        if (mouse.x >= 0) {
          const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 0.18 && d > 0.001) { n.vx += (dx / d) * 0.0006; n.vy += (dy / d) * 0.0006; }
        }
        n.vx *= 0.985; n.vy *= 0.985;
        n.vx += (Math.random() - 0.5) * 0.00012; n.vy += (Math.random() - 0.5) * 0.00012;
        n.x += n.vx; n.y += n.vy; n.spin += 0.35;
        if (n.x < 0.08 || n.x > 0.92) n.vx *= -1;
        if (n.y < 0.1 || n.y > 0.9) n.vy *= -1;
        n.x = Math.min(0.92, Math.max(0.08, n.x)); n.y = Math.min(0.9, Math.max(0.1, n.y));
      }

      // directed edges with arrowheads
      for (const [a, b] of edges) {
        const A = nodes[a], B = nodes[b];
        const ax = A.x * w, ay = A.y * h, bx = B.x * w, by = B.y * h;
        const ang = Math.atan2(by - ay, bx - ax);
        const ex = bx - Math.cos(ang) * 20, ey = by - Math.sin(ang) * 20;
        const g = ctx.createLinearGradient(ax, ay, bx, by);
        g.addColorStop(0, `rgba(147,51,234,${0.15 * alpha})`);
        g.addColorStop(1, `rgba(219,39,119,${0.85 * alpha})`);
        ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.fillStyle = `rgba(219,39,119,${0.9 * alpha})`;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - Math.cos(ang - 0.4) * 8, ey - Math.sin(ang - 0.4) * 8);
        ctx.lineTo(ex - Math.cos(ang + 0.4) * 8, ey - Math.sin(ang + 0.4) * 8);
        ctx.closePath(); ctx.fill();
      }

      nodes.forEach((n, i) => {
        const hot = mouse.x >= 0 && Math.hypot(n.x - mouse.x, n.y - mouse.y) < 0.18;
        drawDrone(n.x * w, n.y * h, n.spin, hot);
        ctx.fillStyle = "rgba(110,90,115,.95)";
        ctx.font = "11px ui-monospace, Menlo, monospace";
        ctx.fillText(`r${i + 1}`, n.x * w + 16, n.y * h - 12);
      });

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      c.removeEventListener("mousemove", onMove);
      c.removeEventListener("mouseleave", onLeave);
    };
  }, [onSwitch]);

  return <canvas ref={ref} style={{ width: "100%", height: "100%", display: "block", cursor: "crosshair" }} />;
}

function HeroViz() {
  const [info, setInfo] = useState({ k: 0, e: 0 });
  const onSwitchRef = useRef((k, e) => setInfo({ k, e }));
  return (
    <div className="panel fade" style={{ overflow: "hidden", animationDelay: "120ms" }}>
      <div className="mono" style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", borderBottom: "1px solid var(--line)", fontSize: 12 }}>
        <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ width: 10, height: 10, borderRadius: 9, background: "#F87171" }} />
          <span style={{ width: 10, height: 10, borderRadius: 9, background: "#D97706" }} />
          <span style={{ width: 10, height: 10, borderRadius: 9, background: "#34D399" }} />
          <span className="muted" style={{ marginLeft: 8 }}>topology_selection.py</span>
        </span>
        <span style={{ color: "var(--teal)" }}>● live</span>
      </div>
      <div style={{ height: 360 }}>
        <TopologyCanvas onSwitch={onSwitchRef.current} />
      </div>
      <div className="mono muted" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, padding: "10px 14px", borderTop: "1px solid var(--line)", fontSize: 12 }}>
        <span>graph #{info.k} · {info.e} directed edges</span>
        <span>move your cursor to push the swarm →</span>
      </div>
    </div>
  );
}

/* ---------- Small building blocks ---------- */
const Chip = ({ children }) => <span className="chip">{children}</span>;

const Section = ({ id, kicker, title, sub, children }) => (
  <section id={id} style={{ paddingTop: 84, scrollMarginTop: 40 }}>
    <div className="label">{kicker}</div>
    <h2 style={{ fontSize: 32, margin: "8px 0 0", letterSpacing: "-0.02em" }}>{title}</h2>
    {sub && <p className="muted" style={{ marginTop: 8, maxWidth: 720, lineHeight: 1.7 }}>{sub}</p>}
    <div style={{ marginTop: 24 }}>{children}</div>
  </section>
);

function ResearchCard({ icon, title, tagline, badge, bullets, tags }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="panel hoverable" style={{ padding: 20, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "start" }}>
        <div style={{ fontSize: 26 }}>{icon}</div>
        {badge && <span className="chip" style={{ color: "var(--amber)", borderColor: "rgba(217,119,6,.4)" }}>{badge}</span>}
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, marginTop: 12, letterSpacing: "-0.01em" }}>{title}</div>
      <p className="muted" style={{ margin: "8px 0 0", lineHeight: 1.65, fontSize: 14.5 }}>{tagline}</p>
      {open && (
        <ul style={{ margin: "14px 0 0", paddingLeft: 18, lineHeight: 1.7, fontSize: 14, color: "#4B3F55" }}>
          {bullets.map((b, i) => <li key={i} style={{ marginBottom: 6 }}>{b}</li>)}
        </ul>
      )}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 14 }}>
        {tags.map((t) => <Chip key={t}>{t}</Chip>)}
      </div>
      <button onClick={() => setOpen(!open)} className="mono"
        style={{ marginTop: "auto", paddingTop: 16, background: "none", border: "none", color: "var(--cyan)", cursor: "pointer", textAlign: "left", fontSize: 13 }}>
        {open ? "− hide details" : "+ under the hood"}
      </button>
    </div>
  );
}

/* ---------- Content (from resume) ---------- */
const STATS = [
  { big: "ICRA 2027", small: "First-author paper, under review" },
  { big: "ICRA Reviewer", small: "IEEE Int'l Conf. on Robotics & Automation" },
  { big: "3MT 2026", small: "Second Runner-Up (Heat), FAU" },
  { big: "Real flights", small: "ModalAI Starling 2 drones + OptiTrack" },
];

const RESEARCH = [
  {
    icon: "🕸️", badge: "ICRA 2027 · under review",
    title: "Online Perception-Driven Topology Selection",
    tagline: "In a robot team, who listens to whom changes how well it performs. My framework solves an optimization problem online to pick the interaction graph, based on what the robots perceive.",
    bullets: [
      "Built for asymmetrically interacting multi-robot systems, where influence is not mutual.",
      "Formulated topology selection as a Mixed-Integer Semidefinite Program (MISDP).",
      "Solved with CVXPY + MOSEK; evaluated candidate topologies on feasibility and computational performance.",
    ],
    tags: ["MISDP", "CVXPY", "MOSEK", "Graph theory", "Python"],
  },
  {
    icon: "🚁",
    title: "Autonomous Drone Control on Starling 2",
    tagline: "PD position and yaw controllers designed, tuned and flown on real hardware, not just in simulation.",
    bullets: [
      "Implemented on ModalAI Starling 2 (VOXL 2) with PX4 and ROS 2.",
      "Evaluated against external position feedback from an OptiTrack motion-capture system.",
      "ROS 2 command link from ground-station controllers to PX4 offboard: body-frame FRD velocity commands, NED navigation conventions.",
    ],
    tags: ["PX4", "ROS 2", "VOXL 2", "PD control", "Offboard"],
  },
  {
    icon: "🎯",
    title: "Mocap Localization + AprilTag Perception",
    tagline: "Gave the drones ground truth from the room and eyes on the target, then checked one against the other.",
    bullets: [
      "Streamed OptiTrack Motive poses to a ROS 2 Jazzy ground station via VRPN, interfacing with the drone's ROS 2 Foxy stack.",
      "Handled coordinate-frame alignment for external position feedback.",
      "Onboard AprilTag target detection with the drone camera; compared relative position estimates against OptiTrack ground truth.",
    ],
    tags: ["OptiTrack", "VRPN", "AprilTag", "Frame transforms"],
  },
  {
    icon: "📈",
    title: "Flight Data Pipeline",
    tagline: "Every flight becomes data: bag files in, clean plots out.",
    bullets: [
      "Python workflows that extract ROS 2 bag recordings into CSV datasets.",
      "Trajectory visualizations and performance plots for analyzing controller behavior and experimental results.",
    ],
    tags: ["rosbag2", "Python", "Pandas", "Matplotlib"],
  },
  {
    icon: "🎓",
    title: "Autonomous Drone Summer Camp",
    tagline: "Part of the team running a summer camp on autonomous drones with the ModalAI Starling platform.",
    bullets: [
      "Taught the controller section: how a drone uses feedback to hold position and turn toward a target.",
      "Ran live drone demos so students could see the control ideas in action.",
    ],
    tags: ["Teaching", "Control", "Live demos", "Starling"],
  },
];

const PROJECTS = [
  {
    icon: "✈️", badge: "In progress",
    title: "Data-Driven Airfoil Modeling with ML",
    tagline: "Python workflows for experimental airfoil aerodynamic datasets, and ML models that predict aerodynamic characteristics.",
    bullets: ["Processing experimental aerodynamic data and investigating learning-based predictive models."],
    tags: ["Machine learning", "Python", "Aerodynamics"],
  },
  {
    icon: "😴", badge: "Published · 2023",
    title: "Drowsy Driver Detection + Crash Alert",
    tagline: "Real-time drowsiness detection from facial landmarks and eye state, plus an Arduino crash-alert system.",
    bullets: [
      "Python + OpenCV facial landmark / eye-state monitoring.",
      "Arduino-based crash alert mechanism.",
      "Published in the IRO Journal of Soft Computing Paradigm (third author).",
    ],
    tags: ["OpenCV", "Computer vision", "Arduino", "Python"],
  },
];

const SKILLS = [
  { k: "Optimization", v: ["Mixed-Integer Semidefinite Programming", "CVXPY", "MOSEK"] },
  { k: "Robotics & autonomy", v: ["ROS 2 (Foxy, Jazzy)", "PX4", "VOXL 2", "Starling 2", "OptiTrack Motive", "VRPN", "AprilTag", "QGroundControl"] },
  { k: "Control", v: ["PD/PID", "Position & yaw control", "Nonlinear control", "Offboard control", "Frame transforms"] },
  { k: "AI / ML / vision", v: ["Deep learning", "Reinforcement learning", "Gaussian Processes", "OpenCV", "Visual perception"] },
  { k: "Simulation", v: ["PyBullet", "Gazebo"] },
  { k: "Programming", v: ["Python", "C++", "MATLAB", "SQL", "Git", "Linux", "LaTeX"] },
  { k: "Testing & hardware", v: ["Postman", "Jira", "Zephyr Scale", "API & regression testing", "Arduino", "Raspberry Pi"] },
];

/* ---------- Page ---------- */
export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)", fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial" }}>
      <style>{styles}</style>

      {/* glow background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -200, left: -150, width: 520, height: 520, borderRadius: 9999, background: "rgba(219,39,119,.16)", filter: "blur(90px)" }} />
        <div style={{ position: "absolute", top: 300, right: -200, width: 520, height: 520, borderRadius: 9999, background: "rgba(147,51,234,.12)", filter: "blur(90px)" }} />
        <div style={{ position: "absolute", bottom: -200, left: "30%", width: 480, height: 480, borderRadius: 9999, background: "rgba(225,29,72,.10)", filter: "blur(90px)" }} />
      </div>

      {/* Nav */}
      <nav className="nav">
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 60 }}>
          <a href="#top" className="mono" style={{ color: "var(--text)", fontWeight: 800, fontSize: 15 }}>
            <span style={{ color: "var(--cyan)" }}>~/</span>monika
          </a>
          <div className="navLinks">
            <a href="#focus">Focus</a>
            <a href="#research">Research</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
          </div>
          <a className="btn" href={`mailto:${LINKS.email}`} style={{ padding: "8px 14px" }}>Contact</a>
        </div>
      </nav>

      <main className="wrap" id="top">
        {/* Hero */}
        <div className="heroGrid" style={{ paddingTop: 64 }}>
          <div className="fade">
            <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--teal)", borderColor: "rgba(147,51,234,.4)" }}>
              <span className="dot" /> Open to Summer 2027 research internships
            </span>
            <h1 className="hero" style={{ fontSize: 54, lineHeight: 1.04, letterSpacing: "-0.035em", margin: "20px 0 0" }}>
              Building autonomy for robots that work together
            </h1>
            <p className="muted" style={{ fontSize: 17, lineHeight: 1.75, marginTop: 18, maxWidth: 560 }}>
              I'm <b style={{ color: "var(--text)" }}>Monika Upadhyaya</b>, a PhD student in Mechanical Engineering (Robotics & AI) at
              Florida Atlantic University's SCUBA Lab. I use <b style={{ color: "var(--text)" }}>mathematical optimization</b> to coordinate robot teams,
              and I take it all the way to real drone flights.
            </p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 16 }}>
              {["Optimization", "Multi-robot systems", "Drone control", "Perception"].map((t) => <Chip key={t}>{t}</Chip>)}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}>
              <a className="btn btnPrimary" href="#research">Explore my research →</a>
              <a className="btn" href={`mailto:${LINKS.email}`}>✉ Email</a>
              {LINKS.github && <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>}
              {LINKS.linkedin && <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            </div>
            <div className="mono muted" style={{ marginTop: 22, fontSize: 13 }}>📍 Boca Raton, FL</div>
          </div>
          <HeroViz />
        </div>

        {/* Stats */}
        <div className="grid4" style={{ marginTop: 44 }}>
          {STATS.map((s, i) => (
            <div key={s.big} className="panel hoverable fade" style={{ padding: 18, animationDelay: `${200 + i * 80}ms` }}>
              <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }} className={i === 0 ? "grad" : ""}>{s.big}</div>
              <div className="muted" style={{ fontSize: 13.5, marginTop: 6, lineHeight: 1.5 }}>{s.small}</div>
            </div>
          ))}
        </div>

        {/* Focus: coordination + optimization */}
        <Section id="focus" kicker="01 · Focus" title="Multi-robot coordination, solved with optimization">
          <div className="panel" style={{ padding: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            <div>
              <p style={{ margin: 0, lineHeight: 1.8, fontSize: 16, color: "#4B3F55" }}>
                In a robot team, <b style={{ color: "var(--text)" }}>who listens to whom</b> shapes how well the team works together.
                These interactions are often one-way: robot A may follow robot B without B following A.
              </p>
              <p style={{ margin: "14px 0 0", lineHeight: 1.8, fontSize: 16, color: "#4B3F55" }}>
                Instead of fixing that network by hand, I treat choosing it as an <b style={{ color: "var(--text)" }}>optimization problem</b>.
                I formulate it as a mixed-integer semidefinite program, solve it with CVXPY and MOSEK, and re-select the
                network online as what the robots perceive changes.
              </p>
            </div>
            <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
              {[
                { c: "var(--cyan)", k: "Coordination", v: "Directed, asymmetric interactions between robots" },
                { c: "var(--pink)", k: "Optimization", v: "MISDP formulation · CVXPY + MOSEK" },
                { c: "var(--teal)", k: "Online", v: "Network re-selected as perception changes, checked for feasibility and solve time" },
              ].map((x) => (
                <div key={x.k} style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                  <span className="mono" style={{ color: x.c, fontSize: 13, minWidth: 104 }}>{x.k}</span>
                  <span className="muted" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{x.v}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Research */}
        <Section id="research" kicker="02 · Research" title="What I'm working on"
          sub="Click “under the hood” on any card for the technical details.">
          <div className="grid3">
            {RESEARCH.map((r) => <ResearchCard key={r.title} {...r} />)}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" kicker="03 · Projects" title="Selected projects">
          <div className="grid2">
            {PROJECTS.map((p) => <ResearchCard key={p.title} {...p} />)}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" kicker="04 · Experience" title="Where I've worked">
          <div style={{ display: "grid", gap: 26, marginLeft: 6 }}>
            <div className="tl">
              <div className="mono muted" style={{ fontSize: 12.5 }}>Aug 2025 – Present · Boca Raton, FL</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>Graduate Research Assistant · SCUBA Lab, Florida Atlantic University</div>
              <p className="muted" style={{ lineHeight: 1.7, marginTop: 6, maxWidth: 820 }}>
                Multi-robot topology optimization, drone control on Starling 2, mocap localization and AprilTag perception. Details are in the research section above.
              </p>
            </div>
            <div className="tl">
              <div className="mono muted" style={{ fontSize: 12.5 }}>Dec 2023 – Jun 2025 · Nepal</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>Software QA Engineer · CedarGate Technologies</div>
              <ul className="muted" style={{ lineHeight: 1.7, marginTop: 6, paddingLeft: 18, maxWidth: 820 }}>
                <li>Validated HIPAA-compliant healthcare software with functional, regression, API and end-to-end testing.</li>
                <li>Wrote Python automation for validation scenarios, regression checks and backend data validation across environments.</li>
                <li>API testing and defect tracking with Postman, Jira and Zephyr Scale in Agile teams.</li>
              </ul>
              <div className="mono" style={{ fontSize: 13, color: "var(--teal)", marginTop: 6 }}>
                → why it matters: I test robots the way production software gets tested.
              </div>
            </div>
          </div>
        </Section>

        {/* Publications + Education */}
        <Section id="papers" kicker="05 · Papers & education" title="Publications and education">
          <div className="grid2">
            <div className="panel" style={{ padding: 20 }}>
              <div className="label" style={{ color: "var(--muted)" }}>Publications</div>
              <div style={{ marginTop: 14, lineHeight: 1.65 }}>
                <div style={{ fontWeight: 700 }}>Online Perception-Driven Topology Selection for Asymmetrically Interacting Multi-Robot Systems</div>
                <div className="muted" style={{ fontSize: 14 }}><b style={{ color: "var(--text)" }}>M. Upadhyaya</b> et al. · IEEE ICRA 2027 · first author, under review</div>
              </div>
              <div style={{ marginTop: 16, lineHeight: 1.65 }}>
                <div style={{ fontWeight: 700 }}>Drowsy Driver Detection with Crash Alert Mechanism using Arduino and Image Processing</div>
                <div className="muted" style={{ fontSize: 14 }}>IRO Journal of Soft Computing Paradigm · 2023 · third author</div>
              </div>
            </div>
            <div className="panel" style={{ padding: 20 }}>
              <div className="label" style={{ color: "var(--muted)" }}>Education</div>
              <div style={{ marginTop: 14, lineHeight: 1.65 }}>
                <div style={{ fontWeight: 700 }}>Florida Atlantic University</div>
                <div className="muted" style={{ fontSize: 14 }}>Ph.D. Mechanical Engineering (Robotics & AI) · Aug 2025 – Present · M.S. en route, May 2027</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                  {["Nonlinear Control", "Deep Learning", "Modern Control", "Computational Foundations of AI"].map((c) => <Chip key={c}>{c}</Chip>)}
                </div>
              </div>
              <div style={{ marginTop: 16, lineHeight: 1.65 }}>
                <div style={{ fontWeight: 700 }}>IOE Paschimanchal Campus, Tribhuvan University</div>
                <div className="muted" style={{ fontSize: 14 }}>B.E. Electronics, Communication & Information Engineering · 2018 – 2023</div>
              </div>
            </div>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" kicker="06 · Toolbox" title="Skills">
          <div className="grid3">
            {SKILLS.map((g) => (
              <div key={g.k} className="panel hoverable" style={{ padding: 18 }}>
                <div style={{ fontWeight: 800 }}>{g.k}</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
                  {g.v.map((s) => <Chip key={s}>{s}</Chip>)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <section style={{ padding: "96px 0 60px" }}>
          <div className="panel" style={{ padding: "44px 28px", textAlign: "center", background: "linear-gradient(135deg, rgba(219,39,119,.10), rgba(147,51,234,.06), rgba(225,29,72,.06))" }}>
            <div className="label">Let's talk</div>
            <h2 style={{ fontSize: 34, margin: "10px 0 0", letterSpacing: "-0.02em" }}>
              Let's build robots that work <span className="grad">outside the demo.</span>
            </h2>
            <p className="muted" style={{ marginTop: 10 }}>Looking for Summer 2027 research internships in robotics, autonomy and AI/ML.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 22 }}>
              <a className="btn btnPrimary" href={`mailto:${LINKS.email}`}>✉ {LINKS.email}</a>
              {LINKS.github && <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>}
              {LINKS.linkedin && <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            </div>
          </div>
          <div className="mono muted" style={{ textAlign: "center", fontSize: 12, marginTop: 28 }}>
            © {new Date().getFullYear()} Monika Upadhyaya · built with React
          </div>
        </section>
      </main>
    </div>
  );
}