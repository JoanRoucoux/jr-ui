import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrArticleList, type JrArticleListItem } from './article-list';

describe('JrArticleList', () => {
  const items: JrArticleListItem[] = [
    {
      id: 'one',
      date: 'January 2025',
      title: 'First',
      href: 'https://example.com/one',
      techs: [{ id: 'a', label: 'Angular', icon: 'angular' }],
    },
    { id: 'two', date: 'March 2024', title: 'Second', href: 'https://example.com/two', techs: [] },
  ];

  const mount = (level?: number): Promise<RenderResult<unknown>> =>
    render(
      `<jr-article-list readLabel="Read" newTabLabel="(new tab)" [items]="items" ${level ? `[level]="${level}"` : ''} />`,
      { imports: [JrArticleList], componentProperties: { items } },
    );

  it('should render a rows glass card with one item per article', async () => {
    const { container } = await mount();
    const card = container.querySelector('div.jr-article-list')!;
    expect(card).toHaveClass('jr-glass-card', 'jr-glass-card--rows', 'jr-glass');
    const rows = card.querySelectorAll('ul.jr-article-list__list > li.jr-article-list__item');
    expect(rows).toHaveLength(2);
    expect(rows[0]!.querySelector('.jr-article-list__date')).toHaveTextContent('January 2025');
    expect(rows[0]!.querySelector('.jr-article-list__techs ul.jr-tech-list--sm')).not.toBeNull();
  });

  it('should render the title link with the hidden new tab text', async () => {
    const { container } = await mount();
    const title = container.querySelector('h3.jr-article-list__title')!;
    expect(title).toHaveAttribute('id', 'article-title-one');
    const link = title.querySelector('a.jr-article-list__link')!;
    expect(link).toHaveAttribute('href', 'https://example.com/one');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
    expect(link).toHaveTextContent('First');
    expect(link.querySelector('.jr-article-list__sr')).toHaveTextContent('(new tab)');
  });

  it('should render the read link described by the title', async () => {
    const { container } = await mount();
    const read = container.querySelector('li > a.jr-text-link')!;
    expect(read).toHaveTextContent('Read');
    expect(read).toHaveAttribute('aria-describedby', 'article-title-one');
    expect(read).toHaveAttribute('target', '_blank');
    expect(read.querySelector('.jr-external-icon__label')).toHaveTextContent('(new tab)');
  });

  it.each([2, 3, 4, 5, 6])('should render level %i as the matching heading', async (level) => {
    const { container } = await mount(level);
    const headings = container.querySelectorAll('h2, h3, h4, h5, h6');
    expect(headings).toHaveLength(2);
    expect(headings[0]!.localName).toBe(`h${level}`);
    expect(headings[0]).toHaveClass('jr-article-list__title');
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<jr-article-list />', { imports: [JrArticleList] })).rejects.toThrow(/NG0950/);
  });
});
