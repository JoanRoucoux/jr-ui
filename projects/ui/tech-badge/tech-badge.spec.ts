import { Injector } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { type RenderResult, render } from '@testing-library/angular';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { JR_TECH_ICON_BASE, JR_TECH_ICON_IDS, JrTechBadge, provideJrTechIconBase } from './index';

describe('JrTechBadge', () => {
  const mount = (template: string): Promise<RenderResult<unknown>> => render(template, { imports: [JrTechBadge] });

  it('should render an icon badge with a lazy image from the default base', async () => {
    const { container } = await mount('<span jr-tech-badge icon="angular">Angular</span>');
    const badge = container.querySelector('span')!;
    const img = badge.querySelector('img')!;
    expect(badge.className).toBe('jr-tech-badge');
    expect(img).toHaveClass('jr-tech-badge__icon');
    expect(img).toHaveAttribute('alt', '');
    expect(img).toHaveAttribute('height', '17');
    expect(img).toHaveAttribute('width', '17');
    expect(img).toHaveAttribute('decoding', 'async');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('src', '/tech/angular.svg');
    expect(badge).toHaveTextContent('Angular');
  });

  it('should render every icon from the default base', async () => {
    const { container } = await render('@for (key of keys; track key) { <span jr-tech-badge [icon]="key">x</span> }', {
      imports: [JrTechBadge],
      componentProperties: { keys: JR_TECH_ICON_IDS },
    });
    const sources = Array.from(container.querySelectorAll('img')).map((img) => img.getAttribute('src'));
    expect(sources).toEqual(JR_TECH_ICON_IDS.map((id) => `/tech/${id}.svg`));
  });

  it('should read the base from the provider', async () => {
    const { container } = await render('<span jr-tech-badge icon="docker">Docker</span>', {
      imports: [JrTechBadge],
      providers: [provideJrTechIconBase('https://static.example.com/icons/')],
    });
    expect(container.querySelector('img')).toHaveAttribute('src', 'https://static.example.com/icons/docker.svg');
  });

  it('should add the trailing slash a base may lack', async () => {
    const { container } = await render('<span jr-tech-badge icon="docker">Docker</span>', {
      imports: [JrTechBadge],
      providers: [provideJrTechIconBase('/assets/tech')],
    });
    expect(container.querySelector('img')).toHaveAttribute('src', '/assets/tech/docker.svg');
  });

  it('should default the base to /tech/ and let a provider override it', () => {
    expect(TestBed.inject(JR_TECH_ICON_BASE)).toBe('/tech/');
    const injector = Injector.create({ providers: [provideJrTechIconBase('/x/')] });
    expect(injector.get(JR_TECH_ICON_BASE)).toBe('/x/');
  });

  it('should ship exactly one valid svg file per icon id', () => {
    const folder = join(process.cwd(), 'projects', 'ui', 'styles', 'tech');
    const files = readdirSync(folder).sort();
    expect(files).toEqual([...JR_TECH_ICON_IDS].map((id) => `${id}.svg`).sort());
    for (const file of files) {
      const svg = readFileSync(join(folder, file), 'utf8');
      expect(svg.startsWith('<svg')).toBe(true);
      expect(svg.endsWith('</svg>')).toBe(true);
    }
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
