import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JR_TECH_ICONS, JrTechBadge } from './index';

describe('JrTechBadge', () => {
  const mount = (template: string): Promise<RenderResult<unknown>> => render(template, { imports: [JrTechBadge] });

  it('should render an icon badge with the untouched data uri', async () => {
    const { container } = await mount('<span jr-tech-badge icon="angular">Angular</span>');
    const badge = container.querySelector('span')!;
    const img = badge.querySelector('img')!;
    expect(badge.className).toBe('jr-tech-badge');
    expect(img).toHaveClass('jr-tech-badge__icon');
    expect(img).toHaveAttribute('alt', '');
    expect(img).toHaveAttribute('height', '17');
    expect(img).toHaveAttribute('width', '17');
    expect(img.getAttribute('src')).toBe(JR_TECH_ICONS.angular);
    expect(img.getAttribute('src')).not.toContain('unsafe:');
    expect(badge).toHaveTextContent('Angular');
  });

  it('should render every icon without sanitizing it', async () => {
    const { container } = await render('@for (key of keys; track key) { <span jr-tech-badge [icon]="key">x</span> }', {
      imports: [JrTechBadge],
      componentProperties: { keys: Object.keys(JR_TECH_ICONS) },
    });
    const sources = Array.from(container.querySelectorAll('img')).map((img) => img.getAttribute('src'));
    expect(sources).toEqual(Object.values(JR_TECH_ICONS));
  });

  it('should be plain without an icon', async () => {
    const { container } = await mount('<span jr-tech-badge>Scrum</span>');
    const badge = container.querySelector('span')!;
    expect(badge.className).toBe('jr-tech-badge jr-tech-badge--plain');
    expect(badge.querySelector('img')).toBeNull();
  });

  it('should add the core and sm modifiers', async () => {
    const { container } = await mount('<span jr-tech-badge size="sm" [core]="true" icon="docker">Docker</span>');
    expect([...container.querySelector('span')!.classList].sort()).toEqual([
      'jr-tech-badge',
      'jr-tech-badge--core',
      'jr-tech-badge--sm',
    ]);
  });

  it('should combine plain, core and sm', async () => {
    const { container } = await mount('<span jr-tech-badge size="sm" [core]="true">Review</span>');
    expect([...container.querySelector('span')!.classList].sort()).toEqual([
      'jr-tech-badge',
      'jr-tech-badge--core',
      'jr-tech-badge--plain',
      'jr-tech-badge--sm',
    ]);
  });

  it('should read the bare core attribute as true', async () => {
    const { container } = await mount('<span jr-tech-badge icon="angular" core>Angular</span>');
    expect(container.querySelector('span')!.className).toContain('jr-tech-badge--core');
  });
});
