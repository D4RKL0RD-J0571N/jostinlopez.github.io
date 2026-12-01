import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card } from './ui/Card';
import { useContent } from '../context/ContentContext';
import { getLocalizedField } from '../utils/localization';
import ProjectDetailModal from './ProjectDetailModal';

const CATEGORY_TABS = [
    { id: 'All', labelKey: 'projects.categories.all' },
    { id: 'Operations & ERP', labelKey: 'projects.categories.operations' },
    { id: 'Applied AI & Tooling', labelKey: 'projects.categories.ai' },
    { id: 'Full-Stack & Desktop', labelKey: 'projects.categories.fullstack' }
];

function getCategoryLabel(category, t) {
    const match = CATEGORY_TABS.find((tab) => tab.id === category);
    return match ? t(match.labelKey) : category;
}

function FeaturedProjectCard({ project, onSelect }) {
    const { t, i18n } = useTranslation();
    const title = getLocalizedField(project, 'title', i18n.language);
    const description = getLocalizedField(project, 'description', i18n.language);
    const metrics = getLocalizedField(project, 'metrics', i18n.language);
    const contextBadge = getLocalizedField(project, 'contextBadge', i18n.language);

    return (
        <Card
            onClick={() => onSelect(project)}
            aria-label={title}
            className="group flex flex-col overflow-hidden h-full"
        >
            <div className="aspect-video overflow-hidden bg-bg-base border-b border-bg-elevated relative">
                <img
                    src={project.thumbnail || '/assets/project-placeholder.svg'}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/assets/project-placeholder.svg';
                    }}
                />
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono text-accent uppercase tracking-wider">
                        {getCategoryLabel(project.category, t)}
                    </span>
                    {contextBadge && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-bg-base border border-bg-elevated text-text-secondary">
                            {contextBadge}
                        </span>
                    )}
                </div>

                <h3 className="text-lg font-bold text-text-primary group-hover:text-accent transition-colors mb-2">
                    {title}
                </h3>

                <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">
                    {description}
                </p>

                {Array.isArray(metrics) && metrics.length > 0 && (
                    <ul className="space-y-1.5 mb-5 pt-3 border-t border-bg-elevated">
                        {metrics.slice(0, 2).map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-text-secondary">
                                <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
                    {Array.isArray(project.tags) && project.tags.slice(0, 4).map((tag) => (
                        <span
                            key={tag}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-bg-base border border-bg-elevated text-text-secondary"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="text-xs font-semibold text-accent inline-flex items-center gap-1">
                    <span>{t('projects.details')}</span>
                    <ArrowUpRight size={14} />
                </div>
            </div>
        </Card>
    );
}

function SecondaryProjectRow({ project, onSelect }) {
    const { t, i18n } = useTranslation();
    const title = getLocalizedField(project, 'title', i18n.language);
    const description = getLocalizedField(project, 'description', i18n.language);
    const contextBadge = getLocalizedField(project, 'contextBadge', i18n.language);

    return (
        <Card
            onClick={() => onSelect(project)}
            aria-label={title}
            className="p-5 flex flex-col justify-between gap-3 h-full"
        >
            <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono text-accent uppercase tracking-wider">
                        {getCategoryLabel(project.category, t)}
                    </span>
                    {contextBadge && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-bg-base border border-bg-elevated text-text-secondary">
                            {contextBadge}
                        </span>
                    )}
                </div>
                <h4 className="text-base font-bold text-text-primary mb-1.5">{title}</h4>
                <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">{description}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-bg-elevated">
                <div className="flex flex-wrap gap-1.5">
                    {Array.isArray(project.tags) && project.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-bg-base border border-bg-elevated text-text-secondary"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <span className="text-xs font-semibold text-accent inline-flex items-center gap-1">
                    {t('projects.details')}
                    <ArrowUpRight size={13} />
                </span>
            </div>
        </Card>
    );
}

export default function Projects() {
    const { projects } = useContent();
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeCategory, setActiveCategory] = useState('All');
    const { t } = useTranslation();

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    const featured = filteredProjects.filter((p) => p.featured);
    const others = filteredProjects.filter((p) => !p.featured);

    return (
        <section id="projects" className="py-16 md:py-24 border-b border-bg-elevated">
            <div className="max-w-5xl mx-auto px-6">
                <div className="max-w-2xl mb-10">
                    <h2
                        className="font-bold tracking-tight text-text-primary mb-3"
                        style={{ fontSize: 'var(--h2)' }}
                    >
                        {t('projects.heading')}
                    </h2>
                    <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                        {t('projects.subtitle')}
                    </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-10" role="tablist">
                    {CATEGORY_TABS.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => setActiveCategory(cat.id)}
                            role="tab"
                            aria-selected={activeCategory === cat.id}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                                activeCategory === cat.id
                                    ? 'bg-accent text-white border-accent'
                                    : 'bg-bg-surface text-text-secondary border-bg-elevated hover:text-text-primary'
                            }`}
                        >
                            {t(cat.labelKey)}
                        </button>
                    ))}
                </div>

                {featured.length > 0 && (
                    <div
                        className={`grid gap-6 ${
                            featured.length === 1
                                ? 'grid-cols-1 max-w-2xl'
                                : featured.length === 2
                                    ? 'md:grid-cols-2'
                                    : 'md:grid-cols-2 lg:grid-cols-3'
                        }`}
                    >
                        {featured.map((project) => (
                            <FeaturedProjectCard
                                key={project.id}
                                project={project}
                                onSelect={setSelectedProject}
                            />
                        ))}
                    </div>
                )}

                {others.length > 0 && (
                    <div className="mt-14">
                        <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-5">
                            {t('projects.additionalHeading')}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {others.map((project) => (
                                <SecondaryProjectRow
                                    key={project.id}
                                    project={project}
                                    onSelect={setSelectedProject}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <ProjectDetailModal
                key={selectedProject?.id || 'closed'}
                project={selectedProject}
                categoryLabel={selectedProject ? getCategoryLabel(selectedProject.category, t) : ''}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}
