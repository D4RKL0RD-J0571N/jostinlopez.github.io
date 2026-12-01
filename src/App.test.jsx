import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import './i18n';
import i18n from './i18n';
import App from './App';
import { getLocalizedField } from './utils/localization';

describe('Portfolio Application & Localization', () => {
    beforeEach(async () => {
        localStorage.clear();
        await i18n.changeLanguage('en');
    });

    it('renders the hero identity and primary actions', () => {
        render(<App />);
        expect(screen.getAllByText('Jostin López').length).toBeGreaterThan(0);
        expect(screen.getByText('Software & Operations Automation Engineer')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Explore Projects/i })).toBeInTheDocument();
    });

    it('toggles cleanly between English and Spanish UI copy', async () => {
        render(<App />);
        const langButtons = screen.getAllByRole('button', { name: /Switch language/i });
        fireEvent.click(langButtons[0]);
        expect(await screen.findByText('Ingeniero de Software y Automatización Operativa')).toBeInTheDocument();
    });

    it('resolves localized record fields with safe English fallback', () => {
        const item = { title: 'English Title', title_es: 'Título en Español', description: 'English Only' };
        expect(getLocalizedField(item, 'title', 'es')).toBe('Título en Español');
        expect(getLocalizedField(item, 'title', 'en')).toBe('English Title');
        expect(getLocalizedField(item, 'description', 'es')).toBe('English Only');
    });
});
