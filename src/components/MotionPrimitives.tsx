import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
} from 'framer-motion';

export const CLINICAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2.5px] bg-[#D4F24B]"
    />
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.52, delay, ease: CLINICAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.06,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: 0.04 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: CLINICAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  // Parse leading integer (supports commas), optional prefix/suffix e.g. "48,000+" or "19 yrs"
  const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const target = match ? Number(match[2].replace(/,/g, '')) : null;
  const hasCommas = Boolean(match && match[2].includes(','));
  const prefix = match?.[1] ?? '';
  const suffix = match?.[3] ?? '';

  const [display, setDisplay] = useState(
    target !== null ? `${prefix}${hasCommas ? '0' : '0'}${suffix}` : value
  );

  useEffect(() => {
    if (!inView || target === null) return;
    const controls = animate(0, target, {
      duration: target > 1000 ? 1.15 : 0.9,
      ease: CLINICAL_EASE,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        const formatted = hasCommas ? rounded.toLocaleString('en-US') : String(rounded);
        setDisplay(`${prefix}${formatted}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, target, hasCommas, prefix, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {target !== null ? display : value}
    </span>
  );
}
