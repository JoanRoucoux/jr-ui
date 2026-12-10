import { render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrCardGrid } from './card-grid';

describe('JrCardGrid', () => {
  it('should default to two columns', async () => {
    const { container } = await render('<div jr-card-grid><p>One</p></div>', { imports: [JrCardGrid] });
    const grid = container.querySelector('div')!;
    expect(grid.className).toBe('jr-card-grid jr-card-grid--2');
    expect(grid.querySelector('p')).toHaveTextContent('One');
  });

  it('should render four columns', async () => {
    const { container } = await render('<div jr-card-grid [columns]="4"></div>', { imports: [JrCardGrid] });
    expect(container.querySelector('div')!.className).toBe('jr-card-grid jr-card-grid--4');
  });

  it('should read the columns attribute as a number', async () => {
    const { container } = await render('<div jr-card-grid columns="4"></div>', { imports: [JrCardGrid] });
    expect(container.querySelector('div')!.className).toBe('jr-card-grid jr-card-grid--4');
  });
});
