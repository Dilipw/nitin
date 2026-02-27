// @ts-nocheck

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DARK = {
  bg: "#0a0705", bg2: "#110e09", card: "#16110c", border: "#2e2218",
  saffron: "#FF9933", gold: "#E8B44A", teal: "#0E8C8C", text: "#F5EDD8", muted: "#8C7A62",
};
const LIGHT = {
  bg: "#FFF8EE", bg2: "#FFF1D9", card: "#FFFFFF", border: "#E8D5B5",
  saffron: "#D06800", gold: "#A07010", teal: "#0A7070", text: "#2A1A08", muted: "#7A6245",
};

const Mandala = ({ size = 200, color = "#FF9933" }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    {[0, 30, 60, 90, 120, 150].map(r => (
      <g key={r} transform={`rotate(${r} 100 100)`}>
        <ellipse cx="100" cy="28" rx="9" ry="24" fill="none" stroke={color} strokeWidth="1.2" />
        <ellipse cx="100" cy="172" rx="9" ry="24" fill="none" stroke={color} strokeWidth="1.2" />
        <circle cx="100" cy="100" r="62" fill="none" stroke={color} strokeWidth="0.8" />
        <circle cx="100" cy="100" r="42" fill="none" stroke={color} strokeWidth="0.6" />
      </g>
    ))}
    {[0, 45, 90, 135].map(r => (
      <g key={r} transform={`rotate(${r} 100 100)`}>
        <path d="M100 38 Q122 100 100 162 Q78 100 100 38Z" fill="none" stroke={color} strokeWidth="0.7" />
      </g>
    ))}
    <circle cx="100" cy="100" r="18" fill="none" stroke={color} strokeWidth="1.5" />
    <circle cx="100" cy="100" r="7" fill={color} opacity="0.6" />
  </svg>
);

export default function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = dark ? DARK : LIGHT;

  return (
    <div style={{ fontFamily: "'Mukta','Rajdhani',sans-serif", background: t.bg, color: t.text, overflowX: "hidden", transition: "background 0.4s,color 0.4s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mukta:wght@300;400;500;600;700;800&family=Rajdhani:wght@400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        a{text-decoration:none;color:inherit;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-thumb{background:${t.saffron};border-radius:2px;}
        @keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes glow{0%,100%{opacity:0.4}50%{opacity:1}}
        @keyframes marqueeLeft{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .navlink{position:relative;font-weight:600;font-size:0.88rem;letter-spacing:0.07em;text-transform:uppercase;color:${t.muted};transition:color 0.2s;padding:4px 0;}
        .navlink::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:2px;background:linear-gradient(90deg,${t.saffron},${t.gold});transition:width 0.3s;border-radius:1px;}
        .navlink:hover{color:${t.saffron};}
        .navlink:hover::after{width:100%;}
        .chover{transition:transform 0.3s,box-shadow 0.3s;cursor:default;}
        .chover:hover{transform:translateY(-5px);}
        .ornrow{display:flex;align-items:center;gap:0.8rem;margin-bottom:0.6rem;}
        .ornrow::before,.ornrow::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,${t.gold}55,transparent);}
        @media(max-width:768px){
          .desklinks{display:none!important;}
          .hburger{display:flex!important;}
          .herogrid{grid-template-columns:1fr!important;}
          .aboutgrid{grid-template-columns:1fr!important;}
          .skillsgrid{grid-template-columns:1fr!important;}
          .projgrid{grid-template-columns:1fr!important;}
          .statsgrid{grid-template-columns:1fr 1fr!important;}
          .certgrid{grid-template-columns:1fr 1fr!important;}
          .heroball{display:none!important;}
        }
        @media(max-width:480px){
          .certgrid{grid-template-columns:1fr!important;}
          .statsgrid{grid-template-columns:1fr 1fr!important;}
        }
        @media(min-width:769px){
          .hburger{display:none!important;}
          .mobmenu{display:none!important;}
        }
      `}</style>

      <Navbar t={t} dark={dark} setDark={setDark} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {menuOpen && <MobileMenu t={t} close={() => setMenuOpen(false)} />}

      <Hero t={t} />
      <About t={t} />
      <Skills t={t} />
      <Experience t={t} />
      <Projects t={t} />
      <Certs t={t} />
      <Contact t={t} />

      <footer style={{ borderTop: `1px solid ${t.border}`, padding: "2rem 1.5rem", textAlign: "center", color: t.muted, fontSize: "0.8rem" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", alignItems: "center", marginBottom: "0.3rem" }}>
          <span style={{ color: t.gold }}>◆</span> Nitin Waghmare · {new Date().getFullYear()} <span style={{ color: t.gold }}>◆</span>
        </div>
        <p style={{ opacity: 0.55, fontSize: "0.72rem" }}>Crafted with passion · Parbhani, Maharashtra 🇮🇳</p>
      </footer>
    </div>
  );
}

function Navbar({ t, dark, setDark, menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn); return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav initial={{ y: -70 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed", top: 0, width: "100%", zIndex: 100,
        background: scrolled ? (dark ? "rgba(10,7,5,0.95)" : "rgba(255,248,238,0.95)") : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? `1px solid ${t.border}` : "none", transition: "all 0.4s"
      }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "1rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${t.saffron},${t.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontFamily: "'Rajdhani',sans-serif", fontSize: "1rem" }}>N</div>
          <span style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "1.15rem", letterSpacing: "0.06em" }}>
            NITIN<span style={{ color: t.saffron }}>.</span>DEV
          </span>
        </div>

        <div className="desklinks" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {["about", "skills", "experience", "projects", "contact"].map(s => (
            <a key={s} href={`#${s}`} className="navlink">{s}</a>
          ))}
          <button onClick={() => setDark(d => !d)} style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 6, padding: "0.4rem 1rem", cursor: "pointer", color: t.muted, fontSize: "0.8rem", fontFamily: "'Mukta',sans-serif", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = t.saffron; e.currentTarget.style.color = t.saffron; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.muted; }}>
            {dark ? "☀ Light" : "☾ Dark"}
          </button>
        </div>

        <button className="hburger" onClick={() => setMenuOpen(m => !m)}
          style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 6, padding: "0.5rem 0.65rem", cursor: "pointer", display: "flex", flexDirection: "column", gap: 4, alignItems: "center" }}>
          {[0, 1, 2].map(i => <span key={i} style={{ width: 20, height: 2, background: t.saffron, borderRadius: 1, display: "block" }} />)}
        </button>
      </div>
    </motion.nav>
  );
}

function MobileMenu({ t, close }) {
  return (
    <motion.div initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} className="mobmenu"
      style={{ position: "fixed", inset: 0, background: t.bg, zIndex: 200, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "2.5rem" }}>
      <button onClick={close} style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: "none", border: "none", color: t.saffron, fontSize: "1.5rem", cursor: "pointer" }}>✕</button>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", alignItems: "center" }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg,${t.saffron},${t.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: "1.1rem", marginBottom: "0.5rem" }}>N</div>
        <span style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.08em", color: t.muted, fontSize: "0.85rem" }}>NITIN WAGHMARE</span>
      </div>
      <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom,transparent,${t.saffron},transparent)` }} />
      {["about", "skills", "experience", "projects", "contact"].map(s => (
        <a key={s} href={`#${s}`} onClick={close} style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "1.8rem", textTransform: "uppercase", letterSpacing: "0.1em", color: t.text, transition: "color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.color = t.saffron}
          onMouseLeave={e => e.currentTarget.style.color = t.text}>{s}</a>
      ))}
    </motion.div>
  );
}

function SecHead({ label, title, t, center = false }) {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
      style={{ marginBottom: "3rem", textAlign: center ? "center" : "left" }}>
      <div className="ornrow" style={{ justifyContent: center ? "center" : "flex-start" }}>
        <span style={{ fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: t.saffron, fontWeight: 700, fontFamily: "'Rajdhani',sans-serif" }}>{label}</span>
      </div>
      <h2 style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "clamp(1.75rem,4vw,2.75rem)", letterSpacing: "0.02em", lineHeight: 1.15 }}>{title}</h2>
    </motion.div>
  );
}

function Hero({ t }) {
  const roles = ["Laravel Developer", "PHP Engineer", "Drupal Specialist", "Backend Developer", "Database Architect"];
  const [ri, setRi] = useState(0);
  useEffect(() => { const id = setInterval(() => setRi(i => (i + 1) % roles.length), 2500); return () => clearInterval(id); }, []);

  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "7rem 1.5rem 4rem", position: "relative", overflow: "hidden" }}>
      {/* Top accent stripe */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${t.saffron},${t.gold},${t.teal},${t.saffron})` }} />
      {/* Mandalas */}
      <div style={{ position: "absolute", top: "5%", right: "-4%", animation: "spin 45s linear infinite", opacity: 0.06, pointerEvents: "none" }}><Mandala size={400} color={t.saffron} /></div>
      <div style={{ position: "absolute", bottom: "2%", left: "-5%", animation: "spin 35s linear infinite reverse", opacity: 0.05, pointerEvents: "none" }}><Mandala size={280} color={t.gold} /></div>
      {/* Floating dots */}
      {[...Array(7)].map((_, i) => (
        <div key={i} style={{ position: "absolute", left: `${8 + i * 13}%`, top: `${22 + (i % 3) * 22}%`, width: 5, height: 5, borderRadius: "50%", background: i % 2 === 0 ? t.saffron : t.gold, opacity: 0.25, animation: `glow ${2 + i * 0.5}s ease-in-out infinite ${i * 0.3}s`, pointerEvents: "none" }} />
      ))}

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%" }}>
        <div className="herogrid" style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: "3rem", alignItems: "center" }}>
          <div>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", border: `1px solid ${t.border}`, borderLeft: `3px solid ${t.saffron}`, background: t.card, borderRadius: 4, padding: "0.4rem 1rem", marginBottom: "1.75rem", fontSize: "0.76rem", letterSpacing: "0.08em", textTransform: "uppercase", color: t.muted, fontFamily: "'Rajdhani',sans-serif" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", animation: "glow 2s ease-in-out infinite" }} />
              Open to Opportunities · Parbhani, MH
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
              style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "clamp(2.8rem,7.5vw,5.5rem)", lineHeight: 1.05, letterSpacing: "0.02em", marginBottom: "0.75rem" }}>
              <span style={{ color: t.muted, fontSize: "0.38em", display: "block", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.4em", fontWeight: 600 }}>नमस्ते, I'm</span>
              NITIN<br />
              <span style={{ background: `linear-gradient(120deg,${t.saffron} 0%,${t.gold} 50%,${t.teal} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>WAGHMARE</span>
            </motion.h1>

            <div style={{ height: "2rem", overflow: "hidden", marginBottom: "1.5rem" }}>
              <AnimatePresence mode="wait">
                <motion.p key={ri} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.35 }}
                  style={{ color: t.saffron, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, fontSize: "clamp(1rem,2.5vw,1.25rem)", letterSpacing: "0.06em" }}>
                  ▸ {roles[ri]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ color: t.muted, lineHeight: 1.9, fontSize: "0.94rem", maxWidth: 460, marginBottom: "2.5rem" }}>
              MSc Computer Science graduate from SRTMU Nanded. I build robust backend systems with PHP, Laravel & Drupal — turning real problems into clean, scalable solutions.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#projects" style={{ background: `linear-gradient(135deg,${t.saffron},${t.gold})`, color: "#fff", padding: "0.8rem 2rem", borderRadius: 6, fontWeight: 700, fontSize: "0.88rem", letterSpacing: "0.06em", fontFamily: "'Rajdhani',sans-serif", textTransform: "uppercase", boxShadow: `0 8px 32px rgba(255,153,51,0.28)`, display: "inline-block", transition: "transform 0.2s,box-shadow 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 14px 40px rgba(255,153,51,0.45)`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 8px 32px rgba(255,153,51,0.28)`; }}>
                View Projects
              </a>
              <a href="#contact" style={{ border: `2px solid ${t.teal}`, color: t.teal, padding: "0.8rem 2rem", borderRadius: 6, fontWeight: 700, fontSize: "0.88rem", letterSpacing: "0.06em", fontFamily: "'Rajdhani',sans-serif", textTransform: "uppercase", display: "inline-block", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = t.teal; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = t.teal; }}>
                Hire Me
              </a>
            </motion.div>
          </div>

          {/* Orbital badge ball */}
          <motion.div className="heroball" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }}
            style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ width: 280, height: 280, position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `2px dashed ${t.saffron}`, opacity: 0.25, animation: "spin 22s linear infinite" }} />
              <div style={{ position: "absolute", inset: 16, borderRadius: "50%", border: `1px solid ${t.gold}`, opacity: 0.18, animation: "spin 16s linear infinite reverse" }} />
              <div style={{ position: "absolute", inset: 32, borderRadius: "50%", background: `linear-gradient(135deg,${t.saffron}18,${t.gold}18)`, border: `1px solid ${t.border}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.4rem" }}>
                <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "2.8rem", fontWeight: 700, background: `linear-gradient(135deg,${t.saffron},${t.gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>NW</div>
                <div style={{ fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase", color: t.muted }}>Laravel Dev</div>
              </div>
              {["PHP", "Laravel", "MySQL", "Drupal"].map((tech, i) => {
                const a = (i / 4) * 2 * Math.PI - Math.PI / 4;
                const r = 118;
                const x = 50 + (r * Math.cos(a)) / 2.8;
                const y = 50 + (r * Math.sin(a)) / 2.8;
                return <div key={tech} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)", background: t.card, border: `1px solid ${t.border}`, borderRadius: 20, padding: "0.28rem 0.65rem", fontSize: "0.68rem", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, letterSpacing: "0.05em", color: t.saffron, whiteSpace: "nowrap", animation: `float ${3 + i * 0.6}s ease-in-out infinite ${i * 0.5}s` }}>{tech}</div>;
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", color: t.muted, fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
        scroll
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} style={{ width: 1, height: 28, background: `linear-gradient(to bottom,${t.saffron},transparent)` }} />
      </motion.div>
    </section>
  );
}

function About({ t }) {
  const stats = [{ v: "7.48", l: "MSc CGPA", i: "🎓" }, { v: "8.94", l: "BCA CGPA", i: "📚" }, { v: "6mo", l: "Internship", i: "💼" }, { v: "8+", l: "Certifications", i: "🏆" }];
  return (
    <section id="about" style={{ padding: "6rem 1.5rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "8%", right: "0%", opacity: 0.04, pointerEvents: "none" }}><Mandala size={300} color={t.gold} /></div>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="aboutgrid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          <div>
            <SecHead label="Who I Am" title="About Me" t={t} />
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <p style={{ color: t.muted, lineHeight: 1.9, fontSize: "0.94rem", marginBottom: "1.2rem" }}>
                I'm a <strong style={{ color: t.saffron }}>detail-oriented backend developer</strong> from Parbhani, Maharashtra with a Master's in Computer Science from SRTMU Nanded. My passion lies in crafting clean, maintainable backend systems that solve real problems.
              </p>
              <p style={{ color: t.muted, lineHeight: 1.9, fontSize: "0.94rem", marginBottom: "1.2rem" }}>
                At <strong style={{ color: t.text }}>ThinkSmart SYS Pvt. Ltd., Pune</strong> I worked hands-on with Drupal CMS, built custom PHP modules, and shipped production features for real clients — bridging academia and industry beautifully.
              </p>
              <p style={{ color: t.muted, lineHeight: 1.9, fontSize: "0.94rem" }}>
                Beyond code, I love writing and keeping up with emerging tech. I bring a positive, committed attitude and a genuine drive to grow with every project I touch.
              </p>
              <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", flexWrap: "wrap" }}>
                <a href="mailto:waghmarenitin312000@gmail.com" style={{ background: `linear-gradient(135deg,${t.saffron},${t.gold})`, color: "#fff", padding: "0.65rem 1.5rem", borderRadius: 5, fontWeight: 700, fontSize: "0.83rem", fontFamily: "'Rajdhani',sans-serif", letterSpacing: "0.05em", textTransform: "uppercase", display: "inline-block" }}>📧 Email Me</a>
                <a href="https://www.linkedin.com/in/nitin-waghmare-243864258/" target="_blank" rel="noreferrer" style={{ border: `1px solid ${t.border}`, color: t.muted, padding: "0.65rem 1.5rem", borderRadius: 5, fontWeight: 600, fontSize: "0.83rem", fontFamily: "'Rajdhani',sans-serif", letterSpacing: "0.05em", textTransform: "uppercase", display: "inline-block", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = t.teal; e.currentTarget.style.color = t.teal; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.muted; }}>🔗 LinkedIn</a>
              </div>
            </motion.div>
          </div>

          <div>
            <div className="statsgrid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.75rem" }}>
              {stats.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * i, duration: 0.5 }} viewport={{ once: true }}
                  className="chover" style={{ background: t.card, border: `1px solid ${t.border}`, borderTop: `3px solid ${t.saffron}`, borderRadius: 8, padding: "1.75rem 1.25rem", textAlign: "center" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.35rem" }}>{s.i}</div>
                  <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "2rem", fontWeight: 700, color: t.saffron }}>{s.v}</div>
                  <div style={{ color: t.muted, fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.2rem" }}>{s.l}</div>
                </motion.div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 8, padding: "1.5rem" }}>
              <p style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.12em", textTransform: "uppercase", color: t.saffron, marginBottom: "1rem" }}>🎓 Education</p>
              {[{ d: "MSc · Computer Science", s: "SRTMU Nanded", y: "2023–2025", c: "7.48" }, { d: "BCA · Computer Application", s: "SRTMU Nanded", y: "2022–2023", c: "8.94" }].map((e, i) => (
                <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", marginBottom: i === 0 ? "1rem" : 0, paddingBottom: i === 0 ? "1rem" : 0, borderBottom: i === 0 ? `1px solid ${t.border}` : "none" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.gold, marginTop: 5, flexShrink: 0 }} />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.88rem" }}>{e.d}</p>
                    <p style={{ color: t.muted, fontSize: "0.78rem" }}>{e.s} · {e.y}</p>
                    <p style={{ color: t.saffron, fontSize: "0.76rem", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 }}>CGPA: {e.c}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills({ t }) {
  const cats = [
    { n: "Backend & CMS", i: "⚙", c: t.saffron, s: [{ n: "PHP", v: 85 }, { n: "Laravel", v: 80 }, { n: "Drupal CMS", v: 75 }, { n: "CMS Architecture", v: 70 }] },
    { n: "Database", i: "🗄", c: t.teal, s: [{ n: "MySQL", v: 85 }, { n: "SQL", v: 82 }, { n: "DB Design", v: 72 }, { n: "Query Optimization", v: 68 }] },
    { n: "Frontend & AI", i: "◈", c: t.gold, s: [{ n: "HTML5", v: 88 }, { n: "CSS3", v: 78 }, { n: "Python", v: 65 }, { n: "Gen AI / Prompting", v: 78 }] },
  ];
  const tools = ["Linux", "Windows", "MS Office", "MS Word", "PowerPoint", "Git", "Drupal", "Laravel"];

  return (
    <section id="skills" style={{ padding: "6rem 1.5rem", background: t.bg2, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SecHead label="What I Know" title="Technical Skills" t={t} center />
        <div className="skillsgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
          {cats.map((cat, ci) => (
            <motion.div key={ci} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 * ci, duration: 0.6 }} viewport={{ once: true }}
              className="chover" style={{ background: t.card, border: `1px solid ${t.border}`, borderTop: `3px solid ${cat.c}`, borderRadius: 10, padding: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "1.75rem" }}>
                <span style={{ fontSize: "1.2rem" }}>{cat.i}</span>
                <h3 style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>{cat.n}</h3>
              </div>
              {cat.s.map((sk, si) => (
                <div key={si} style={{ marginBottom: "1.2rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                    <span style={{ fontSize: "0.85rem", fontWeight: 500 }}>{sk.n}</span>
                    <span style={{ fontSize: "0.76rem", color: t.muted, fontFamily: "'Rajdhani',sans-serif" }}>{sk.v}%</span>
                  </div>
                  <div style={{ height: 5, background: t.bg2, borderRadius: 3, overflow: "hidden" }}>
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${sk.v}%` }} transition={{ duration: 1.3, delay: 0.1 * si }} viewport={{ once: true }}
                      style={{ height: "100%", borderRadius: 3, background: `linear-gradient(90deg,${cat.c},${cat.c}99)` }} />
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }} viewport={{ once: true }}
          style={{ marginTop: "2.5rem", borderTop: `1px solid ${t.border}`, paddingTop: "2rem", textAlign: "center" }}>
          <p style={{ color: t.muted, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'Rajdhani',sans-serif", marginBottom: "1rem" }}>Tools & Environments</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem", justifyContent: "center" }}>
            {tools.map((tool, i) => (
              <motion.span key={i} whileHover={{ scale: 1.08, y: -3 }}
                style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 4, padding: "0.32rem 0.9rem", fontSize: "0.8rem", color: t.muted, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, letterSpacing: "0.05em" }}>
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Experience({ t }) {
  const pts = [
    "Worked hands-on with Drupal CMS — creating entities, entity forms, and custom content types for real production client projects.",
    "Developed custom PHP modules to extend Drupal's core functionality beyond out-of-the-box capabilities.",
    "Applied PHP programming best practices in a production CMS environment, focusing on clean, maintainable code.",
    "Operated in a Linux environment, gaining comfort with CLI tools, file management, and basic server workflows.",
  ];
  return (
    <section id="experience" style={{ padding: "6rem 1.5rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: "-8%", left: "-4%", opacity: 0.04, pointerEvents: "none", transform: "rotate(12deg)" }}><Mandala size={320} color={t.saffron} /></div>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SecHead label="Where I've Worked" title="Experience" t={t} />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
          <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "0.3rem", flexShrink: 0 }}>
              <div style={{ width: 16, height: 16, borderRadius: "50%", background: `linear-gradient(135deg,${t.saffron},${t.gold})`, boxShadow: `0 0 18px ${t.saffron}55` }} />
              <div style={{ width: 2, flexGrow: 1, minHeight: 80, background: `linear-gradient(to bottom,${t.saffron},transparent)`, marginTop: 4 }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ background: t.card, border: `1px solid ${t.border}`, borderLeft: `4px solid ${t.saffron}`, borderRadius: 10, padding: "2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  <div>
                    <h3 style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "1.2rem", letterSpacing: "0.02em" }}>Software Developer Intern</h3>
                    <p style={{ color: t.saffron, fontWeight: 600, fontSize: "0.93rem", marginTop: "0.15rem" }}>ThinkSmart SYS Pvt. Ltd.</p>
                    <p style={{ color: t.muted, fontSize: "0.78rem" }}>The Stellar Complex, Wakad, Pune, Maharashtra</p>
                  </div>
                  <div style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 5, padding: "0.35rem 0.9rem", height: "fit-content", fontSize: "0.76rem", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, color: t.muted, letterSpacing: "0.05em", whiteSpace: "nowrap" }}>Jan 2024 – Jun 2024</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                  {pts.map((p, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i }} viewport={{ once: true }}
                      style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                      <span style={{ color: t.saffron, flexShrink: 0, marginTop: "0.1rem", fontSize: "0.75rem" }}>◆</span>
                      <p style={{ color: t.muted, lineHeight: 1.75, fontSize: "0.87rem" }}>{p}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Projects({ t }) {
  const projects = [
    {
      title: "Penny Flow", sub: "Multi-user Expense Tracker", stack: ["Laravel", "PHP", "MySQL", "Blade"], emoji: "💸", accent: t.saffron, status: "Completed",
      desc: "Full-featured expense management app with dashboard analytics, multi-user authentication, role-based access, complete CRUD, and one-click PDF & Excel export. Solves real personal finance tracking.",
      features: ["Multi-user Auth", "Dashboard Analytics", "PDF Export", "Excel Export", "CRUD Operations", "Role-based Access"]
    },
    {
      title: "Drupal Custom Modules", sub: "CMS Extension Development", stack: ["Drupal", "PHP", "Linux", "CMS"], emoji: "🔧", accent: t.teal, status: "Professional",
      desc: "Designed and built custom Drupal modules during internship at ThinkSmart — entity management systems, custom content type builders, and entity form extensions for real client production sites.",
      features: ["Custom Modules", "Entity Management", "Custom Content Types", "Entity Forms", "PHP Hooks", "Production Ready"]
    },
  ];

  return (
    <section id="projects" style={{ padding: "6rem 1.5rem", background: t.bg2, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SecHead label="What I've Built" title="Projects" t={t} />
        <div className="projgrid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          {projects.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 * i, duration: 0.6 }} viewport={{ once: true }}
              className="chover" style={{ background: t.card, border: `1px solid ${t.border}`, borderTop: `3px solid ${p.accent}`, borderRadius: 10, padding: "2.25rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ fontSize: "2rem", lineHeight: 1 }}>{p.emoji}</span>
                <span style={{ background: `${p.accent}18`, border: `1px solid ${p.accent}44`, color: p.accent, borderRadius: 20, padding: "0.2rem 0.8rem", fontSize: "0.68rem", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{p.status}</span>
              </div>
              <div>
                <h3 style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "1.3rem", letterSpacing: "0.02em", marginBottom: "0.1rem" }}>{p.title}</h3>
                <p style={{ color: p.accent, fontSize: "0.78rem", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.75rem" }}>{p.sub}</p>
                <p style={{ color: t.muted, lineHeight: 1.75, fontSize: "0.86rem" }}>{p.desc}</p>
              </div>
              <div>
                <p style={{ color: t.muted, fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'Rajdhani',sans-serif", marginBottom: "0.5rem" }}>Stack</p>
                <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginBottom: "0.9rem" }}>
                  {p.stack.map((s, si) => (
                    <span key={si} style={{ background: `${p.accent}15`, border: `1px solid ${p.accent}33`, color: p.accent, borderRadius: 4, padding: "0.2rem 0.6rem", fontSize: "0.73rem", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 }}>{s}</span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                  {p.features.map((f, fi) => (
                    <span key={fi} style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 4, padding: "0.18rem 0.55rem", fontSize: "0.71rem", color: t.muted }}>✓ {f}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certs({ t }) {
  const certs = [
    { t: "Prompt Engineering for GenAI", is: "Internshala", i: "🤖", c: t.saffron },
    { t: "Web Development", is: "Internshala", i: "🌐", c: t.teal },
    { t: "Database Management System", is: "Great Learning", i: "🗄", c: t.gold },
    { t: "SQL Projects for Beginners", is: "Great Learning", i: "📊", c: t.saffron },
    { t: "Programming Essentials", is: "Great Learning", i: "💻", c: t.teal },
    { t: "What is IoT", is: "Great Learning", i: "📡", c: t.gold },
  ];
  return (
    <section id="certifications" style={{ padding: "6rem 1.5rem", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SecHead label="Continuous Learning" title="Certifications" t={t} center />
        <div className="certgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem" }}>
          {certs.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }} viewport={{ once: true }}
              className="chover" style={{ background: t.card, border: `1px solid ${t.border}`, borderLeft: `3px solid ${c.c}`, borderRadius: 8, padding: "1.2rem 1.4rem", display: "flex", alignItems: "center", gap: "0.9rem" }}>
              <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{c.i}</span>
              <div>
                <p style={{ fontWeight: 600, fontSize: "0.85rem", marginBottom: "0.2rem", lineHeight: 1.35 }}>{c.t}</p>
                <p style={{ color: c.c, fontSize: "0.72rem", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>{c.is}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ t }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText("waghmarenitin312000@gmail.com"); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <section id="contact" style={{ padding: "6rem 1.5rem", background: t.bg2, borderTop: `1px solid ${t.border}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-5%", right: "-6%", opacity: 0.05, pointerEvents: "none" }}><Mandala size={360} color={t.saffron} /></div>
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
          <div className="ornrow" style={{ justifyContent: "center" }}>
            <span style={{ fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: t.saffron, fontWeight: 700, fontFamily: "'Rajdhani',sans-serif" }}>Get In Touch</span>
          </div>
          <h2 style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: "clamp(1.9rem,5vw,3rem)", letterSpacing: "0.02em", marginBottom: "1rem" }}>
            Let's Build Something<br /><span style={{ color: t.saffron }}>Great Together 🙏</span>
          </h2>
          <p style={{ color: t.muted, lineHeight: 1.9, marginBottom: "3rem", fontSize: "0.93rem" }}>
            I'm actively looking for backend development opportunities. Whether you have a project, a full-time role, or just want to connect — my inbox is always open.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }}
          style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={copy}
            style={{ width: "100%", maxWidth: 420, background: `linear-gradient(135deg,${t.saffron},${t.gold})`, border: "none", color: "#fff", padding: "1rem 2rem", borderRadius: 7, fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", fontFamily: "'Rajdhani',sans-serif", letterSpacing: "0.05em", boxShadow: `0 8px 32px rgba(255,153,51,0.28)` }}>
            {copied ? "✓ Copied!" : "📋 waghmarenitin312000@gmail.com"}
          </motion.button>
          <a href="https://www.linkedin.com/in/nitin-waghmare-243864258/" target="_blank" rel="noreferrer"
            style={{ width: "100%", maxWidth: 420, display: "block", border: `1px solid ${t.border}`, color: t.muted, padding: "0.9rem 2rem", borderRadius: 7, fontWeight: 600, fontSize: "0.88rem", fontFamily: "'Rajdhani',sans-serif", letterSpacing: "0.05em", transition: "all 0.2s", textAlign: "center" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = t.teal; e.currentTarget.style.color = t.teal; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.muted; }}>
            🔗 LinkedIn · nitin-waghmare-243864258
          </a>
          <div style={{ display: "flex", gap: "2rem", color: t.muted, fontSize: "0.84rem", flexWrap: "wrap", justifyContent: "center" }}>
            <span>📞 +91 9370743709</span>
            <span>📍 Parbhani, Maharashtra</span>
          </div>
        </motion.div>

        {/* Indian flag stripe */}
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.3 }} viewport={{ once: true }}
          style={{ display: "flex", marginTop: "3rem", borderRadius: 4, overflow: "hidden", maxWidth: 180, margin: "3rem auto 0" }}>
          <div style={{ flex: 1, height: 6, background: "#FF9933" }} />
          <div style={{ flex: 1, height: 6, background: "#FFFFFF" }} />
          <div style={{ flex: 1, height: 6, background: "#138808" }} />
        </motion.div>
        <p style={{ color: t.muted, fontSize: "0.7rem", marginTop: "0.5rem", letterSpacing: "0.08em" }}>Made with ❤️ in India</p>
      </div>
    </section>
  );
}