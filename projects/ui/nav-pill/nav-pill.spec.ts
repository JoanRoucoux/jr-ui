import { provideJrNavigate } from '@joanroucoux/jr-ui/navigate';
import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it, vi } from 'vitest';

import { JrNavPill } from './nav-pill';

describe('JrNavPill', () => {
  const mount = (template: string): Promise<RenderResult<unknown>> =>
    render(template, {
      imports: [JrNavPill],
      componentProperties: {
        links: [
          { label: 'One', href: '#one' },
          { label: 'Two', href: '#two' },
        ],
      },
    });

  it('should render a labelled nav with one anchor per link', async () => {
    const { container } = await mount('<nav jr-nav-pill label="Sections" [links]="links"></nav>');
    const nav = container.querySelector('nav')!;
    expect(nav.className).toBe('jr-nav-pill');
    expect(nav).toHaveAttribute('aria-label', 'Sections');
    const anchors = Array.from(nav.querySelectorAll('a'));
    expect(anchors.map((a) => a.className)).toEqual(['jr-nav-pill__link', 'jr-nav-pill__link']);
    expect(anchors.map((a) => a.getAttribute('href'))).toEqual(['#one', '#two']);
    expect(anchors.map((a) => a.textContent)).toEqual(['One', 'Two']);
  });

  it('should pin the pill with the fixed input', async () => {
    const { container } = await mount('<nav jr-nav-pill label="S" [links]="links" [fixed]="true"></nav>');
    expect(container.querySelector('nav')!.className).toBe('jr-nav-pill jr-nav-pill--fixed');
  });

  it('should project the language switch after the links', async () => {
    const { container } = await mount(
      '<nav jr-nav-pill label="S" [links]="links"><div class="jr-lang-switch"></div></nav>',
    );
    const children = Array.from(container.querySelector('nav')!.children);
    expect(children.map((c) => c.localName)).toEqual(['a', 'a', 'div']);
    expect(children[2]).toHaveClass('jr-lang-switch');
  });

  it('should set the language switch custom properties on itself', async () => {
    const { container } = await mount('<nav jr-nav-pill label="S" [links]="links"></nav>');
    const nav = container.querySelector('nav')!;
    const style = getComputedStyle(nav);
    expect(style.getPropertyValue('--jr-lang-switch-gap').trim()).toBe('0');
    expect(style.getPropertyValue('--jr-lang-switch-opacity').trim()).toBe('0.7');
    expect(style.getPropertyValue('--jr-lang-switch-item-padding').trim()).toBe('10px 14px');
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<nav jr-nav-pill></nav>', { imports: [JrNavPill] })).rejects.toThrow(/NG0950/);
  });

  it('should read the bare fixed attribute as true', async () => {
    const { container } = await mount('<nav jr-nav-pill label="S" [links]="links" fixed></nav>');
    expect(container.querySelector('nav')!.className).toBe('jr-nav-pill jr-nav-pill--fixed');
  });

  it('should route a plain click through the navigate handler', async () => {
    const handler = vi.fn();
    const routed = await render('<nav jr-nav-pill label="S" [links]="links"></nav>', {
      imports: [JrNavPill],
      componentProperties: { links: [{ label: 'Page', href: '/page#top' }] },
      providers: [provideJrNavigate(() => handler)],
    });
    const anchor = Array.from(routed.container.querySelectorAll('a')).find((a) => a.textContent?.includes('Page'))!;
    expect(anchor.getAttribute('href')).toBe('/page#top');
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    anchor.dispatchEvent(event);
    expect(handler).toHaveBeenCalledExactlyOnceWith('/page#top');
    expect(event.defaultPrevented).toBe(true);
  });

  it('should keep native navigation without the navigate handler', async () => {
    const native = await render('<nav jr-nav-pill label="S" [links]="links"></nav>', {
      imports: [JrNavPill],
      componentProperties: { links: [{ label: 'Page', href: '/page#top' }] },
    });
    const nativeAnchor = Array.from(native.container.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Page'),
    )!;
    const nativeEvent = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    nativeAnchor.dispatchEvent(nativeEvent);
    expect(nativeEvent.defaultPrevented).toBe(false);
  });
});
