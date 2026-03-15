import { motion } from 'framer-motion';
import './BlenderModel.css';


/* ── Orbit definitions: tiltX gives true 3-D look ── */
const orbits = [
  { emoji: '💎', size: 120, tiltX: 70,  tiltZ: 0,   duration: 6,  delay: 0,   itemSize: '1.8rem', color: '#8B5CF6' },
  { emoji: '⭐', size: 160, tiltX: 55,  tiltZ: 30,  duration: 9,  delay: 0.5, itemSize: '1.5rem', color: '#F59E0B' },
  { emoji: '💰', size: 200, tiltX: 75,  tiltZ: -20, duration: 12, delay: 1,   itemSize: '1.6rem', color: '#10B981' },
  { emoji: '🏆', size: 140, tiltX: 40,  tiltZ: 60,  duration: 8,  delay: 1.5, itemSize: '1.7rem', color: '#EC4899' },
  { emoji: '✨', size: 180, tiltX: 80,  tiltZ: -45, duration: 11, delay: 0.8, itemSize: '1.4rem', color: '#3B82F6' },
  { emoji: '🎯', size: 230, tiltX: 60,  tiltZ: 15,  duration: 14, delay: 2,   itemSize: '1.5rem', color: '#A855F7' },
];

/* ── CSS 3D cube faces ── */
const cubeFaces = [
  { cls: 'face-front',  label: '💜' },
  { cls: 'face-back',   label: '💎' },
  { cls: 'face-right',  label: '⭐' },
  { cls: 'face-left',   label: '🏆' },
  { cls: 'face-top',    label: '👑' },
  { cls: 'face-bottom', label: '✨' },
];

/* ── Random sparkle stars ── */
const stars = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: `${5 + (i * 3.2) % 90}%`,
  y: `${5 + (i * 7.3) % 88}%`,
  delay: (i * 0.31) % 4,
  duration: 1.5 + (i * 0.17) % 2.5,
  size: 0.25 + (i * 0.07) % 0.55,
}));

/* ── Floating particles rising from bottom ── */
const risingParticles = ['💸','💡','🌸','💪','🎀','🌺','💝','🔮','🌙','💫'];

const badges = [
  { text: '₹5Cr+ Saved',   emoji: '📈', cls: 'bm-badge-tl', dy: [-6,  6] },
  { text: '10K+ Users',    emoji: '👥', cls: 'bm-badge-tr', dy: [ 8, -8] },
  { text: '95% Happy',     emoji: '😊', cls: 'bm-badge-bl', dy: [-5,  5] },
  { text: '50+ Badges',    emoji: '🏅', cls: 'bm-badge-br', dy: [ 7, -7] },
];

export default function BlenderModel() {
  return (
    <div className="blender-canvas-wrapper">

      {/* ── Holographic grid ── */}
      <div className="bm-holo-grid" />

      {/* ── Scan line sweep ── */}
      <div className="bm-scan-line" />

      {/* ── Star sparkles ── */}
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="bm-star"
          style={{ left: s.x, top: s.y, fontSize: `${s.size}rem` }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.3, 0.4], rotate: [0, 180, 360] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        >✦</motion.div>
      ))}

      {/* ── Rising particles ── */}
      {risingParticles.map((p, i) => (
        <motion.div
          key={i}
          className="bm-rising"
          style={{ left: `${8 + i * 9}%` }}
          animate={{ y: ['105%', '-10%'], opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: 6 + i * 0.7, delay: i * 0.9, repeat: Infinity, ease: 'linear' }}
        >{p}</motion.div>
      ))}

      {/* ── 3D tilted orbital rings ── */}
      {orbits.map((orb, i) => (
        <div
          key={i}
          className="bm-orbit-wrapper"
          style={{
            width:  orb.size * 2,
            height: orb.size * 2,
            transform: `rotateX(${orb.tiltX}deg) rotateZ(${orb.tiltZ}deg)`,
          }}
        >
          <motion.div
            className="bm-orbit-track"
            style={{ borderColor: `${orb.color}40` }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: orb.duration, delay: orb.delay, repeat: Infinity, ease: 'linear' }}
          >
            {/* counter-rotate so emoji stays upright */}
            <motion.span
              className="bm-orbit-dot"
              style={{ fontSize: orb.itemSize }}
              animate={{ rotate: i % 2 === 0 ? -360 : 360 }}
              transition={{ duration: orb.duration, delay: orb.delay, repeat: Infinity, ease: 'linear' }}
            >
              {orb.emoji}
            </motion.span>
          </motion.div>
        </div>
      ))}

      {/* ── CSS 3D Rotating Cube ── */}
      <div className="bm-scene">
        <motion.div
          className="bm-cube"
          animate={{ rotateY: [0, 360], rotateX: [10, 25, 10] }}
          transition={{ rotateY: { duration: 8, repeat: Infinity, ease: 'linear' }, rotateX: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
        >
          {cubeFaces.map(({ cls, label }) => (
            <div key={cls} className={`bm-face ${cls}`}>
              <span>{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Glow beneath cube */}
        <motion.div
          className="bm-cube-shadow"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* ── Pulsing glow rings ── */}
      {[160, 220, 280].map((size, i) => (
        <motion.div
          key={i}
          className="bm-pulse-ring"
          style={{ width: size, height: size }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.15 - i * 0.03, 0.4 - i * 0.05, 0.15 - i * 0.03] }}
          transition={{ duration: 2.5 + i * 0.5, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* ── Floating info badges ── */}
      {badges.map((b, i) => (
        <motion.div
          key={i}
          className={`bm-badge ${b.cls}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: b.dy }}
          transition={{
            opacity: { delay: 1 + i * 0.3, duration: 0.4 },
            scale:   { delay: 1 + i * 0.3, duration: 0.4 },
            y: { delay: 1 + i * 0.3, duration: 3 + i * 0.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' },
          }}
        >
          <span className="bm-badge-emoji">{b.emoji}</span>
          <span>{b.text}</span>
        </motion.div>
      ))}

    </div>
  );
}
  );
}
