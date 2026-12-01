import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Tag, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getLocalizedField } from '../utils/localization';

/**
 * Accessible modal displaying full architecture details, screenshots, and links for a selected project.
 */
export default function ProjectDetailModal({ project, categoryLabel, onClose }) {
    const { t, i18n } = useTranslation();
    const [activeView, setActiveView] = useState('primary');

    useEffect(() => {
        if (!project) return undefined;
        const originalOverflow = window.getComputedStyle(document.body).overflow;
        document.body.style.overflow = 'hidden';

        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);

        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener('keydown', handleEsc);
        };
    }, [project, onClose]);

    if (!project) return null;

    const title = getLocalizedField(project, 'title', i18n.language);
    const description = getLocalizedField(project, 'long_description', i18n.language)
        || getLocalizedField(project, 'description', i18n.language);
    const metrics = getLocalizedField(project, 'metrics', i18n.language);
    const contextBadge = getLocalizedField(project, 'contextBadge', i18n.language);
    const activeImage = activeView === 'secondary' && project.secondaryImage
        ? project.secondaryImage
        : (project.thumbnail || '/assets/project-placeholder.svg');

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-bg-base/85"
                />

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="project-modal-title"
                    className="relative w-full max-w-4xl bg-bg-surface border border-bg-elevated rounded-xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
                >
                    <div className="flex items-start justify-between gap-4 p-6 border-b border-bg-elevated">
                        <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                <span className="text-xs font-mono text-accent uppercase tracking-wider">
                                    {categoryLabel}
                                </span>
                                {contextBadge && (
                                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-bg-base border border-bg-elevated text-text-secondary">
                                        {contextBadge}
                                    </span>
                                )}
                            </div>
                            <h3 id="project-modal-title" className="text-xl md:text-2xl font-bold text-text-primary">
                                {title}
                            </h3>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                            aria-label={t('projects.modal.close')}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="overflow-y-auto p-6 space-y-6">
                        <div className="space-y-3">
                            <div className="aspect-video w-full rounded-lg overflow-hidden border border-bg-elevated bg-bg-base">
                                <img
                                    src={activeImage}
                                    alt={title}
                                    className="w-full h-full object-cover object-top"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = '/assets/project-placeholder.svg';
                                    }}
                                />
                            </div>
                            {project.secondaryImage && (
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setActiveView('primary')}
                                        className={`px-3 py-1 rounded text-xs font-mono border transition-colors ${
                                            activeView === 'primary'
                                                ? 'border-accent text-accent bg-accent/10'
                                                : 'border-bg-elevated text-text-secondary hover:text-text-primary'
                                        }`}
                                    >
                                        {t('projects.previewPrimary')}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveView('secondary')}
                                        className={`px-3 py-1 rounded text-xs font-mono border transition-colors ${
                                            activeView === 'secondary'
                                                ? 'border-accent text-accent bg-accent/10'
                                                : 'border-bg-elevated text-text-secondary hover:text-text-primary'
                                        }`}
                                    >
                                        {t('projects.previewSecondary')}
                                    </button>
                                </div>
                            )}
                        </div>

                        <p className="text-sm md:text-base text-text-primary/90 leading-relaxed">
                            {description}
                        </p>

                        {Array.isArray(metrics) && metrics.length > 0 && (
                            <div>
                                <h4 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-3">
                                    {t('projects.metrics')}
                                </h4>
                                <div className="grid sm:grid-cols-2 gap-2.5">
                                    {metrics.map((metric) => (
                                        <div
                                            key={metric}
                                            className="flex items-start gap-2 text-xs text-text-secondary bg-bg-base p-3 rounded-lg border border-bg-elevated"
                                        >
                                            <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                                            <span>{metric}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div>
                            <h4 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-3">
                                {t('projects.modal.techStack')}
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {Array.isArray(project.tags) && project.tags.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs font-mono px-2.5 py-1 rounded bg-bg-base border border-bg-elevated text-text-secondary"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-6 border-t border-bg-elevated bg-bg-base/50 flex flex-wrap gap-3">
                        {project.links?.repo && (
                            <a
                                href={project.links.repo}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-ghost gap-2"
                            >
                                <Github size={16} />
                                <span>{t('projects.viewCode')}</span>
                            </a>
                        )}
                        {project.links?.release && (
                            <a
                                href={project.links.release}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-ghost gap-2"
                            >
                                <Tag size={16} />
                                <span>{t('projects.viewRelease')}</span>
                            </a>
                        )}
                        {project.links?.demo && (
                            <a
                                href={project.links.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-primary gap-2"
                            >
                                <ExternalLink size={16} />
                                <span>{t('projects.modal.liveDemo')}</span>
                            </a>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
