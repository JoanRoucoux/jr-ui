import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { type JrSkillRow, JrSkillRows } from './skill-rows';

describe('JrSkillRows', () => {
  const rows: JrSkillRow[] = [
    {
      id: 'front',
      label: 'Front',
      techs: [
        { id: 'a', label: 'Angular', icon: 'angular', core: true },
        { id: 'b', label: 'Scrum' },
      ],
    },
    { id: 'back', label: 'Back', techs: [] },
  ];

  const mount = (level?: number): Promise<RenderResult<unknown>> =>
    render(`<jr-skill-rows [rows]="rows" ${level ? `[level]="${level}"` : ''} />`, {
      imports: [JrSkillRows],
      componentProperties: { rows },
    });

  it('should render a rows glass card with one row per family', async () => {
    const { container } = await mount();
    const card = container.querySelector('div.jr-skill-rows')!;
    expect(card).toHaveClass('jr-glass-card', 'jr-glass-card--rows', 'jr-glass');
    const items = card.querySelectorAll('ul.jr-skill-rows__list > li.jr-skill-rows__row');
    expect(items).toHaveLength(2);
    expect(items[0]!.querySelector('h3.jr-skill-rows__label')).toHaveTextContent('Front');
  });

  it('should ring the core techs through the tech list', async () => {
    const { container } = await mount();
    const list = container.querySelector('li.jr-skill-rows__row ul.jr-tech-list')!;
    expect(list).not.toHaveClass('jr-tech-list--sm');
    expect(list.querySelectorAll('.jr-tech-badge--core')).toHaveLength(1);
  });

  it.each([2, 3, 4, 5, 6])('should render level %i as the matching heading', async (level) => {
    const { container } = await mount(level);
    const headings = container.querySelectorAll('h2, h3, h4, h5, h6');
    expect(headings).toHaveLength(2);
    expect(headings[0]!.localName).toBe(`h${level}`);
  });

  it('should throw without the required rows', async () => {
    await expect(render('<jr-skill-rows />', { imports: [JrSkillRows] })).rejects.toThrow(/NG0950/);
  });
});
