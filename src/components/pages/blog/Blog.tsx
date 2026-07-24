import { useEffect, useState } from 'react';
import Reveal from '../../ui/Reveal';
import styles from './Blog.module.css';

interface Article {
  folder: string;
  title: string;
  date: string;
  summary: string;
  body: string;
}

// ── Add article folder names here as you write new posts ─────────────────────
const ARTICLE_FOLDERS = ['Article2', 'Article1'];

function parseTxt(raw: string, folder: string): Article {
  const lines = raw.split('\n');
  const meta: Record<string, string> = {};
  let bodyStart = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line === '') { bodyStart = i + 1; break; }
    const colonIdx = line.indexOf(':');
    if (colonIdx !== -1) {
      const key = line.slice(0, colonIdx).trim().toLowerCase();
      const value = line.slice(colonIdx + 1).trim();
      meta[key] = value;
    }
  }

  const body = lines.slice(bodyStart).join('\n').trim();

  return {
    folder,
    title: meta['title'] ?? folder,
    date: meta['date'] ?? '',
    summary: meta['summary'] ?? '',
    body,
  };
}

export default function Blog() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selected, setSelected] = useState<Article | null>(null);

  useEffect(() => {
    async function loadArticles() {
      const results: Article[] = [];
      for (const folder of ARTICLE_FOLDERS) {
        try {
          const res = await fetch(`/assets/Blog/${folder}/article.txt`);
          if (res.ok) {
            const text = await res.text();
            results.push(parseTxt(text, folder));
          }
        } catch {
          console.warn(`Could not load article from ${folder}`);
        }
      }
      // Sort newest first by date string (ISO format sorts lexicographically)
      results.sort((a, b) => b.date.localeCompare(a.date));
      setArticles(results);
    }
    loadArticles();
  }, []);

  // ── Article detail view ───────────────────────────────────────────────────
  if (selected) {
    return (
      <div className={styles.page}>
        <Reveal variant="fadeUp">
          <button className={styles.backBtn} onClick={() => setSelected(null)}>
            ← All posts
          </button>
          <p className={styles.articleDate}>{selected.date}</p>
          <h1 className={styles.articleTitle}>{selected.title}</h1>
        </Reveal>

        <div className={styles.divider} />

        {selected.body.split('\n\n').map((para, i) => (
          <Reveal key={i} variant="fadeUp" delay={i * 0.04}>
            <p className={styles.articlePara}>{para.trim()}</p>
          </Reveal>
        ))}
      </div>
    );
  }

  // ── Article list view ─────────────────────────────────────────────────────
  return (
    <div className={styles.page}>
      <Reveal variant="fadeUp">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Writing</p>
          <h2 className={styles.title}>Blog</h2>
          <p className={styles.subtitle}>
            Notes on software, craft, and the visual side of engineering.
          </p>
        </div>
      </Reveal>

      <div className={styles.list}>
        {articles.map((article, i) => (
          <Reveal key={article.folder} variant="fadeUp" delay={i * 0.07}>
            <button
              className={styles.articleCard}
              onClick={() => setSelected(article)}
            >
              <div className={styles.articleMeta}>
                <span className={styles.articleDateSmall}>{article.date}</span>
              </div>
              <div className={styles.articleContent}>
                <h3 className={styles.articleCardTitle}>{article.title}</h3>
                <p className={styles.articleSummary}>{article.summary}</p>
              </div>
              <span className={styles.articleArrow}>→</span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
