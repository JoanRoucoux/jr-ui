import { type RenderResult, render } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { JrShowcase, type JrShowcaseScreen } from './showcase';

describe('JrShowcase', () => {
  const shot = (id: string): JrShowcaseScreen => ({
    id,
    label: id.toUpperCase(),
    desktop: { src: `${id}-desktop.png`, alt: `${id} on desktop` },
    mobile: { src: `${id}-mobile.png`, alt: `${id} on mobile` },
  });
  const screens = [shot('a'), shot('b'), shot('c')];
  const links = [{ label: 'Code', href: 'https://example.com', external: true }];
  const techs = [{ id: 't', label: 'Angular', icon: 'angular' as const }];

  const mount = (attributes = ''): Promise<RenderResult<unknown>> =>
    render(
      `<jr-showcase id="demo" title="Demo" mark="mark.svg" description="About" screensLabel="Screens" url="demo.example.com" newTabLabel="(new tab)" [techs]="techs" [links]="links" [screens]="screens" ${attributes} />`,
      { imports: [JrShowcase], componentProperties: { techs, links, screens } },
    );

  const tabs = (container: HTMLElement): HTMLElement[] => Array.from(container.querySelectorAll('[role=tab]'));

  it('should render the glass card head with title, mark, description, techs and links', async () => {
    const { container } = await mount();
    const card = container.querySelector('article')!;
    expect(card).toHaveClass('jr-showcase', 'jr-glass-card', 'jr-glass-card--l', 'jr-glass-card--none', 'jr-glass');
    const title = card.querySelector('.jr-showcase__intro > h3.jr-showcase__title')!;
    expect(title).toHaveTextContent('Demo');
    const mark = title.querySelector('img.jr-showcase__mark')!;
    expect(mark).toHaveAttribute('src', 'mark.svg');
    expect(mark).toHaveAttribute('alt', '');
    expect(mark).toHaveAttribute('width', '32');
    expect(card.querySelector('p.jr-showcase__description')).toHaveTextContent('About');
    expect(card.querySelector('.jr-showcase__aside .jr-showcase__techs ul.jr-tech-list--sm')).not.toBeNull();
    expect(card.querySelector('.jr-showcase__aside p.jr-link-row')).not.toBeNull();
  });

  it('should render the tablist with ids, controls, selection and roving tabindex', async () => {
    const { container } = await mount();
    const list = container.querySelector('.jr-showcase__tabs')!;
    expect(list).toHaveAttribute('role', 'tablist');
    expect(list).toHaveAttribute('aria-label', 'Screens');
    const [first, second] = tabs(container);
    expect(first).toHaveAttribute('id', 'demo-tab-a');
    expect(first).toHaveAttribute('aria-controls', 'demo-panel');
    expect(first).toHaveAttribute('aria-selected', 'true');
    expect(first).toHaveAttribute('tabindex', '0');
    expect(first).toHaveAttribute('type', 'button');
    expect(second).toHaveAttribute('aria-selected', 'false');
    expect(second).toHaveAttribute('tabindex', '-1');
  });

  it('should render the panel for the first screen with its shots', async () => {
    const { container } = await mount();
    const panel = container.querySelector('.jr-showcase__panel')!;
    expect(panel).toHaveAttribute('id', 'demo-panel');
    expect(panel).toHaveAttribute('role', 'tabpanel');
    expect(panel).toHaveAttribute('tabindex', '0');
    expect(panel).toHaveAttribute('aria-labelledby', 'demo-tab-a');
    const bar = panel.querySelector('.jr-showcase__browser > .jr-showcase__bar')!;
    expect(bar).toHaveAttribute('aria-hidden', 'true');
    expect(bar.querySelectorAll('i.jr-showcase__dot')).toHaveLength(3);
    expect(bar.querySelector('.jr-showcase__url')).toHaveTextContent('demo.example.com');
    const desktop = panel.querySelector('.jr-showcase__browser img.jr-showcase__shot')!;
    expect(desktop).toHaveAttribute('src', 'a-desktop.png');
    expect(desktop).toHaveAttribute('alt', 'a on desktop');
    expect(desktop).toHaveAttribute('width', '1440');
    expect(desktop).toHaveAttribute('height', '900');
    expect(desktop).toHaveAttribute('loading', 'lazy');
    const phone = panel.querySelector('.jr-showcase__phone img.jr-showcase__shot')!;
    expect(phone).toHaveAttribute('src', 'a-mobile.png');
    expect(phone).toHaveAttribute('width', '390');
    expect(phone).toHaveAttribute('height', '844');
  });

  it('should add no srcset or sizes without them', async () => {
    const { container } = await mount();
    for (const img of Array.from(container.querySelectorAll('img.jr-showcase__shot'))) {
      expect(img).not.toHaveAttribute('srcset');
      expect(img).not.toHaveAttribute('sizes');
    }
  });

  it('should render the responsive sources and the intrinsic size of each image', async () => {
    const responsive: JrShowcaseScreen[] = [
      {
        id: 'r',
        label: 'R',
        desktop: {
          src: 'r-1440.webp',
          alt: 'desktop',
          srcset: 'r-480.webp 480w, r-960.webp 960w, r-1440.webp 1440w',
          sizes: '(min-width: 900px) 700px, 90vw',
          width: 1440,
          height: 800,
        },
        mobile: {
          src: 'r-mobile.webp',
          alt: 'mobile',
          srcset: 'r-mobile-1x.webp 1x, r-mobile-2x.webp 2x',
          width: 780,
          height: 1688,
        },
      },
    ];
    const { container } = await render(
      `<jr-showcase id="demo" title="Demo" mark="mark.svg" description="About" screensLabel="Screens" url="demo.example.com" [techs]="techs" [links]="links" [screens]="screens" />`,
      { imports: [JrShowcase], componentProperties: { techs, links, screens: responsive } },
    );
    const desktop = container.querySelector('.jr-showcase__browser img')!;
    expect(desktop).toHaveAttribute('srcset', 'r-480.webp 480w, r-960.webp 960w, r-1440.webp 1440w');
    expect(desktop).toHaveAttribute('sizes', '(min-width: 900px) 700px, 90vw');
    expect(desktop).toHaveAttribute('width', '1440');
    expect(desktop).toHaveAttribute('height', '800');
    const phone = container.querySelector('.jr-showcase__phone img')!;
    expect(phone).toHaveAttribute('srcset', 'r-mobile-1x.webp 1x, r-mobile-2x.webp 2x');
    expect(phone).not.toHaveAttribute('sizes');
    expect(phone).toHaveAttribute('width', '780');
    expect(phone).toHaveAttribute('height', '1688');
  });

  it('should start on defaultScreen', async () => {
    const { container } = await mount('defaultScreen="b"');
    expect(tabs(container)[1]).toHaveAttribute('aria-selected', 'true');
    expect(container.querySelector('.jr-showcase__panel')).toHaveAttribute('aria-labelledby', 'demo-tab-b');
  });

  it('should fall back to the first screen for an unknown defaultScreen', async () => {
    const { container } = await mount('defaultScreen="nope"');
    const [first, second] = tabs(container);
    expect(first).toHaveAttribute('aria-selected', 'true');
    expect(first).toHaveAttribute('tabindex', '0');
    expect(second).toHaveAttribute('aria-selected', 'false');
    expect(second).toHaveAttribute('tabindex', '-1');
    expect(container.querySelector('.jr-showcase__panel')).toHaveAttribute('aria-labelledby', 'demo-tab-a');
  });

  it('should reset the current screen when defaultScreen changes', async () => {
    const { container, fixture } = await render(
      '<jr-showcase id="demo" title="Demo" mark="mark.svg" description="About" screensLabel="Screens" url="u" [techs]="techs" [links]="links" [screens]="screens" [defaultScreen]="start" />',
      { imports: [JrShowcase], componentProperties: { techs, links, screens, start: 'a' } },
    );
    await userEvent.click(tabs(container)[2]!);
    expect(tabs(container)[2]).toHaveAttribute('aria-selected', 'true');
    (fixture.componentInstance as { start: string }).start = 'b';
    fixture.detectChanges();
    expect(tabs(container)[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs(container)[2]).toHaveAttribute('aria-selected', 'false');
  });

  it('should select a screen on click', async () => {
    const { container } = await mount();
    await userEvent.click(tabs(container)[2]!);
    expect(tabs(container)[2]).toHaveAttribute('aria-selected', 'true');
    expect(tabs(container)[2]).toHaveAttribute('tabindex', '0');
    expect(tabs(container)[0]).toHaveAttribute('tabindex', '-1');
    expect(container.querySelector('.jr-showcase__browser img')).toHaveAttribute('src', 'c-desktop.png');
  });

  it('should move with ArrowRight and wrap to the first tab', async () => {
    const { container } = await mount('defaultScreen="c"');
    tabs(container)[2]!.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(tabs(container)[0]).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).toBe(tabs(container)[0]);
  });

  it('should move with ArrowLeft and wrap to the last tab', async () => {
    const { container } = await mount();
    tabs(container)[0]!.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(tabs(container)[2]).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).toBe(tabs(container)[2]);
  });

  it('should step with the arrows without wrapping in the middle', async () => {
    const { container } = await mount();
    tabs(container)[0]!.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(tabs(container)[1]).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowLeft}');
    expect(tabs(container)[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('should jump with End and Home', async () => {
    const { container } = await mount();
    tabs(container)[0]!.focus();
    await userEvent.keyboard('{End}');
    expect(tabs(container)[2]).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).toBe(tabs(container)[2]);
    await userEvent.keyboard('{Home}');
    expect(tabs(container)[0]).toHaveAttribute('aria-selected', 'true');
    expect(document.activeElement).toBe(tabs(container)[0]);
  });

  it('should prevent the default of handled keys only', async () => {
    const { container } = await mount();
    const tab = tabs(container)[0]!;
    const handled = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    tab.dispatchEvent(handled);
    expect(handled.defaultPrevented).toBe(true);
    const ignored = new KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true });
    tab.dispatchEvent(ignored);
    expect(ignored.defaultPrevented).toBe(false);
  });

  it.each([2, 3, 4, 5, 6])('should render level %i as the matching heading', async (level) => {
    const { container } = await mount(`[level]="${level}"`);
    const headings = container.querySelectorAll('h2, h3, h4, h5, h6');
    expect(headings).toHaveLength(1);
    expect(headings[0]!.localName).toBe(`h${level}`);
    expect(headings[0]).toHaveClass('jr-showcase__title');
  });

  it('should not leak id or title onto the host', async () => {
    const { container } = await mount();
    const host = container.querySelector('jr-showcase')!;
    expect(host).not.toHaveAttribute('id');
    expect(host).not.toHaveAttribute('title');
  });

  it('should throw without the required id', async () => {
    await expect(render('<jr-showcase />', { imports: [JrShowcase] })).rejects.toThrow(/NG0950/);
  });
});
