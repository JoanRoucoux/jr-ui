import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrFooterBar } from './footer-bar';

describe('JrFooterBar', () => {
  const mount = (template?: string): Promise<RenderResult<unknown>> =>
    render(
      template ??
        '<footer jr-footer-bar name="Ada" role="Engineer" [links]="links" owner="Acme, 2026" [legal]="legal"></footer>',
      {
        imports: [JrFooterBar],
        componentProperties: {
          links: [
            { label: 'One', href: '#one' },
            { label: 'Two', href: '#two' },
          ],
          legal: { label: 'Legal', href: '/legal' },
        },
      },
    );

  it('should render the glass footer with its three blocks', async () => {
    const { container } = await mount();
    const footer = container.querySelector('footer')!;
    expect(footer).toHaveClass('jr-footer-bar', 'jr-glass-dark');
    expect(Array.from(footer.children).map((c) => c.className)).toEqual([
      'jr-footer-bar__who',
      'jr-footer-bar__nav',
      'jr-footer-bar__legal',
    ]);
    expect(footer.querySelector('b')).toHaveTextContent('Ada');
    expect(footer.querySelector('.jr-footer-bar__who span')).toHaveTextContent('Engineer');
  });

  it('should leak no role attribute onto the host', async () => {
    const { container } = await mount();
    expect(container.querySelector('footer')).not.toHaveAttribute('role');
  });

  it('should give every link the link class', async () => {
    const { container } = await mount();
    const nav = Array.from(container.querySelectorAll('.jr-footer-bar__nav a'));
    expect(nav.map((a) => a.className)).toEqual(['jr-footer-bar__link', 'jr-footer-bar__link']);
    expect(nav.map((a) => a.getAttribute('href'))).toEqual(['#one', '#two']);
    const legal = container.querySelector('.jr-footer-bar__legal a')!;
    expect(legal.className).toBe('jr-footer-bar__link jr-footer-bar__link--legal');
    expect(legal).toHaveAttribute('href', '/legal');
    expect(legal).toHaveTextContent('Legal');
    expect(container.querySelector('.jr-footer-bar__legal span')).toHaveTextContent('Acme, 2026');
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<footer jr-footer-bar></footer>', { imports: [JrFooterBar] })).rejects.toThrow(/NG0950/);
  });
});
