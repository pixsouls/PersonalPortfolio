import { useEffect, useState } from 'react';
import Reveal from '../../ui/Reveal';
import styles from './ProjectsOverview.module.css';

interface ProjectMeta {
  id: string;
  title: string;
  description: string;
  tags: string[];
  images: { hero: string; usage: string; screenshots: string[] };
}

// ── Add project folder names here as you create them ─────────────────────────
const PROJECT_FOLDERS = ['Project1', 'Project2', 'Project3'];

interface ProjectsOverviewProps {
  onSelectProject: (id: string) => void;
}

export default function ProjectsOverview({ onSelectProject }: ProjectsOverviewProps) {
  const [projects, setProjects] = useState<ProjectMeta[]>([]);

  useEffect(() => {
    async function loadProjects() {
      const results: ProjectMeta[] = [];
      for (const folder of PROJECT_FOLDERS) {
        try {
          const res = await fetch(`/assets/Projects/${folder}/meta.json`);
          if (res.ok) {
            const data: ProjectMeta = await res.json();
            results.push({ ...data, _folder: folder } as ProjectMeta & { _folder: string });
          }
        } catch {
          console.warn(`Could not load meta for ${folder}`);
        }
      }
      setProjects(results);
    }
    loadProjects();
  }, []);

  return (
    <div className={styles.page}>
      <Reveal variant="fadeUp">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Work</p>
          <h2 className={styles.title}>Projects</h2>
          <p className={styles.subtitle}>
            A selection of things I've built — software that lives at the edge
            of engineering and visual craft.
          </p>
        </div>
      </Reveal>

      <div className={styles.grid}>
        {projects.map((project, i) => {
          const folder = PROJECT_FOLDERS[i];
          const heroSrc = `/assets/Projects/${folder}/${project.images.hero}`;
          // Truncate description for the card preview
          const preview = project.description.length > 120
            ? project.description.slice(0, 120).trimEnd() + '…'
            : project.description;

          return (
            <Reveal key={project.id} variant="fadeUp" delay={i * 0.08}>
              <button
                className={styles.card}
                onClick={() => onSelectProject(project.id)}
              >
                <div className={styles.cardThumb}>
                  <img
                    src={heroSrc}
                    alt={project.title}
                    className={styles.cardThumbImg}
                    onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardTagline}>{preview}</p>
                  <div className={styles.cardTags}>
                    {project.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className={styles.cardArrow}>→</div>
              </button>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
