import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrProjectCard } from './project-card';

describe('JrProjectCard', () => {
  const techs = [{ id: 'a', label: 'Angular', icon: 'angular' as const }];
  const links = [
    { label: 'Code', href: 'https://example.com', external: true },
    { label: 'Docs', href: '#docs', describedBy: 'mine' },
  ];

  const mount = (level?: number): Promise<RenderResult<unknown>> =>
    render(
      `<jr-project-card id="alpha" title="Alpha" description="About" newTabLabel="(new tab)" [techs]="techs" [links]="links" ${level ? `[level]="${level}"` : ''} />`,
      { imports: [JrProjectCard], componentProperties: { techs, links } },
    );

  it('should render an article card with title, description, techs and links', async () => {
    const { container } = await mount();
    const card = container.querySelector('article')!;
    expect(card).toHaveClass('jr-project-card', 'jr-glass-card', 'jr-glass');
    const title = card.querySelector('h3')!;
    expect(title).toHaveClass('jr-project-card__title');
    expect(title).toHaveAttribute('id', 'project-title-alpha');
    expect(title).toHaveTextContent('Alpha');
    expect(card.querySelector('p.jr-project-card__description')).toHaveTextContent('About');
    expect(card.querySelector('.jr-project-card__techs ul.jr-tech-list--sm')).not.toBeNull();
    expect(card.querySelector('p.jr-link-row')).not.toBeNull();
  });

  it('should describe each link by the title unless it brings its own', async () => {
    const { container } = await mount();
    const [code, docs] = Array.from(container.querySelectorAll('a'));
    expect(code).toHaveAttribute('aria-describedby', 'project-title-alpha');
    expect(docs).toHaveAttribute('aria-describedby', 'mine');
    expect(code!.querySelector('.jr-external-icon__label')).toHaveTextContent('(new tab)');
  });

  it.each([2, 3, 4, 5, 6])('should render level %i as the matching heading', async (level) => {
    const { container } = await mount(level);
    const headings = container.querySelectorAll('h2, h3, h4, h5, h6');
    expect(headings).toHaveLength(1);
    expect(headings[0]!.localName).toBe(`h${level}`);
    expect(headings[0]).toHaveClass('jr-project-card__title');
  });

  it('should not leak id or title onto the host', async () => {
    const { container } = await mount();
    const host = container.querySelector('jr-project-card')!;
    expect(host).not.toHaveAttribute('id');
    expect(host).not.toHaveAttribute('title');
    expect((host as HTMLElement).style.display).toBe('contents');
  });

  it('should throw without the required id', async () => {
    await expect(
      render('<jr-project-card title="A" description="B" [techs]="[]" [links]="[]" />', {
        imports: [JrProjectCard],
      }),
    ).rejects.toThrow(/NG0950/);
  });

  it('should not make the title focusable by default', async () => {
    const { container } = await mount();
    expect(container.querySelector('h3')).not.toHaveAttribute('tabindex');
  });

  it('should make the title programmatically focusable and focus it on demand', async () => {
    const { container, fixture } = await render(
      `<jr-project-card #card id="alpha" title="Alpha" description="About" focusableTitle [techs]="techs" [links]="links" level="4" />`,
      { imports: [JrProjectCard], componentProperties: { techs, links } },
    );
    const title = container.querySelector('h4')!;
    expect(title).toHaveAttribute('tabindex', '-1');
    expect(title).toHaveAttribute('id', 'project-title-alpha');
    const card = fixture.debugElement.children[0]!.componentInstance as JrProjectCard;
    card.focusTitle();
    expect(document.activeElement).toBe(title);
  });

  it('should ignore focusTitle when the title is not focusable', async () => {
    const { container, fixture } = await mount();
    const card = fixture.debugElement.children[0]!.componentInstance as JrProjectCard;
    card.focusTitle();
    expect(document.activeElement).not.toBe(container.querySelector('h3'));
  });
});
