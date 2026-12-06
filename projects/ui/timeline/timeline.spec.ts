import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrTimeline, JrTimelineItem } from './timeline';

describe('JrTimeline', () => {
  const figures = [
    { value: '20+', label: 'features' },
    { value: '5', label: 'apps' },
  ];
  const details = { label: 'More', points: ['Deep one', 'Deep two'] };
  const techs = [{ id: 'a', label: 'Angular', icon: 'angular' as const }];

  const mount = (attributes: string): Promise<RenderResult<unknown>> =>
    render(
      `<ol jr-timeline>
        <li jr-timeline-item id="lead" role="Lead" issuer="Bank" date="2022" ${attributes}>
          <div data-slot="logo" class="mark">logo</div>
        </li>
      </ol>`,
      { imports: [JrTimeline, JrTimelineItem], componentProperties: { figures, details, techs } },
    );

  it('should render the list container', async () => {
    const { container } = await mount('');
    expect(container.querySelector('ol')).toHaveClass('jr-timeline');
    expect(container.querySelector('ol > li')).toHaveClass('jr-timeline-item');
  });

  it('should project the logo first, then the card with role, issuer and date', async () => {
    const { container } = await mount('');
    const item = container.querySelector('li')!;
    expect(item.firstElementChild).toHaveClass('mark');
    const card = item.querySelector('article.jr-timeline-item__card')!;
    expect(card).toHaveClass('jr-glass-card', 'jr-glass');
    const role = card.querySelector('h3.jr-timeline-item__role')!;
    expect(role).toHaveAttribute('id', 'timeline-item-title-lead');
    expect(role).toHaveTextContent('Lead');
    expect(card.querySelector('.jr-timeline-item__main > p.jr-timeline-item__issuer')).toHaveTextContent('Bank');
    expect(card.querySelector('.jr-timeline-item__main > p.jr-timeline-item__date')).toHaveTextContent('2022');
  });

  it('should use the solo layout and skip the figures without figures', async () => {
    const { container } = await mount('');
    expect(container.querySelector('li')).toHaveClass('jr-timeline-item--solo');
    expect(container.querySelector('.jr-timeline-item__figures')).toBeNull();
    expect(container.querySelector('.jr-timeline-item__points')).toBeNull();
    expect(container.querySelector('details')).toBeNull();
    expect(container.querySelector('.jr-timeline-item__techs')).toBeNull();
  });

  it('should render the figures as tiles and drop the solo class', async () => {
    const { container } = await mount('[figures]="figures"');
    expect(container.querySelector('li')!.className).toBe('jr-timeline-item');
    const tiles = container.querySelectorAll('ul.jr-timeline-item__figures > li.jr-figure-tile');
    expect(tiles).toHaveLength(2);
    expect(tiles[0]).toHaveTextContent('20+');
    expect(tiles[0]).toHaveTextContent('features');
  });

  it('should render the points, the techs and the details disclosure', async () => {
    const { container } = await mount('[points]="[\'One\', \'Two\']" [details]="details" [techs]="techs"');
    const points = container.querySelectorAll('.jr-timeline-item__main > ul.jr-timeline-item__points > li');
    expect(points).toHaveLength(2);
    expect(points[1]).toHaveClass('jr-timeline-item__point');
    expect(container.querySelector('.jr-timeline-item__techs ul.jr-tech-list--sm')).not.toBeNull();
    const disclosure = container.querySelector('details.jr-timeline-item__details')!;
    expect(disclosure).not.toHaveAttribute('open');
    const summary = disclosure.querySelector('summary.jr-timeline-item__summary')!;
    expect(summary).toHaveTextContent('More');
    expect(summary).toHaveAttribute('aria-describedby', 'timeline-item-title-lead');
    expect(disclosure.querySelectorAll('li.jr-timeline-item__point')).toHaveLength(2);
  });

  it.each([2, 3, 4, 5, 6])('should render level %i as the matching heading', async (level) => {
    const { container } = await mount(`[level]="${level}"`);
    const headings = container.querySelectorAll('h2, h3, h4, h5, h6');
    expect(headings).toHaveLength(1);
    expect(headings[0]!.localName).toBe(`h${level}`);
  });

  it('should not leak the id onto the host', async () => {
    const { container } = await mount('');
    const host = container.querySelector('li')!;
    expect(host).not.toHaveAttribute('id');
    expect(host).not.toHaveAttribute('role');
  });

  it('should throw without the required id', async () => {
    await expect(
      render('<li jr-timeline-item role="R" issuer="I" date="D"></li>', { imports: [JrTimelineItem] }),
    ).rejects.toThrow(/NG0950/);
  });
});
