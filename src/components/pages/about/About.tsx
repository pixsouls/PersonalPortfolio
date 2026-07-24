import Reveal from '../../ui/Reveal';
import styles from './About.module.css';

export default function About() {
  return (
    <div className={styles.page}>
      <Reveal variant="blurIn">
        <div className={styles.nameBlock}>
          <p className={styles.eyebrow}>Hello, I'm</p>
          <h1 className={styles.name}>Your Name</h1>
          <p className={styles.title}>
            Software Guy · Audio/Visual Artits
          </p>
        </div>
      </Reveal>

      <div className={styles.divider} />

      <Reveal variant="fadeUp" delay={0.1}>
        <p className={styles.bio}>
          I'm a CS graduate working at the intersection of software and visual
          art building tools that people <em>feel</em>, not just use. My
          interests span frontend design, digital signal processing, computer
          vision, and creative image processing.
        </p>
        <p className={styles.bio}>
          I care about the craft: clean systems with expressive outputs. If
          code can sculpt perception, I want to write that code.
        </p>
      </Reveal>

      <Reveal variant="fadeUp" delay={0.18}>
        <div className={styles.links}>
          <a className={styles.link} href="https://github.com/pixsouls" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span className={styles.linkDivider} />
          <a className={styles.link} href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <span className={styles.linkDivider} />
          <a className={styles.link} href="mailto:you@example.com">
            Email
          </a>
        </div>
      </Reveal>
    </div>
  );
}
