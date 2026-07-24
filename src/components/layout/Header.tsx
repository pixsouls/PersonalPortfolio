import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Header.module.css';

export type Section = 'about' | 'projects' | 'blog';

interface NavItem {
  id: Section;
  label: string;
  subItems?: { id: string; label: string }[];
}

// ── Add or remove nav items here ──────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  {
    id: 'projects',
    label: 'Projects',
    subItems: [
      { id: 'overview', label: 'Overview' },
      { id: 'project1', label: 'Project One' },
      { id: 'project2', label: 'Project Two' },
      { id: 'project3', label: 'Project Three' },
      // { id: 'project4', label: 'Project Four' },  ← add more here
    ],
  },
  { id: 'blog', label: 'Blog' },
  // { id: 'cv', label: 'CV' },  ← add more sections here
];

interface HeaderProps {
  activeSection: Section;
  activeProject: string | null;
  onSectionChange: (section: Section) => void;
  onProjectChange: (projectId: string) => void;
}

export default function Header({
  activeSection,
  activeProject,
  onSectionChange,
  onProjectChange,
}: HeaderProps) {
  const [openSubMenu, setOpenSubMenu] = useState<Section | null>(null);

  function handleNavClick(item: NavItem) {
    if (item.subItems) {
      // Toggle sub-menu; also navigate to the section
      setOpenSubMenu(prev => (prev === item.id ? null : item.id));
      onSectionChange(item.id);
    } else {
      setOpenSubMenu(null);
      onSectionChange(item.id);
    }
  }

  function handleSubItemClick(parentId: Section, subId: string) {
    onSectionChange(parentId);
    onProjectChange(subId);
  }

  const activeSubItems =
    openSubMenu !== null
      ? NAV_ITEMS.find(n => n.id === openSubMenu)?.subItems
      : undefined;

  return (
    <header className={styles.header}>
      {/* ── Primary nav ───────────────────────────────────────────────────── */}
      <nav className={styles.nav}>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`${styles.navBtn} ${activeSection === item.id ? styles.active : ''}`}
            onClick={() => handleNavClick(item)}
          >
            {item.label}
            {item.subItems && (
              <span className={`${styles.chevron} ${openSubMenu === item.id ? styles.chevronOpen : ''}`}>
                ›
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* ── Sub-nav ───────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {activeSubItems && (
          <motion.div
            key={openSubMenu}
            className={styles.subNav}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.subNavInner}>
              {activeSubItems.map(sub => (
                <button
                  key={sub.id}
                  className={`${styles.subNavBtn} ${activeProject === sub.id ? styles.subActive : ''}`}
                  onClick={() => handleSubItemClick(openSubMenu!, sub.id)}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
