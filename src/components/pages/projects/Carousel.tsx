import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Carousel.module.css';

interface CarouselProps {
  images: string[];
  /** Base URL path to prepend, e.g. "/assets/Projects/Project1/" */
  basePath: string;
}

function isVideo(filename: string) {
  return /\.(mp4|webm|ogg)$/i.test(filename);
}

function isGif(filename: string) {
  return /\.gif$/i.test(filename);
}

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit:  (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48 }),
};

const slideTransition = {
  duration: 0.3,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

export default function Carousel({ images, basePath }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((next: number) => {
    const clamped = ((next % images.length) + images.length) % images.length;
    setDirection(next > index ? 1 : -1);
    setIndex(clamped);
  }, [index, images.length]);

  const prev = () => go(index - 1);
  const next = () => go(index + 1);

  const src = `${basePath}${images[index]}`;

  return (
    <div className={styles.carousel}>
      {/* ── Main preview ───────────────────────────────────────────────── */}
      <div className={styles.preview}>
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            className={styles.slide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={slideTransition}
          >
            {isVideo(images[index]) ? (
              <video
                className={styles.media}
                src={src}
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <img
                className={styles.media}
                src={src}
                alt={`Screenshot ${index + 1}`}
                // GIFs animate themselves; no special handling needed
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── Arrow buttons ──────────────────────────────────────────────── */}
        <button
          className={`${styles.arrow} ${styles.arrowLeft}`}
          onClick={prev}
          aria-label="Previous screenshot"
        >
          ‹
        </button>
        <button
          className={`${styles.arrow} ${styles.arrowRight}`}
          onClick={next}
          aria-label="Next screenshot"
        >
          ›
        </button>

        {/* ── Counter ────────────────────────────────────────────────────── */}
        <div className={styles.counter}>
          {index + 1} / {images.length}
        </div>
      </div>

      {/* ── Dot / thumbnail selector ───────────────────────────────────── */}
      <div className={styles.dots}>
        {images.map((img, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
            onClick={() => go(i)}
            aria-label={`Go to screenshot ${i + 1}`}
          >
            {/* Tiny thumbnail preview on hover */}
            <span className={styles.dotInner} />
          </button>
        ))}
      </div>
    </div>
  );
}
