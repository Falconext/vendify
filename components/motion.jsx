'use client';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  animate,
  useReducedMotion,
} from 'framer-motion';

// Curva de easing "expo-out" — arranca rápido y asienta con elegancia.
export const EASE = [0.16, 1, 0.3, 1];

// ---- Variants de stagger ----
export const stagger = (staggerChildren = 0.09, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

// ---- Reveal on scroll (una sola vez) ----
export function Reveal({ children, className, delay = 0, y = 28, amount = 0.2, as = 'div', ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}

// ---- Línea de titular con máscara (sube desde abajo) ----
// onMount=true anima al montar (para el héroe, siempre visible); si no, al entrar en viewport.
export function MaskLine({ children, delay = 0, className, onMount = false }) {
  const anim = onMount
    ? { animate: { y: 0 } }
    : { whileInView: { y: 0 }, viewport: { once: true } };
  return (
    <span className={className} style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em' }}>
      <motion.span
        style={{ display: 'block' }}
        initial={{ y: '115%' }}
        transition={{ duration: 0.95, delay, ease: EASE }}
        {...anim}
      >
        {children}
      </motion.span>
    </span>
  );
}

// ---- Contador animado (count-up al entrar en viewport) ----
export function CountUp({ to, prefix = '', suffix = '', duration = 1.5, amount = 0.6, locale = 'en-US' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setVal(to);
      return undefined;
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref}>
      {prefix}
      {Math.round(val).toLocaleString(locale)}
      {suffix}
    </span>
  );
}

// ---- Número que anima suavemente hacia su valor objetivo (para el simulador) ----
export function useAnimatedNumber(target, duration = 0.5) {
  const reduce = useReducedMotion();
  const [val, setVal] = useState(target);
  const prev = useRef(target);
  useEffect(() => {
    if (reduce) {
      setVal(target);
      prev.current = target;
      return undefined;
    }
    const controls = animate(prev.current, target, { duration, ease: EASE, onUpdate: (v) => setVal(v) });
    prev.current = target;
    return () => controls.stop();
  }, [target, duration, reduce]);
  return Math.round(val);
}

// ---- Botón magnético (sigue sutilmente al cursor) ----
export function Magnetic({ children, className, strength = 0.28, as = 'a', ...rest }) {
  const M = motion[as] || motion.a;
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

  function onMove(e) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <M
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      whileHover={{ scale: reduce ? 1 : 1.03 }}
      whileTap={{ scale: 0.96 }}
      {...rest}
    >
      {children}
    </M>
  );
}
