import { provideJrNavigate } from '@joanroucoux/jr-ui/navigate';
import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it, vi } from 'vitest';

import { JrLinkRow, type JrLinkRowItem } from './link-row';

describe('JrLinkRow', () => {
  const links: JrLinkRowItem[] = [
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

  it('should route a plain click through the navigate handler', async () => {
    const handler = vi.fn();
    const routed = await render('<p jr-link-row [links]="links"></p>', {
      imports: [JrLinkRow],
      componentProperties: {
        links: [
          { label: 'Local', href: '/local#part' },
          { label: 'Out', href: 'https://example.com/', external: true },
        ],
      },
      providers: [provideJrNavigate(() => handler)],
    });
    const anchor = Array.from(routed.container.querySelectorAll('a')).find((a) => a.textContent?.includes('Local'))!;
    expect(anchor.getAttribute('href')).toBe('/local#part');
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    anchor.dispatchEvent(event);
    expect(handler).toHaveBeenCalledExactlyOnceWith('/local#part');
    expect(event.defaultPrevented).toBe(true);
  });

  it('should keep native navigation without the navigate handler', async () => {
    const native = await render('<p jr-link-row [links]="links"></p>', {
      imports: [JrLinkRow],
      componentProperties: {
        links: [
          { label: 'Local', href: '/local#part' },
          { label: 'Out', href: 'https://example.com/', external: true },
        ],
      },
    });
    const nativeAnchor = Array.from(native.container.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Local'),
    )!;
    const nativeEvent = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    nativeAnchor.dispatchEvent(nativeEvent);
    expect(nativeEvent.defaultPrevented).toBe(false);
  });

  it('should leave an external link to the browser', async () => {
    const handler = vi.fn();
    const { container } = await render('<p jr-link-row [links]="links"></p>', {
      imports: [JrLinkRow],
      componentProperties: { links: [{ label: 'Out', href: 'https://example.com/', external: true }] },
      providers: [provideJrNavigate(() => handler)],
    });
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    container.querySelector('a')!.dispatchEvent(event);
    expect(handler).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });
});
