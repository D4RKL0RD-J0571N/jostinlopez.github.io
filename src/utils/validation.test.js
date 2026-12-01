import { describe, it, expect } from 'vitest';
import Ajv from 'ajv';
import { projectSchema, completeConfigSchema, projectsArraySchema, timelineSchema } from './validation';
import actualProjects from '../data/projects.json';
import actualTimeline from '../data/timeline.json';
import actualGallery from '../data/gallery.json';
import jsonSchema from '../config/projects.schema.json';

describe('Validation Schemas', () => {
    it('should validate a valid project', () => {
        const validProject = {
            id: 'test-project',
            title: 'Test Project',
            category: 'Operations & ERP',
            featured: true,
            tags: ['React', 'Vite'],
            description: 'A test project description'
        };
        const result = projectSchema.safeParse(validProject);
        expect(result.success).toBe(true);
    });

    it('should fail on invalid project ID', () => {
        const invalidProject = {
            id: '',
            title: 'Test Project',
            category: 'AI',
            featured: true,
            tags: [],
            description: ''
        };
        const result = projectSchema.safeParse(invalidProject);
        expect(result.success).toBe(false);
    });

    it('should validate all projects in src/data/projects.json with Zod and JSON Schema', () => {
        const zodResult = projectsArraySchema.safeParse(actualProjects);
        expect(zodResult.success).toBe(true);

        const ajv = new Ajv({ allErrors: true });
        const validate = ajv.compile(jsonSchema);
        actualProjects.forEach((project) => {
            const ok = validate(project);
            if (!ok) {
                console.error(project.id, validate.errors);
            }
            expect(ok).toBe(true);
        });
    });

    it('should validate all entries in src/data/timeline.json', () => {
        const result = timelineSchema.safeParse(actualTimeline);
        expect(result.success).toBe(true);
        expect(actualTimeline.length).toBeGreaterThanOrEqual(4);
    });

    it('should validate complete config', () => {
        const validConfig = {
            projects: actualProjects,
            timeline: actualTimeline,
            gallery: actualGallery,
            globalSettings: {
                accentColor: '#3b82f6',
                fontHeading: 'Plus Jakarta Sans',
                fontBody: 'Plus Jakarta Sans',
                formEndpoint: '',
                email: 'jostinlopezsobalbarro@gmail.com'
            },
            sectionOrder: ['hero', 'about', 'projects', 'timeline', 'contact']
        };
        const result = completeConfigSchema.safeParse(validConfig);
        expect(result.success).toBe(true);
    });
});
