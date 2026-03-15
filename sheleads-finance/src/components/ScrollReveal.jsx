import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * ScrollReveal — wraps any content and animates it in once it enters
 * the viewport. Uses `useInView` so the initial state is genuinely
 * hidden until the IntersectionObserver fires after a real scroll event.
 *
 * Props:
 *  delay      — stagger delay in seconds (default 0)
 *  y          — vertical offset to start from (default 50)
 *  x          — horizontal offset to start from (default 0)
 *  scale      — starting scale (default 0.94)
 *  duration   — transition duration (default 0.65)
 *  className  — extra class names
 *  style      — extra inline styles
 *  children
 */
export default function ScrollReveal({
  children,
  delay = 0,
  y = 50,
  x = 0,
  scale = 0.94,
  duration = 0.65,
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  // margin: negative bottom margin means the element must scroll 80 px
  // INTO the visible window before the animation begins.
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y, x, scale }}
      animate={inView ? { opacity: 1, y: 0, x: 0, scale: 1 } : {}}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
