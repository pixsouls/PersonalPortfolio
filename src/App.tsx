import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import Header, { type Section } from './components/layout/Header';
import About from './components/pages/about/About';
import ProjectsOverview from './components/pages/projects/ProjectsOverview';
import ProjectPage from './components/pages/projects/ProjectPage';
import Blog from './components/pages/blog/Blog';

import styles from './App.module.css';

const pageVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
  exit:    { opacity: 0 },
};

const pageTransition = {
  duration: 0.28,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('about');
  const [activeProject, setActiveProject] = useState<string | null>(null);

  function handleSectionChange(section: Section) {
    setActiveSection(section);
    setActiveProject(null);
  }

  function handleProjectChange(id: string) {
    if (id === 'overview') setActiveProject(null);
    else setActiveProject(id);
  }

  const pageKey =
    activeSection === 'projects' && activeProject
      ? `projects-${activeProject}`
      : activeSection;

  return (
    <div className={styles.app}>
      <Header
        activeSection={activeSection}
        activeProject={activeProject ?? 'overview'}
        onSectionChange={handleSectionChange}
        onProjectChange={handleProjectChange}
      />

      <main className={styles.main}>
        {/*
          mode="popLayout": the exiting element is immediately removed from
          document flow (like position:absolute) before its exit animation plays,
          so it never stacks height with the incoming page. This is the correct
          Framer Motion API for preventing the double-height scrollbar flash.
        */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={pageKey}
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={pageTransition}
            className={styles.pageWrapper}
          >
            {activeSection === 'about' && <About />}

            {activeSection === 'projects' && !activeProject && (
              <ProjectsOverview onSelectProject={(id) => setActiveProject(id)} />
            )}

            {activeSection === 'projects' && activeProject && (
              <ProjectPage
                projectId={activeProject}
                onBack={() => setActiveProject(null)}
              />
            )}

            {activeSection === 'blog' && <Blog />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}