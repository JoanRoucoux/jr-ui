import { render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrSection } from './section';

describe('JrSection', () => {
  const template = (extra = ''): string =>
    `<section jr-section id="projects" [title]="'Projects'" [lede]="'Lede'" [index]="2" ${extra}><p class="body">Body</p></section>`;

  it('should render the head first, then the projected content', async () => {
    const { container } = await render(template(), { imports: [JrSection] });
    const section = container.querySelector('section')!;
    expect(section.className).toBe('jr-section');
    expect(section).toHaveAttribute('id', 'projects');
    expect(section.children[0]).toHaveClass('jr-section-head');
    expect(section.children[1]).toHaveClass('body');
    expect(section.querySelector('h2')).toHaveTextContent('Projects');
    expect(section.querySelector('.jr-section-head__lede')).toHaveTextContent('Lede');
  });

  it('should forward the level to the head', async () => {
    const { container } = await render(template('[level]="4"'), { imports: [JrSection] });
    expect(container.querySelector('h4')).toHaveTextContent('Projects');
    expect(container.querySelector('h2')).toBeNull();
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<section jr-section></section>', { imports: [JrSection] })).rejects.toThrow(/NG0950/);
  });

  it('should not leak a static title attribute onto the host', async () => {
    const { container } = await render('<section jr-section title="x" lede="L" [index]="1"></section>', {
      imports: [JrSection],
    });
    expect(container.querySelector('section')).not.toHaveAttribute('title');
    expect(container.querySelector('h2')).toHaveTextContent('x');
  });

  it('should read the index and level attributes as numbers', async () => {
    const { container } = await render('<section jr-section title="x" lede="y" index="3" level="4"></section>', {
      imports: [JrSection],
    });
    expect(container.querySelector('h4')).not.toBeNull();
  });
});
