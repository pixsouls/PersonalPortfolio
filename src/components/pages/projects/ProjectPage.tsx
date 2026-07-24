import { useEffect, useState } from 'react';
import Reveal from '../../ui/Reveal';
import Carousel from './Carousel';
import styles from './ProjectPage.module.css';

interface ProjectImages {
  hero: string;
  usage: string;
  screenshots: string[];
}

interface ProjectLink {
  label: string;
  url: string;
}

interface ProjectMeta {
  id: string;
  title: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  images: ProjectImages;
}

// ── Add entries here as you create new projects ───────────────────────────────
const PROJECT_ID_TO_FOLDER: Record<string, string> = {
  project1: 'Project1',
  project2: 'Project2',
  project3: 'Project3',
};

function isVideo(filename: string) {
  return /\.(mp4|webm|ogg)$/i.test(filename);
}

interface ProjectPageProps {
  projectId: string;
  onBack: () => void;
}

export default function ProjectPage({ projectId, onBack }: ProjectPageProps) {
  const [project, setProject] = useState<ProjectMeta | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setProject(null);
    setError(false);
    const folder = PROJECT_ID_TO_FOLDER[projectId];
    if (!folder) { setError(true); return; }

    fetch(`/assets/Projects/${folder}/meta.json`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then((data: ProjectMeta) => setProject(data))
      .catch(() => setError(true));
  }, [projectId]);

  if (error) return (
    <div className={styles.page}>
      <p className={styles.stateMsg}>Project not found.</p>
    </div>
  );

  if (!project) return (
    <div className={styles.page}>
      <p className={styles.stateMsg}>Loading…</p>
    </div>
  );

  const folder = PROJECT_ID_TO_FOLDER[projectId];
  const basePath = `/assets/Projects/${folder}/`;

  return (
    <div className={styles.page}>

      {/* ── TITLE ──────────────────────────────────────────────────────────── */}
      <Reveal variant="blurIn">
        <div className={styles.titleBlock}>
          <button className={styles.backBtn} onClick={onBack}>← Projects</button>
          <h1 className={styles.title}>{project.title}</h1>

          <div className={styles.metaRow}>
            <div className={styles.tags}>
              {project.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            {project.links.length > 0 && (
              <div className={styles.links}>
                {project.links.map(link => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.link}
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </Reveal>

      <div className={styles.divider} />

      {/* ── IMAGE 1 — Hero ─────────────────────────────────────────────────── */}
      <Reveal variant="fadeUp">
        <figure className={styles.heroImage}>
          {isVideo(project.images.hero) ? (
            <video
              src={`${basePath}${project.images.hero}`}
              autoPlay loop muted playsInline
              className={styles.heroMedia}
            />
          ) : (
            <img
              src={`${basePath}${project.images.hero}`}
              alt={`${project.title} hero`}
              className={styles.heroMedia}
            />
          )}
        </figure>
      </Reveal>

      {/* ── DESCRIPTION ────────────────────────────────────────────────────── */}
      <Reveal variant="fadeUp" delay={0.05}>
        <div className={styles.descriptionBlock}>
          <p className={styles.description}>{project.description}</p>
        </div>
      </Reveal>

      <div className={styles.divider} />

      {/* ── EXAMPLE USAGE ──────────────────────────────────────────────────── */}
      <Reveal variant="fadeUp">
        <h2 className={styles.sectionHeading}>Example Usage</h2>
      </Reveal>

      <Reveal variant="fadeUp" delay={0.05}>
        <figure className={styles.usageImage}>
          {isVideo(project.images.usage) ? (
            <video
              src={`${basePath}${project.images.usage}`}
              autoPlay loop muted playsInline
              className={styles.usageMedia}
            />
          ) : (
            <img
              src={`${basePath}${project.images.usage}`}
              alt={`${project.title} usage`}
              className={styles.usageMedia}
            />
          )}
        </figure>
      </Reveal>

      <div className={styles.divider} />

      {/* ── SCREENSHOTS CAROUSEL ───────────────────────────────────────────── */}
      {project.images.screenshots.length > 0 && (
        <>
          <Reveal variant="fadeUp">
            <h2 className={styles.sectionHeading}>Screenshots</h2>
          </Reveal>

          <Reveal variant="fadeUp" delay={0.05}>
            <Carousel
              images={project.images.screenshots}
              basePath={basePath}
            />
          </Reveal>
        </>
      )}

      {/* Bottom breathing room */}
      <div className={styles.pageEnd} />

    </div>
  );
}