import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, TrendingUp, Shield, Trophy } from 'lucide-react';
import './Home.css';

/* ─── Intro Animation (10s cinematic splash) ──────────── */
const PHASES = { DARK: 0, SPARK: 1, LOGO: 2, TAGLINE: 3, EXIT: 4 };

function IntroAnimation({ onComplete }) {
  const [phase, setPhase] = useState(PHASES.DARK);

  useEffect(() => {
    const ts = [
      setTimeout(() => setPhase(PHASES.SPARK),   600),
      setTimeout(() => setPhase(PHASES.LOGO),    2200),
      setTimeout(() => setPhase(PHASES.TAGLINE), 5000),
      setTimeout(() => setPhase(PHASES.EXIT),    8200),
      setTimeout(onComplete,                    10000),
    ];
    return () => ts.forEach(clearTimeout);
  }, [onComplete]);

  if (phase >= PHASES.EXIT) return null;

  return (
    <motion.div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#0a0a0f',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', overflow: 'hidden',
      }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* blobs */}
      {phase >= PHASES.SPARK && (
        <>
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.22,1,0.36,1] }}
            style={{ position:'absolute', width:600, height:600, borderRadius:'50%',
              background:'radial-gradient(circle, #8B5CF680 0%, transparent 70%)',
              filter:'blur(120px)', top:-150, left:-100, pointerEvents:'none' }}
          />
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.2, ease: [0.22,1,0.36,1] }}
            style={{ position:'absolute', width:500, height:500, borderRadius:'50%',
              background:'radial-gradient(circle, #EC489960 0%, transparent 70%)',
              filter:'blur(120px)', bottom:-100, right:-80, pointerEvents:'none' }}
          />
        </>
      )}

      {/* pulsing ring */}
      {phase >= PHASES.SPARK && (
        <motion.div initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.2, 1], opacity: [0, 0.6, 0.25] }}
          transition={{ duration: 2, ease: [0.22,1,0.36,1] }}
          style={{ position:'absolute', width:500, height:500, borderRadius:'50%',
            border:'1px solid rgba(139,92,246,0.35)',
            boxShadow:'0 0 60px rgba(139,92,246,0.2)', pointerEvents:'none' }}
        />
      )}

      {/* crown */}
      {phase >= PHASES.SPARK && (
        <motion.div initial={{ scale: 0, rotate: -30, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22,1,0.36,1] }}
          style={{ fontSize:'clamp(2.4rem,5vw,4rem)',
            background:'linear-gradient(135deg,#c4b5fd,#f9a8d4,#fb923c)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
            filter:'drop-shadow(0 0 20px rgba(139,92,246,0.7))', marginBottom:'0.5rem' }}
        >♛</motion.div>
      )}

      {/* logo lines */}
      {phase >= PHASES.LOGO && (
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
          {[
            { text: 'She',     style: { fontSize:'clamp(4rem,12vw,9rem)', fontWeight:900, letterSpacing:'-0.04em', color:'#fff', lineHeight:0.95 } },
            { text: 'Leads',   style: { fontSize:'clamp(4rem,12vw,9rem)', fontWeight:900, letterSpacing:'-0.04em', lineHeight:0.95,
              background:'linear-gradient(90deg,#c4b5fd,#f9a8d4,#fb923c)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' } },
            { text: 'FINANCE', style: { fontSize:'clamp(1.2rem,3vw,2.1rem)', fontWeight:400, letterSpacing:'0.35em',
              color:'rgba(255,255,255,0.45)', marginTop:'0.5rem' } },
          ].map(({ text, style }, i) => (
            <div key={text} style={{ overflow:'hidden', lineHeight:1 }}>
              <motion.span initial={{ y: '110%' }} animate={{ y: '0%' }}
                transition={{ duration: i < 2 ? 1 : 0.9, delay: i * 0.18, ease: [0.22,1,0.36,1] }}
                style={{ display:'block', ...style }}
              >{text}</motion.span>
            </div>
          ))}
        </div>
      )}

      {/* tagline */}
      {phase >= PHASES.TAGLINE && (
        <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.9, ease:[0.22,1,0.36,1] }}
          style={{ margin:'2rem 0 0', fontSize:'clamp(1rem,2.5vw,1.35rem)', color:'rgba(255,255,255,0.6)', letterSpacing:'0.02em' }}
        >Own your financial future</motion.p>
      )}

      {/* stats */}
      {phase >= PHASES.TAGLINE && (
        <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.9, delay:0.3, ease:[0.22,1,0.36,1] }}
          style={{ display:'flex', gap:'clamp(1.5rem,4vw,3.5rem)', marginTop:'2.2rem' }}
        >
          {[['10K+','Women'],['₹5Cr+','Saved'],['95%','Success'],['50+','Features']].map(([val, label]) => (
            <div key={label} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'0.25rem' }}>
              <span style={{ fontSize:'clamp(1.2rem,2.8vw,1.6rem)', fontWeight:700,
                background:'linear-gradient(90deg,#c4b5fd,#f9a8d4)',
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>{val}</span>
              <span style={{ fontSize:'0.7rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)' }}>{label}</span>
            </div>
          ))}
        </motion.div>
      )}

      {/* skip */}
      {phase >= PHASES.LOGO && (
        <motion.button initial={{ opacity:0 }} animate={{ opacity:1 }}
          transition={{ delay:1.2 }} onClick={onComplete}
          style={{ position:'absolute', bottom:'3rem', right:'2rem',
            background:'transparent', border:'1px solid rgba(255,255,255,0.15)',
            color:'rgba(255,255,255,0.4)', fontSize:'0.78rem', letterSpacing:'0.08em',
            padding:'0.45rem 1rem', borderRadius:'100px', cursor:'pointer' }}
        >Skip →</motion.button>
      )}

      {/* progress bar */}
      <motion.div initial={{ scaleX:0 }} animate={{ scaleX:1 }}
        transition={{ duration:10, ease:'linear' }}
        style={{ position:'absolute', bottom:0, left:0, height:2, width:'100%',
          background:'linear-gradient(90deg,#8B5CF6,#EC4899,#fb923c)',
          transformOrigin:'left', opacity:0.8 }}
      />
    </motion.div>
  );
}

/* ─── helpers ─────────────────────────────────────────── */

// Clip-reveal: each line sits behind overflow:hidden and slides up
const RevealLine = ({ children, delay = 0, className = '' }) => (
  <div className={`reveal-line-wrap ${className}`}>
    <motion.div
      initial={{ y: '110%' }}
      animate={{ y: '0%' }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  </div>
);

// Morphing gradient blob
const Blob = ({ className }) => (
  <motion.div
    className={`blob ${className}`}
    animate={{
      scale: [1, 1.15, 0.95, 1.1, 1],
      x: [0, 40, -20, 30, 0],
      y: [0, -30, 20, -10, 0],
    }}
    transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
  />
);

/* ─── main component ──────────────────────────────────── */

export default function Home() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Show intro animation
  const [introShown, setIntroShown] = useState(false);
  const handleIntroComplete = useCallback(() => {
    setIntroShown(true);
  }, []);

  // Slight delay so fonts paint first
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Parallax for the hero subtitle
  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, -80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Early return AFTER all hooks
  if (!introShown) {
    return <IntroAnimation onComplete={handleIntroComplete} />;
  }

  const features = [
    { icon: <TrendingUp size={22} />, label: 'Track Finances', desc: 'AI-powered insights' },
    { icon: <Trophy size={22} />,    label: 'Earn Rewards',   desc: 'XP & badges system'  },
    { icon: <Shield size={22} />,    label: 'Stay Safe',      desc: 'Scam protection'      },
  ];

  return (
    <div className="lp-root" ref={containerRef}>

      {/* ── noise overlay ────────────────────────── */}
      <div className="lp-noise" aria-hidden />

      {/* ── morphing blobs ───────────────────────── */}
      <div className="lp-blobs" aria-hidden>
        <Blob className="blob-1" />
        <Blob className="blob-2" />
        <Blob className="blob-3" />
      </div>

      {/* ── nav ──────────────────────────────────── */}
      <motion.nav
        className="lp-nav"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : -24 }}
        transition={{ duration: 0.8, delay: 1.6, ease: 'easeOut' }}
      >
        <div className="lp-nav-logo">
          <span className="logo-crown">♛</span> SheLeads
        </div>
        <div className="lp-nav-actions">
          <button className="lp-btn-ghost" onClick={() => navigate('/signin')}>Sign in</button>
          <button className="lp-btn-solid" onClick={() => navigate('/signup')}>
            Get started <ArrowRight size={15} />
          </button>
        </div>
      </motion.nav>

      {/* ── hero ─────────────────────────────────── */}
      <motion.section className="lp-hero" style={{ y: heroY, opacity: heroOpacity }}>

        {/* pill badge */}
        <RevealLine delay={0.2}>
          <div className="lp-badge">
            <span className="badge-dot" />
            Empowering women financially
          </div>
        </RevealLine>

        {/* headline – each word on its own masked line */}
        <h1 className="lp-headline" aria-label="Own your financial future">
          <RevealLine delay={0.45}>
            <span className="hl-plain">Own your</span>
          </RevealLine>
          <RevealLine delay={0.6}>
            <span className="hl-gradient">financial</span>
          </RevealLine>
          <RevealLine delay={0.75}>
            <span className="hl-plain">future.</span>
          </RevealLine>
        </h1>

        {/* subline */}
        <RevealLine delay={1.0} className="lp-sub-wrap">
          <p className="lp-sub">
            Track, save, and grow—with a platform built for women
            who lead with intention.
          </p>
        </RevealLine>

        {/* CTA row */}
        <RevealLine delay={1.2} className="lp-cta-wrap">
          <div className="lp-cta-row">
            <motion.button
              className="lp-cta-primary"
              onClick={() => navigate('/signup')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Start free today <ArrowRight size={18} />
            </motion.button>
            <button className="lp-cta-text" onClick={() => navigate('/signin')}>
              Already a member? Sign in →
            </button>
          </div>
        </RevealLine>

        {/* stats row */}
        <motion.div
          className="lp-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          {[
            { v: '10K+', l: 'Active users' },
            { v: '₹5Cr+', l: 'Saved together' },
            { v: '95%', l: 'Satisfaction' },
            { v: '50+', l: 'Achievements' },
          ].map((s, i) => (
            <React.Fragment key={s.v}>
              {i > 0 && <div className="lp-stat-divider" />}
              <div className="lp-stat">
                <span className="lp-stat-val">{s.v}</span>
                <span className="lp-stat-lbl">{s.l}</span>
              </div>
            </React.Fragment>
          ))}
        </motion.div>
      </motion.section>

      {/* ── feature strip ────────────────────────── */}
      <motion.section
        className="lp-features"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {features.map((f, i) => (
          <motion.div
            key={f.label}
            className="lp-feature-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className="lp-feature-icon">{f.icon}</div>
            <div>
              <p className="lp-feature-label">{f.label}</p>
              <p className="lp-feature-desc">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* ── bottom marquee ────────────────────────── */}
      <div className="lp-marquee-wrap" aria-hidden>
        <motion.div
          className="lp-marquee"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          {Array(2).fill(['Track · ', 'Save · ', 'Grow · ', 'Lead · ', 'Win · ']).flat().map((w, i) => (
            <span key={i} className="lp-marquee-word">{w}</span>
          ))}
        </motion.div>
      </div>

    </div>
  );
}
