import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { useContent } from '../context/ContentContext';
import { APP_CONFIG } from '../config/constants';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { t, i18n } = useTranslation();
    const { globalSettings } = useContent();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 16);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const currentLang = (i18n.language || 'en').slice(0, 2).toLowerCase();

    const toggleLanguage = () => {
        const newLang = currentLang === 'en' ? 'es' : 'en';
        i18n.changeLanguage(newLang);
    };

    const links = [
        { name: t('nav.about'), href: '#about' },
        { name: t('nav.projects'), href: '#projects' },
        { name: t('nav.experience'), href: '#timeline' },
        { name: t('nav.contact'), href: '#contact' }
    ];

    const githubUrl = globalSettings?.github || APP_CONFIG.socials.github;
    const linkedinUrl = globalSettings?.linkedin || APP_CONFIG.socials.linkedin;

    return (
        <header
            className={cn(
                'fixed top-0 w-full z-50 transition-colors duration-200',
                scrolled ? 'bg-bg-base/95 border-b border-bg-elevated' : 'bg-bg-base/80 border-b border-transparent'
            )}
        >
            <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Primary Navigation">
                <a href="#top" className="text-base font-bold tracking-tight text-text-primary hover:text-accent transition-colors">
                    {t('hero.name')}
                </a>

                <div className="hidden md:flex items-center gap-7">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                    <div className="h-4 w-px bg-bg-elevated" aria-hidden="true" />

                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="flex items-center gap-1.5 text-xs font-mono font-medium px-2.5 py-1 rounded-md border border-bg-elevated bg-bg-surface text-text-secondary hover:text-text-primary hover:border-accent/60 transition-colors"
                        aria-label={t('nav.toggleLang')}
                    >
                        <Globe size={14} />
                        <span className="uppercase">{currentLang}</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-text-secondary hover:text-text-primary transition-colors"
                            aria-label="GitHub"
                        >
                            <Github size={18} />
                        </a>
                        <a
                            href={linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-text-secondary hover:text-text-primary transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={18} />
                        </a>
                    </div>
                </div>

                <div className="flex items-center gap-3 md:hidden">
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded border border-bg-elevated bg-bg-surface text-text-secondary"
                        aria-label={t('nav.toggleLang')}
                    >
                        <span className="uppercase">{currentLang}</span>
                    </button>
                    <button
                        type="button"
                        className="text-text-secondary hover:text-text-primary p-1"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-bg-base border-b border-bg-elevated overflow-hidden"
                    >
                        <div className="px-6 py-5 flex flex-col gap-4">
                            {links.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm font-medium text-text-secondary hover:text-text-primary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
