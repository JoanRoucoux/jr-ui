import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrTechList, type JrTechListItem } from './tech-list';

describe('JrTechList', () => {
  const items: JrTechListItem[] = [
    { id: 'a', label: 'Angular', icon: 'angular', core: true },
    { id: 'b', label: 'Scrum' },
  ];

  const mount = (template: string): Promise<RenderResult<unknown>> =>
    render(template, { imports: [JrTechList], componentProperties: { items } });

  it('should render a ul of li wrapping tech badges', async () => {
    const { container } = await mount('<ul jr-tech-list [items]="items"></ul>');
    const list = container.querySelector('ul')!;
    expect(list.className).toBe('jr-tech-list');
    const rows = list.querySelectorAll('li.jr-tech-list__item');
    expect(rows).toHaveLength(2);
    expect(rows[0]!.querySelector('span.jr-tech-badge')).toHaveTextContent('Angular');
    expect(rows[0]!.querySelector('img')).not.toBeNull();
    expect(rows[1]!.querySelector('span')).toHaveClass('jr-tech-badge--plain');
  });

  it('should ignore core unless markCore is set', async () => {
    const { container } = await mount('<ul jr-tech-list [items]="items"></ul>');
    expect(container.querySelector('.jr-tech-badge--core')).toBeNull();
  });

  it('should ring core items with markCore', async () => {
    const { container } = await mount('<ul jr-tech-list [items]="items" [markCore]="true"></ul>');
    expect(container.querySelectorAll('.jr-tech-badge--core')).toHaveLength(1);
  });

  it('should pass the sm size to the list and every badge', async () => {
    const { container } = await mount('<ul jr-tech-list [items]="items" size="sm"></ul>');
    expect(container.querySelector('ul')!.className).toBe('jr-tech-list jr-tech-list--sm');
    expect(container.querySelectorAll('.jr-tech-badge--sm')).toHaveLength(2);
  });

  it('should throw without the required items input', async () => {
    await expect(render('<ul jr-tech-list></ul>', { imports: [JrTechList] })).rejects.toThrow(/NG0950/);
  });

  it('should read the bare markCore attribute as true', async () => {
    const { container } = await mount('<ul jr-tech-list [items]="items" markCore></ul>');
    expect(container.querySelector('.jr-tech-badge--core')).not.toBeNull();
  });
});
