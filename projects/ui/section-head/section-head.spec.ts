import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrSectionHead } from './section-head';

describe('JrSectionHead', () => {
  const mount = (level?: number): Promise<RenderResult<unknown>> =>
    render(
      `<div jr-section-head [title]="'Skills'" [lede]="'A lede'" [index]="3" ${level ? `[level]="${level}"` : ''}></div>`,
      { imports: [JrSectionHead] },
    );

  it('should render an h2 through the fluid text by default', async () => {
    const { container } = await mount();
    const head = container.querySelector('div')!;
    expect(head).toHaveClass('jr-section-head');
    const title = head.querySelector('h2')!;
    expect(title).toHaveClass('jr-fluid-text');
    expect(title).toHaveTextContent('Skills');
    expect(title.querySelector('canvas')).not.toBeNull();
    expect(head.querySelector('p.jr-section-head__lede')).toHaveTextContent('A lede');
  });

  it.each([2, 3, 4, 5, 6])('should render level %i as the matching heading', async (level) => {
    const { container } = await mount(level);
    const headings = container.querySelectorAll('h2, h3, h4, h5, h6');
    expect(headings).toHaveLength(1);
    expect(headings[0]!.localName).toBe(`h${level}`);
    expect(headings[0]).toHaveClass('jr-fluid-text');
    expect(headings[0]).toHaveTextContent('Skills');
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<div jr-section-head></div>', { imports: [JrSectionHead] })).rejects.toThrow(/NG0950/);
  });

  it('should not leak a static title attribute onto the host', async () => {
    const { container } = await render('<div jr-section-head title="x" lede="L" [index]="1"></div>', {
      imports: [JrSectionHead],
    });
    expect(container.querySelector('div')).not.toHaveAttribute('title');
    expect(container.querySelector('h2')).toHaveTextContent('x');
  });
});
