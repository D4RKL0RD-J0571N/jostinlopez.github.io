import React, { useState } from 'react';
import { Send, Mail, Github, Linkedin, Check, Copy, Download, Eye, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Modal } from './ui/Modal';
import { Toast } from './ui/Toast';
import { useContent } from '../context/ContentContext';
import { APP_CONFIG } from '../config/constants';

function buildMailtoHref(recipient, { name, email, message }) {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nReply Email: ${email}\n\n${message}`);
    return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export default function Contact() {
    const { t } = useTranslation();
    const { globalSettings } = useContent();

    const [copied, setCopied] = useState(false);
    const [activeResume, setActiveResume] = useState(null);
    const [toastMessage, setToastMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const recipientEmail = globalSettings?.email || APP_CONFIG.email;
    const githubUrl = globalSettings?.github || APP_CONFIG.socials.github;
    const linkedinUrl = globalSettings?.linkedin || APP_CONFIG.socials.linkedin;

    const resumeTracks = [
        {
            id: 'software',
            title: t('contact.cvSoftware.title'),
            subtitle: t('contact.cvSoftware.subtitle'),
            url: APP_CONFIG.resumeTracks.softwareAi,
            filename: 'Jostin_Lopez_CV_Software_AI.pdf'
        },
        {
            id: 'operations',
            title: t('contact.cvOperations.title'),
            subtitle: t('contact.cvOperations.subtitle'),
            url: APP_CONFIG.resumeTracks.operationsErp,
            filename: 'Jostin_Lopez_CV_Operations_Automation.pdf'
        }
    ];

    const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(''), 4500);
    };

    const handleCopyEmail = () => {
        navigator.clipboard?.writeText(recipientEmail);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        try {
            if (globalSettings?.formEndpoint) {
                const response = await fetch(globalSettings.formEndpoint, {
                    method: 'POST',
                    body: JSON.stringify(data),
                    headers: { Accept: 'application/json', 'Content-Type': 'application/json' }
                });
                if (!response.ok) {
                    throw new Error('Submission rejected');
                }
                e.target.reset();
                showToast(t('contact.form.sent'));
            } else {
                const mailtoUrl = buildMailtoHref(recipientEmail, data);
                const anchor = document.createElement('a');
                anchor.href = mailtoUrl;
                anchor.style.display = 'none';
                document.body.appendChild(anchor);
                anchor.click();
                document.body.removeChild(anchor);
                e.target.reset();
                showToast(t('contact.form.mailtoLaunched'));
            }
        } catch (error) {
            console.error('Contact submission error:', error);
            showToast(t('contact.form.error'));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-16 md:py-24 bg-bg-base">
            <div className="max-w-5xl mx-auto px-6">
                <div className="max-w-2xl mb-12">
                    <h2
                        className="font-bold tracking-tight text-text-primary mb-3"
                        style={{ fontSize: 'var(--h2)' }}
                    >
                        {t('contact.heading')}
                    </h2>
                    <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                        {t('contact.message')}
                    </p>
                </div>

                <div className="grid md:grid-cols-12 gap-8 items-start">
                    <div className="md:col-span-6 space-y-6">
                        <div className="p-5 rounded-xl bg-bg-surface border border-bg-elevated space-y-3">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="p-2.5 rounded-lg bg-bg-base border border-bg-elevated text-accent shrink-0">
                                        <Mail size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary">
                                            {t('contact.emailLabel')}
                                        </h3>
                                        <a
                                            href={`mailto:${recipientEmail}`}
                                            className="text-sm font-medium text-text-primary hover:text-accent transition-colors break-all block"
                                        >
                                            {recipientEmail}
                                        </a>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    aria-label={t('contact.emailCopy')}
                                    className="px-3 py-1.5 rounded-lg border border-bg-elevated bg-bg-base text-xs text-text-secondary hover:text-text-primary inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 transition-colors"
                                >
                                    {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                                    <span>{copied ? t('contact.emailCopied') : t('contact.emailCopy')}</span>
                                </button>
                            </div>
                        </div>

                        <div className="p-5 rounded-xl bg-bg-surface border border-bg-elevated space-y-4">
                            <div>
                                <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
                                    <FileText size={16} className="text-accent" />
                                    <span>{t('contact.cvHeading')}</span>
                                </h3>
                                <p className="text-xs text-text-secondary mt-1">{t('contact.cvSubtext')}</p>
                            </div>

                            <div className="space-y-3">
                                {resumeTracks.map((track) => (
                                    <div
                                        key={track.id}
                                        className="p-4 rounded-lg bg-bg-base border border-bg-elevated flex flex-col gap-3"
                                    >
                                        <div>
                                            <h4 className="text-sm font-semibold text-text-primary">{track.title}</h4>
                                            <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{track.subtitle}</p>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setActiveResume(track)}
                                                className="px-3 py-1.5 rounded-md border border-bg-elevated bg-bg-surface text-xs font-medium text-text-secondary hover:text-text-primary inline-flex items-center gap-1.5 transition-colors"
                                            >
                                                <Eye size={13} />
                                                <span>{t('contact.cvSoftware.preview')}</span>
                                            </button>
                                            <a
                                                href={track.url}
                                                download={track.filename}
                                                className="px-3 py-1.5 rounded-md bg-accent text-white hover:bg-accent-hover text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                                            >
                                                <Download size={13} />
                                                <span>{t('contact.cvSoftware.download')}</span>
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <a
                                href={githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-ghost gap-2 text-xs px-4 py-2"
                                aria-label="GitHub Profile"
                            >
                                <Github size={16} />
                                <span>GitHub</span>
                            </a>
                            <a
                                href={linkedinUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-ghost gap-2 text-xs px-4 py-2"
                                aria-label="LinkedIn Profile"
                            >
                                <Linkedin size={16} />
                                <span>LinkedIn</span>
                            </a>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="md:col-span-6 space-y-4 bg-bg-surface p-6 rounded-xl border border-bg-elevated"
                    >
                        <h3 className="text-sm font-bold text-text-primary mb-1">
                            {t('contact.form.heading')}
                        </h3>
                        <div className="space-y-1.5">
                            <label htmlFor="name" className="block text-xs font-medium text-text-secondary">
                                {t('contact.form.name')}
                            </label>
                            <input
                                name="name"
                                id="name"
                                type="text"
                                required
                                autoComplete="name"
                                className="w-full bg-bg-base border border-bg-elevated rounded-lg px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
                                placeholder={t('contact.form.namePlaceholder')}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="block text-xs font-medium text-text-secondary">
                                {t('contact.form.email')}
                            </label>
                            <input
                                name="email"
                                id="email"
                                type="email"
                                required
                                autoComplete="email"
                                spellCheck={false}
                                className="w-full bg-bg-base border border-bg-elevated rounded-lg px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
                                placeholder={t('contact.form.emailPlaceholder')}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="message" className="block text-xs font-medium text-text-secondary">
                                {t('contact.form.message')}
                            </label>
                            <textarea
                                name="message"
                                id="message"
                                required
                                rows={4}
                                className="w-full bg-bg-base border border-bg-elevated rounded-lg px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
                                placeholder={t('contact.form.messagePlaceholder')}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            aria-busy={isSubmitting}
                            className="btn-primary w-full gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span>{isSubmitting ? t('contact.form.sending') : t('contact.form.send')}</span>
                            <Send size={15} />
                        </button>
                        {!globalSettings?.formEndpoint && (
                            <p className="text-[11px] text-text-secondary leading-relaxed">
                                {t('contact.form.mailtoHint')}
                            </p>
                        )}
                    </form>
                </div>
            </div>

            <Modal
                isOpen={Boolean(activeResume)}
                onClose={() => setActiveResume(null)}
                title={activeResume?.title || ''}
            >
                {activeResume && (
                    <div className="flex flex-col h-full">
                        <div className="bg-bg-base p-4 border-b border-bg-elevated flex justify-end">
                            <a
                                href={activeResume.url}
                                download={activeResume.filename}
                                className="btn-primary gap-2 text-xs px-4 py-2"
                            >
                                <Download size={15} />
                                <span>{t('contact.cvSoftware.download')}</span>
                            </a>
                        </div>
                        <div className="flex-grow bg-bg-surface flex items-center justify-center p-4">
                            <iframe
                                src={`${activeResume.url}#toolbar=0`}
                                className="w-full h-[70vh] rounded border border-bg-elevated"
                                title={activeResume.title}
                            />
                        </div>
                    </div>
                )}
            </Modal>

            <Toast
                isVisible={Boolean(toastMessage)}
                onClose={() => setToastMessage('')}
                message={toastMessage}
            />
        </section>
    );
}
