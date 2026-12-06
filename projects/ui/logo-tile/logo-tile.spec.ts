import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrLogoTile } from './logo-tile';

describe('JrLogoTile', () => {
  const mount = (template: string): Promise<RenderResult<unknown>> => render(template, { imports: [JrLogoTile] });

  it('should render the image when src is set and ignore the projected mark', async () => {
    const { container } = await mount(
      '<div jr-logo-tile src="/logo.svg" alt="Logo" background="red" label="ignored"><i class="mark"></i></div>',
    );
    const tile = container.querySelector('div')!;
    const image = tile.querySelector('img')!;
    expect(tile).toHaveClass('jr-logo-tile');
    expect(tile.style.background).toBe('red');
    expect(tile).not.toHaveAttribute('role');
    expect(tile).not.toHaveAttribute('aria-hidden');
    expect(image).toHaveClass('jr-logo-tile__image');
    expect(image).toHaveAttribute('alt', 'Logo');
    expect(image).toHaveAttribute('width', '62');
    expect(image).toHaveAttribute('height', '62');
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(tile.querySelector('.mark')).toBeNull();
  });

  it('should default the alt to an empty string', async () => {
    const { container } = await mount('<div jr-logo-tile src="/logo.svg"></div>');
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('should expose the projected mark as an img role with a label', async () => {
    const { container } = await mount('<div jr-logo-tile label="Brand"><i class="mark"></i></div>');
    const tile = container.querySelector('div')!;
    expect(tile).toHaveAttribute('role', 'img');
    expect(tile).toHaveAttribute('aria-label', 'Brand');
    expect(tile).not.toHaveAttribute('aria-hidden');
    expect(tile.querySelector('.mark')).not.toBeNull();
    expect(tile.querySelector('img')).toBeNull();
  });

  it('should hide a tile with neither src nor label from assistive technology', async () => {
    const { container } = await mount('<div jr-logo-tile><i class="mark"></i></div>');
    const tile = container.querySelector('div')!;
    expect(tile).toHaveAttribute('aria-hidden', 'true');
    expect(tile).not.toHaveAttribute('role');
    expect(tile).not.toHaveAttribute('aria-label');
    expect(tile.style.background).toBe('');
  });
});
