import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { type JrLink, JrLinkRow } from './link-row';

describe('JrLinkRow', () => {
  const links: JrLink[] = [
    { label: 'Back', href: 'https://example.com/back', external: true },
    { label: 'Front', href: '#front', describedBy: 'hint' },
  ];

  const mount = (componentProperties: Record<string, unknown>): Promise<RenderResult<unknown>> =>
    render('<p jr-link-row [links]="links" [newTabLabel]="newTabLabel"></p>', {
      imports: [JrLinkRow],
      componentProperties,
    });

  it('should render a p with one text link per item', async () => {
    const { container } = await mount({ links, newTabLabel: '(new tab)' });
    const row = container.querySelector('p')!;
    expect(row).toHaveClass('jr-link-row');
    const anchors = row.querySelectorAll('a');
    expect(anchors).toHaveLength(2);
    expect(anchors[0]).toHaveClass('jr-text-link');
    expect(anchors[0]).toHaveTextContent('Back');
  });

  it('should forward external, describedBy and newTabLabel to each link', async () => {
    const { container } = await mount({ links, newTabLabel: '(new tab)' });
    const [back, front] = Array.from(container.querySelectorAll('a'));
    expect(back).toHaveAttribute('target', '_blank');
    expect(back).toHaveAttribute('rel', 'noopener');
    expect(back!.querySelector('.jr-external-icon__label')).toHaveTextContent('(new tab)');
    expect(front).not.toHaveAttribute('target');
    expect(front).toHaveAttribute('aria-describedby', 'hint');
    expect(front!.querySelector('svg')).toBeNull();
  });

  it('should render nothing for an empty list', async () => {
    const { container } = await mount({ links: [], newTabLabel: undefined });
    expect(container.querySelectorAll('a')).toHaveLength(0);
  });

  it('should throw without the required links input', async () => {
    await expect(render('<p jr-link-row></p>', { imports: [JrLinkRow] })).rejects.toThrow(/NG0950/);
  });
});
