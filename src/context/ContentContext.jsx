import React, { createContext, useContext, useState, useEffect } from 'react';
import initialProjects from '../data/projects.json';
import initialTimeline from '../data/timeline.json';
import initialGallery from '../data/gallery.json';
import { hexToRgbChannels } from '../utils/applyTheme';
import { APP_CONFIG } from '../config/constants';

const ContentContext = createContext();

const CONTENT_SCHEMA_VERSION = '2026-12-01-v3.1';
const DEFAULT_SECTION_ORDER = ['hero', 'about', 'projects', 'timeline', 'contact'];

const DEFAULT_SETTINGS = {
    accentColor: '#3b82f6',
    fontHeading: 'Plus Jakarta Sans',
    fontBody: 'Plus Jakarta Sans',
    formEndpoint: '',
    email: APP_CONFIG.email,
    github: APP_CONFIG.socials.github,
    linkedin: APP_CONFIG.socials.linkedin,
    resumeUrl: APP_CONFIG.resumePath
};

// eslint-disable-next-line react-refresh/only-export-components
export const useContent = () => {
    const context = useContext(ContentContext);
    if (!context) {
        throw new Error('useContent must be used within a ContentProvider');
    }
    return context;
};

export const ContentProvider = ({ children }) => {
    const safeParse = (key, fallback, validator = (val) => val) => {
        try {
            const saved = localStorage.getItem(key);
            if (!saved) return fallback;
            const parsed = JSON.parse(saved);
            return validator(parsed) ? parsed : fallback;
        } catch (e) {
            console.error(`Error parsing ${key} from localStorage:`, e);
            return fallback;
        }
    };

    const [projects, setProjects] = useState(() => {
        if (localStorage.getItem('portfolio_content_version') !== CONTENT_SCHEMA_VERSION) {
            return initialProjects;
        }
        const saved = safeParse('portfolio_projects', initialProjects, Array.isArray);
        const hasV3Anchor = Array.isArray(saved) && saved.some(p => p.id === 'cleardock-3way-reconciliation');
        return hasV3Anchor ? saved : initialProjects;
    });

    const [timeline, setTimeline] = useState(() => {
        const saved = safeParse('portfolio_timeline', initialTimeline, Array.isArray);
        const hasV3Timeline = Array.isArray(saved) && saved.some(t => t.id === 'ekono-inventory-analyst');
        return hasV3Timeline ? saved : initialTimeline;
    });

    const [gallery, setGallery] = useState(() => {
        const saved = safeParse('portfolio_gallery', initialGallery, Array.isArray);
        return Array.isArray(saved) ? saved : initialGallery;
    });

    const [sectionOrder, setSectionOrder] = useState(() => {
        const saved = safeParse('portfolio_section_order', DEFAULT_SECTION_ORDER, Array.isArray);
        const cleaned = saved.filter(section => section !== 'gallery');
        const missing = DEFAULT_SECTION_ORDER.filter(section => !cleaned.includes(section));
        return missing.length > 0 ? DEFAULT_SECTION_ORDER : cleaned;
    });

    const [globalSettings, setGlobalSettings] = useState(() => {
        const saved = safeParse('portfolio_settings', DEFAULT_SETTINGS, (val) => typeof val === 'object' && val !== null);
        // Migrate legacy default accent or placeholder email cleanly
        const migratedEmail = !saved.email || saved.email === 'contact@jostinlopez.com'
            ? DEFAULT_SETTINGS.email
            : saved.email;
        const migratedAccent = saved.accentColor === '#14b8a6'
            ? DEFAULT_SETTINGS.accentColor
            : (saved.accentColor || DEFAULT_SETTINGS.accentColor);
        return {
            ...DEFAULT_SETTINGS,
            ...saved,
            email: migratedEmail,
            accentColor: migratedAccent
        };
    });

    const [legalModal, setLegalModal] = useState({ isOpen: false, title: '', content: '' });

    useEffect(() => {
        localStorage.setItem('portfolio_content_version', CONTENT_SCHEMA_VERSION);
        localStorage.setItem('portfolio_projects', JSON.stringify(projects));
    }, [projects]);

    useEffect(() => {
        localStorage.setItem('portfolio_timeline', JSON.stringify(timeline));
    }, [timeline]);

    useEffect(() => {
        localStorage.setItem('portfolio_gallery', JSON.stringify(gallery));
    }, [gallery]);

    useEffect(() => {
        localStorage.setItem('portfolio_section_order', JSON.stringify(sectionOrder));
    }, [sectionOrder]);

    useEffect(() => {
        localStorage.setItem('portfolio_settings', JSON.stringify(globalSettings));
        if (globalSettings.accentColor) {
            document.documentElement.style.setProperty('--accent-rgb', hexToRgbChannels(globalSettings.accentColor));
        }
    }, [globalSettings]);

    const addProject = (project) => {
        setProjects(prev => [project, ...prev]);
    };

    const updateProject = (id, updatedData) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updatedData } : p));
    };

    const deleteProject = (id) => {
        setProjects(prev => prev.filter(p => String(p.id) !== String(id)));
    };

    const moveProject = (id, direction) => {
        setProjects(prev => {
            const index = prev.findIndex(p => p.id === id);
            if (index < 0) return prev;

            const newProjects = [...prev];
            if (direction === 'up' && index > 0) {
                [newProjects[index - 1], newProjects[index]] = [newProjects[index], newProjects[index - 1]];
            } else if (direction === 'down' && index < newProjects.length - 1) {
                [newProjects[index + 1], newProjects[index]] = [newProjects[index], newProjects[index + 1]];
            }
            return newProjects;
        });
    };

    const moveSection = (sectionId, direction) => {
        setSectionOrder(prev => {
            const index = prev.indexOf(sectionId);
            if (index < 0) return prev;

            const newOrder = [...prev];
            if (direction === 'up' && index > 0) {
                [newOrder[index - 1], newOrder[index]] = [newOrder[index], newOrder[index - 1]];
            } else if (direction === 'down' && index < newOrder.length - 1) {
                [newOrder[index + 1], newOrder[index]] = [newOrder[index], newOrder[index + 1]];
            }
            return newOrder;
        });
    };

    const updateSettings = (newSettings) => {
        setGlobalSettings(prev => ({ ...prev, ...newSettings }));
    };

    const resetData = () => {
        setProjects(initialProjects);
        setTimeline(initialTimeline);
        setGallery(initialGallery);
        setSectionOrder(DEFAULT_SECTION_ORDER);
        setGlobalSettings(DEFAULT_SETTINGS);
        localStorage.removeItem('portfolio_projects');
        localStorage.removeItem('portfolio_timeline');
        localStorage.removeItem('portfolio_gallery');
        localStorage.removeItem('portfolio_section_order');
        localStorage.removeItem('portfolio_settings');
    };

    const openLegalModal = (title, content) => {
        setLegalModal({ isOpen: true, title, content });
    };

    const closeLegalModal = () => {
        setLegalModal(prev => ({ ...prev, isOpen: false }));
    };

    const addTimelineItem = (item) => setTimeline(prev => [item, ...prev]);
    const updateTimelineItem = (id, data) => setTimeline(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
    const deleteTimelineItem = (id) => setTimeline(prev => prev.filter(i => i.id !== id));

    const addGalleryItem = (item) => setGallery(prev => [item, ...prev]);
    const updateGalleryItem = (id, data) => setGallery(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
    const deleteGalleryItem = (id) => setGallery(prev => prev.filter(i => i.id !== id));

    const persistToGitHub = async (password) => {
        const payload = [
            { path: 'src/data/projects.json', content: projects },
            { path: 'src/data/timeline.json', content: timeline },
            { path: 'src/data/gallery.json', content: gallery },
            { path: 'src/data/settings.json', content: globalSettings }
        ];

        try {
            for (const item of payload) {
                const res = await fetch('/api/save-content', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ...item, password })
                });

                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.error || `Failed to save ${item.path}`);
                }
            }
            return { success: true };
        } catch (err) {
            console.error('[ContentContext] Persistence failed:', err);
            return { success: false, error: err.message };
        }
    };

    const value = {
        projects,
        timeline,
        gallery,
        sectionOrder,
        globalSettings,
        legalModal,
        addProject,
        updateProject,
        deleteProject,
        moveProject,
        moveSection,
        updateSettings,
        resetData,
        openLegalModal,
        closeLegalModal,
        addTimelineItem,
        updateTimelineItem,
        deleteTimelineItem,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        persistToGitHub
    };

    return (
        <ContentContext.Provider value={value}>
            {children}
        </ContentContext.Provider>
    );
};
