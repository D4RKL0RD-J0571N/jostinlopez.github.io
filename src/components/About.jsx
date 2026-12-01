import React from 'react';
import { useTranslation } from 'react-i18next';

export default function About() {
    const { t } = useTranslation();
    const groups = t('about.groups', { returnObjects: true });
    const skillGroups = Array.isArray(groups) ? groups : [];

    return (
        <section id="about" className="py-16 md:py-24 border-b border-bg-elevated">
            <div className="max-w-5xl mx-auto px-6">
                <div className="grid md:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <div className="md:col-span-5 space-y-4">
                        <h2
                            className="font-bold tracking-tight text-text-primary"
                            style={{ fontSize: 'var(--h2)' }}
                        >
                            {t('about.heading')}
                        </h2>
                        <p className="text-base font-medium text-text-primary leading-relaxed">
                            {t('about.lead')}
                        </p>
                        <p className="text-sm text-text-secondary leading-relaxed">
                            {t('about.p1')}
                        </p>
                        <p className="text-sm text-text-secondary leading-relaxed">
                            {t('about.p2')}
                        </p>
                    </div>

                    <div className="md:col-span-7">
                        <div className="bg-bg-surface border border-bg-elevated rounded-xl p-6">
                            <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-5">
                                {t('about.stackHeading')}
                            </h3>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {skillGroups.map((group) => (
                                    <div
                                        key={group.title}
                                        className="p-3.5 rounded-lg bg-bg-base border border-bg-elevated"
                                    >
                                        <h4 className="text-xs font-semibold text-text-primary mb-1.5">
                                            {group.title}
                                        </h4>
                                        <p className="text-xs text-text-secondary leading-relaxed">
                                            {group.items}
                                        </p>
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
