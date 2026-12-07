import { provideJrNavigate } from '@joanroucoux/jr-ui/navigate';
import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it, vi } from 'vitest';

import { JrLangSwitch } from './lang-switch';

describe('JrLangSwitch', () => {
  const mount = (current: string): Promise<RenderResult<unknown>> =>
    render(`<div jr-lang-switch label="Language" current="${current}" [links]="links"></div>`, {
      imports: [JrLangSwitch],
      componentProperties: {
        links: [
          { code: 'fr', href: '/', name: 'Francais' },
          { code: 'en', href: '/en', name: 'English' },
        ],
      },
    });

  it('should render a labelled group', async () => {
    const { container } = await mount('fr');
    const group = container.querySelector('div')!;
    expect(group).toHaveClass('jr-lang-switch');
    expect(group).toHaveAttribute('role', 'group');
    expect(group).toHaveAttribute('aria-label', 'Language');
  });

  it('should render the current language as a plain span with aria-current', async () => {
    const { container } = await mount('fr');
    const span = container.querySelector('div > span')!;
    expect(span).toHaveAttribute('aria-current', 'true');
    expect(span).toHaveAttribute('lang', 'fr');
    expect(span).toHaveTextContent('FR');
    expect(container.querySelectorAll('a')).toHaveLength(1);
  });

  it('should render the other language as a link named by its full name', async () => {
    const { container, getByRole } = await mount('fr');
    const link = container.querySelector('a')!;
    expect(link).toHaveClass('jr-lang-switch__link');
    expect(link).toHaveAttribute('href', '/en');
    expect(link).toHaveAttribute('hreflang', 'en');
    expect(link).toHaveAttribute('lang', 'en');
    expect(link.querySelector('span')).toHaveAttribute('aria-hidden', 'true');
    expect(link.querySelector('span')).toHaveTextContent('EN');
    expect(link.querySelector('.jr-lang-switch__sr')).toHaveTextContent('English');
    expect(getByRole('link', { name: /English/ })).toBe(link);
  });

  it('should swap the roles when the current language changes', async () => {
    const { container } = await mount('en');
    expect(container.querySelector('[aria-current]')).toHaveTextContent('EN');
    expect(container.querySelector('a')).toHaveAttribute('hreflang', 'fr');
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<div jr-lang-switch></div>', { imports: [JrLangSwitch] })).rejects.toThrow(/NG0950/);
  });

  it('should route a plain click through the navigate handler', async () => {
    const handler = vi.fn();
    const routed = await render('<div jr-lang-switch label="L" current="fr" [links]="links"></div>', {
      imports: [JrLangSwitch],
      componentProperties: {
        links: [
          { code: 'fr', href: '/', name: 'Francais' },
          { code: 'en', href: '/en', name: 'English' },
        ],
      },
      providers: [provideJrNavigate(() => handler)],
    });
    const anchor = Array.from(routed.container.querySelectorAll('a')).find((a) => a.textContent?.includes('English'))!;
    expect(anchor.getAttribute('href')).toBe('/en');
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    anchor.dispatchEvent(event);
    expect(handler).toHaveBeenCalledExactlyOnceWith('/en');
    expect(event.defaultPrevented).toBe(true);
  });

  it('should keep native navigation without the navigate handler', async () => {
    const native = await render('<div jr-lang-switch label="L" current="fr" [links]="links"></div>', {
      imports: [JrLangSwitch],
      componentProperties: {
        links: [
          { code: 'fr', href: '/', name: 'Francais' },
          { code: 'en', href: '/en', name: 'English' },
        ],
      },
    });
    const nativeAnchor = Array.from(native.container.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('English'),
    )!;
    const nativeEvent = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    nativeAnchor.dispatchEvent(nativeEvent);
    expect(nativeEvent.defaultPrevented).toBe(false);
  });
});
