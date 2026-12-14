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
        expect(screen.getByText('Software Developer · Full-Stack, .NET & Applied AI')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Explore Projects/i })).toBeInTheDocument();
    });

    it('toggles cleanly between English and Spanish UI copy', async () => {
        render(<App />);
        const langButtons = screen.getAllByRole('button', { name: /Switch language/i });
        fireEvent.click(langButtons[0]);
        expect(await screen.findByText('Desarrollador de Software · Full-Stack, .NET e IA Aplicada')).toBeInTheDocument();
    });

    it('renders the three curated flagship projects even when stale pre-v3.1 storage exists', async () => {
        localStorage.setItem('portfolio_projects', JSON.stringify([
            { id: 'cleardock-3way-reconciliation', featured: true, title: 'Stale', description: 'Stale', category: 'Operations & ERP', tags: [] },
            { id: 'opsflow-360', featured: true, title: 'Stale OpsFlow', description: 'Stale', category: 'Operations & ERP', tags: [] }
        ]));
        render(<App />);
        expect(await screen.findByText('ClearDock — 3-Way Inventory Reconciliation Suite')).toBeInTheDocument();
        expect(screen.getByText('Mod Localization Workbench — Binary & HITL IDE')).toBeInTheDocument();
        expect(screen.getByText('Lumina — Context-Aware AI Compliance Engine')).toBeInTheDocument();
        expect(screen.queryByText('Stale OpsFlow')).not.toBeInTheDocument();
        expect(localStorage.getItem('portfolio_content_version')).toBe('2026-12-01-v3.1');
    });

    it('resolves localized record fields with safe English fallback', () => {
        const item = { title: 'English Title', title_es: 'Título en Español', description: 'English Only' };
        expect(getLocalizedField(item, 'title', 'es')).toBe('Título en Español');
        expect(getLocalizedField(item, 'title', 'en')).toBe('English Title');
        expect(getLocalizedField(item, 'description', 'es')).toBe('English Only');
    });
});
