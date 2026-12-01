import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { applyTheme } from './utils/applyTheme';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { ContentProvider, useContent } from './context/ContentContext';

const About = React.lazy(() => import('./components/About'));
const Projects = React.lazy(() => import('./components/Projects'));
const Timeline = React.lazy(() => import('./components/Timeline'));
const Contact = React.lazy(() => import('./components/Contact'));
const CMSProjectEditor = React.lazy(() => import('./components/CMSProjectEditor'));

const SectionSkeleton = () => (
  <div className="py-16 max-w-5xl mx-auto px-6">
    <div className="h-7 w-48 bg-bg-elevated rounded mb-6 animate-pulse" />
    <div className="space-y-3">
      <div className="h-4 w-full bg-bg-elevated rounded animate-pulse" />
      <div className="h-4 w-3/4 bg-bg-elevated rounded animate-pulse" />
    </div>
  </div>
);

const LegalModal = () => {
  const { legalModal, closeLegalModal } = useContent();

  return (
    <AnimatePresence>
      {legalModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLegalModal}
            className="absolute inset-0 bg-bg-base/85"
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="relative w-full max-w-2xl bg-bg-surface border border-bg-elevated rounded-xl p-8 shadow-2xl overflow-y-auto max-h-[80vh]"
          >
            <button
              type="button"
              onClick={closeLegalModal}
              className="absolute top-4 right-4 p-2 text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold mb-5 text-text-primary">{legalModal.title}</h2>
            <div className="whitespace-pre-line text-sm text-text-secondary leading-relaxed">
              {legalModal.content}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

function AppContent() {
  const { t } = useTranslation();
  const { sectionOrder, openLegalModal } = useContent();
  const [showEditor, setShowEditor] = useState(false);

  useEffect(() => {
    applyTheme();

    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'E') {
        setShowEditor(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const sections = {
    hero: <Hero key="hero" />,
    about: <React.Suspense key="about" fallback={<SectionSkeleton />}><About /></React.Suspense>,
    projects: <React.Suspense key="projects" fallback={<SectionSkeleton />}><Projects /></React.Suspense>,
    timeline: <React.Suspense key="timeline" fallback={<SectionSkeleton />}><Timeline /></React.Suspense>,
    contact: <React.Suspense key="contact" fallback={<SectionSkeleton />}><Contact /></React.Suspense>
  };

  return (
    <div className="bg-bg-base min-h-screen text-text-primary selection:bg-accent selection:text-white font-sans">
      <ScrollProgress />

      {showEditor ? (
        <React.Suspense fallback={<SectionSkeleton />}>
          <CMSProjectEditor onClose={() => setShowEditor(false)} />
        </React.Suspense>
      ) : (
        <>
          <Navbar />
          <main>
            {sectionOrder.map(sectionId => sections[sectionId] || null)}
          </main>
          <footer className="py-10 bg-bg-base border-t border-bg-elevated">
            <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-text-secondary text-xs">
              <p>&copy; {new Date().getFullYear()} {t('footer.text')}</p>
              <div className="flex gap-6">
                <button
                  type="button"
                  onClick={() => openLegalModal(t('nav.privacy'), t('legal.privacy'))}
                  className="hover:text-text-primary transition-colors"
                >
                  {t('nav.privacy')}
                </button>
                <button
                  type="button"
                  onClick={() => openLegalModal(t('nav.terms'), t('legal.terms'))}
                  className="hover:text-text-primary transition-colors"
                >
                  {t('nav.terms')}
                </button>
              </div>
            </div>
          </footer>
        </>
      )}

      <LegalModal />
    </div>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <AppContent />
    </ContentProvider>
  );
}
