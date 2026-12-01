import React from 'react';
import { useTranslation } from 'react-i18next';
import { useContent } from '../context/ContentContext';
import { getLocalizedField } from '../utils/localization';

export default function Timeline() {
    const { t, i18n } = useTranslation();
    const { timeline } = useContent();
    const educationList = t('experience.education', { returnObjects: true });
    const languageList = t('experience.languages', { returnObjects: true });

    return (
        <section id="timeline" className="py-16 md:py-24 border-b border-bg-elevated">
            <div className="max-w-5xl mx-auto px-6">
                <div className="max-w-2xl mb-12">
                    <h2
                        className="font-bold tracking-tight text-text-primary mb-3"
                        style={{ fontSize: 'var(--h2)' }}
                    >
                        {t('experience.heading')}
                    </h2>
                    <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                        {t('experience.subtitle')}
                    </p>
                </div>

                <div className="space-y-12">
                    <div>
                        <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-6">
                            {t('experience.workHeading')}
                        </h3>
                        <div className="space-y-4">
                            {timeline.map((role) => {
                                const period = getLocalizedField(role, 'period', i18n.language);
                                const title = getLocalizedField(role, 'title', i18n.language);
                                const description = getLocalizedField(role, 'description', i18n.language);
                                const highlights = getLocalizedField(role, 'highlights', i18n.language);

                                return (
                                    <article
                                        key={role.id}
                                        className="p-6 rounded-xl bg-bg-surface border border-bg-elevated"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                                            <div>
                                                <h4 className="text-lg font-bold text-text-primary">
                                                    {title}
                                                </h4>
                                                {(role.company || role.location) && (
                                                    <p className="text-sm font-medium text-accent">
                                                        {[role.company, role.location].filter(Boolean).join(' · ')}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {role.isCurrent && (
                                                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/30">
                                                        {t('experience.currentBadge')}
                                                    </span>
                                                )}
                                                <time className="text-xs font-mono text-text-secondary">
                                                    {period}
                                                </time>
                                            </div>
                                        </div>

                                        <p className="text-sm text-text-secondary leading-relaxed mb-3">
                                            {description}
                                        </p>

                                        {Array.isArray(highlights) && highlights.length > 0 && (
                                            <ul className="space-y-1.5 pt-3 border-t border-bg-elevated">
                                                {highlights.map((item) => (
                                                    <li key={item} className="text-xs text-text-secondary leading-relaxed flex gap-2">
                                                        <span className="text-accent select-none">•</span>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-12 gap-6">
                        <div className="md:col-span-8 p-6 rounded-xl bg-bg-surface border border-bg-elevated">
                            <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-4">
                                {t('experience.educationHeading')}
                            </h3>
                            <div className="space-y-4">
                                {Array.isArray(educationList) && educationList.map((edu) => (
                                    <div key={edu.title} className="pb-4 last:pb-0 border-b last:border-b-0 border-bg-elevated">
                                        <h4 className="text-sm font-bold text-text-primary">{edu.title}</h4>
                                        <p className="text-xs font-medium text-accent mb-1">{edu.institution}</p>
                                        <p className="text-xs text-text-secondary leading-relaxed">{edu.detail}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="md:col-span-4 p-6 rounded-xl bg-bg-surface border border-bg-elevated">
                            <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-4">
                                {t('experience.languagesHeading')}
                            </h3>
                            <div className="space-y-4">
                                {Array.isArray(languageList) && languageList.map((lang) => (
                                    <div key={lang.name}>
                                        <h4 className="text-sm font-bold text-text-primary">{lang.name}</h4>
                                        <p className="text-xs text-text-secondary leading-relaxed mt-0.5">{lang.level}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
