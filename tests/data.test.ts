import { describe, expect, it } from 'vitest';
import { jobs, projects, skills } from '../src/data/projects';

describe('données du portfolio', () => {
  it('contient tous les projets présentés', () => {
    expect(projects.map((p) => p.id)).toHaveLength(8);
  });
  it('a un identifiant unique par projet', () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });
  it('liste les quatre postes du CV', () => {
    expect(jobs).toHaveLength(4);
  });
  it('a des compétences non vides', () => {
    for (const s of skills) expect(Object.values(s).flat().length).toBeGreaterThan(0);
  });
});
