import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, Github, Linkedin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useContent } from '../context/ContentContext';
import { APP_CONFIG } from '../config/constants';

export default function Hero() {
    const { t } = useTranslation();
    const { globalSettings } = useContent();

    const githubUrl = globalSettings?.github || APP_CONFIG.socials.github;
    const linkedinUrl = globalSettings?.linkedin || APP_CONFIG.socials.linkedin;

    return (
        <section id="top" className="pt-32 pb-20 md:pt-40 md:pb-24 border-b border-bg-elevated">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="max-w-3xl"
                >
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary mb-6">
                        <MapPin size={14} className="text-accent shrink-0" />
                        <span>{t('hero.location')}</span>
                    </div>

                    <h1
                        className="font-extrabold tracking-tight text-text-primary leading-tight mb-3"
                        style={{ fontSize: 'var(--h1)' }}
                    >
                        {t('hero.name')}
                    </h1>

                    <p className="text-lg md:text-xl font-semibold text-accent mb-5">
                        {t('hero.role')}
                    </p>

                    <p className="text-xl md:text-2xl font-medium text-text-primary leading-snug mb-4">
                        {t('hero.headline')}
                    </p>

                    <p className="text-base text-text-secondary leading-relaxed mb-8 max-w-2xl">
                        {t('hero.subtitle')}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mb-10">
                        <a href="#projects" className="btn-primary gap-2">
                            <span>{t('hero.ctaPrimary')}</span>
                            <ArrowRight size={16} />
                        </a>
                        <a href="#contact" className="btn-ghost gap-2">
                            <Download size={16} />
                            <span>{t('hero.ctaSecondary')}</span>
                        </a>
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
                        >
                            <Github size={16} />
                            <span>GitHub</span>
                        </a>
                        <a
                            href={linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
                        >
                            <Linkedin size={16} />
                            <span>LinkedIn</span>
                        </a>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-6 border-t border-bg-elevated">
                        <span className="text-xs font-mono px-3 py-1.5 rounded-md bg-bg-surface border border-bg-elevated text-text-secondary">
                            {t('hero.highlights.stack')}
                        </span>
                        <span className="text-xs font-mono px-3 py-1.5 rounded-md bg-bg-surface border border-bg-elevated text-text-secondary">
                            {t('hero.highlights.domain')}
                        </span>
                        <span className="text-xs font-mono px-3 py-1.5 rounded-md bg-bg-surface border border-bg-elevated text-text-secondary">
                            {t('hero.highlights.ai')}
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
