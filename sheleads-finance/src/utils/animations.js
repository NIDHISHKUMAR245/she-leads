// ─── Shared Framer Motion animation variants ───────────────────────

/** Slides a page in from the bottom on route change */
export const pageVariants = {
  initial:  { opacity: 0, y: 24 },
  animate:  { opacity: 1, y: 0,  transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:     { opacity: 0, y: -16, transition: { duration: 0.25 } },
};

/** Stagger wrapper — parent that sequences children */
export const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

/** Card entering from slightly below */
export const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
};

/** List row sliding in from the left */
export const listItemVariants = {
  hidden: { opacity: 0, x: -22 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  exit:   { opacity: 0, x: 22, transition: { duration: 0.2 } },
};

/** Pop-in with spring — good for badges, icons, chips */
export const popInVariants = {
  hidden: { opacity: 0, scale: 0,   rotate: -10 },
  show:   { opacity: 1, scale: 1,   rotate: 0,  transition: { type: 'spring', stiffness: 260, damping: 18 } },
};

/** Pulse loop — for pings, mic rings, glows */
export const pulseVariants = {
  animate: {
    scale:   [1, 1.15, 1],
    opacity: [0.7, 1,  0.7],
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
  },
};

/** Slide in from right — for tab panels */
export const tabVariants = {
  initial:  { opacity: 0, x: 24 },
  animate:  { opacity: 1, x: 0,  transition: { duration: 0.3, ease: 'easeOut' } },
  exit:     { opacity: 0, x: -24, transition: { duration: 0.2 } },
};

/** Expand vertically — for accordions / dropdowns */
export const expandVariants = {
  hidden:  { height: 0, opacity: 0, overflow: 'hidden' },
  visible: { height: 'auto', opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } },
  exit:    { height: 0, opacity: 0, transition: { duration: 0.2 } },
};
