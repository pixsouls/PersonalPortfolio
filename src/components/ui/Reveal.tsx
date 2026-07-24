import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  variant?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'blurIn';
  className?: string;
}

const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  blurIn: {
    hidden: { opacity: 0, filter: 'blur(12px)', scale: 0.97 },
    visible: { opacity: 1, filter: 'blur(0px)', scale: 1 },
  },
};

const transition = {
  duration: 0.4,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

/**
 * Scroll-reveal wrapper using useInView instead of whileInView.
 * useInView tracks against the real window viewport regardless of
 * which element is the scroll container — fixes the issue where
 * whileInView gets confused when scrolling lives on <html>.
 */
export default function Reveal({
  children,
  delay = 0,
  variant = 'fadeUp',
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  // root: undefined = window viewport. margin brings the trigger
  // point 10% inside the bottom of the screen so items animate in
  // just before they fully appear rather than right at the edge.
  const isInView = useInView(ref, {
    once: false,
    margin: '0px 0px -60px 0px',
  });

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants[variant]}
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ ...transition, delay }}
    >
      {children}
    </motion.div>
  );
}