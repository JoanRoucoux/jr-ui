import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrHeroIntro } from './hero-intro';

describe('JrHeroIntro', () => {
  const badge = { status: 'available' as const, label: 'Open to work' };

  const mount = (attributes = ''): Promise<RenderResult<unknown>> =>
    render(
      `<div jr-hero-intro name="Ada Lovelace" role="Engineer" pitch="A pitch" ${attributes}>
        <ng-container ngProjectAs="[data-slot=actions]"><a href="#one">One</a><a href="#two">Two</a></ng-container>
      </div>`,
      { imports: [JrHeroIntro], componentProperties: { badge } },
    );

  it('should render the name, role, pitch and the projected actions', async () => {
    const { container } = await mount();
    const root = container.querySelector('div')!;
    expect(root).toHaveClass('jr-hero-intro');
    expect(root).not.toHaveAttribute('role');
    expect(root.querySelector('h1.jr-hero-intro__name')).toHaveTextContent('Ada Lovelace');
    expect(root.querySelector('p.jr-hero-intro__role')).toHaveTextContent('Engineer');
    expect(root.querySelector('p.jr-hero-intro__pitch')).toHaveTextContent('A pitch');
    const actions = root.querySelector('p.jr-hero-intro__actions')!;
    expect(actions.querySelectorAll('a')).toHaveLength(2);
  });

  it('should start with the name when there is no badge', async () => {
    const { container } = await mount();
    expect(container.querySelector('.jr-badge')).toBeNull();
    expect(container.querySelector('div')!.firstElementChild).toHaveClass('jr-hero-intro__name');
  });

  it('should render the badge first with its status and label', async () => {
    const { container } = await mount('[badge]="badge"');
    const first = container.querySelector('div')!.firstElementChild!;
    expect(first.localName).toBe('p');
    expect(first).toHaveClass('jr-badge', 'jr-glass-dark');
    expect(first).toHaveAttribute('data-status', 'available');
    expect(first).toHaveTextContent('Open to work');
    expect(container.querySelector('div')!.children).toHaveLength(5);
  });

  it('should expose the children the entrance animation targets', async () => {
    const { container } = await mount('[badge]="badge"');
    const children = Array.from(container.querySelector('div')!.children);
    expect(children.map((child) => child.className.split(' ')[0])).toEqual([
      'jr-badge',
      'jr-hero-intro__name',
      'jr-hero-intro__role',
      'jr-hero-intro__pitch',
      'jr-hero-intro__actions',
    ]);
    expect(container.querySelector('div')).toHaveClass('jr-hero-intro');
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<div jr-hero-intro></div>', { imports: [JrHeroIntro] })).rejects.toThrow(/NG0950/);
  });
});
