import { describe, expect, it } from 'vitest';
import { jobs, projects, skills } from '../src/data/projects';

describe('données du portfolio', () => {
  it('contient les deux projets du CV', () => {
    expect(projects.map((p) => p.id)).toHaveLength(2);
  });
  it('liste les quatre postes du CV', () => {
    expect(jobs).toHaveLength(4);
  });
  it('a des compétences non vides', () => {
    for (const s of skills) expect(Object.values(s).flat().length).toBeGreaterThan(0);
  });
});
