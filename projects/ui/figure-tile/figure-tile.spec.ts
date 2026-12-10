import { render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrFigureTile } from './figure-tile';

describe('JrFigureTile', () => {
  it('should render the value and the label inside an li', async () => {
    const { container } = await render('<ul><li jr-figure-tile value="2" label="teams"></li></ul>', {
      imports: [JrFigureTile],
    });
    const tile = container.querySelector('li')!;
    expect(tile).toHaveClass('jr-figure-tile');
    expect(tile.querySelector('b.jr-figure-tile__value')).toHaveTextContent('2');
    expect(tile.querySelector('span.jr-figure-tile__label')).toHaveTextContent('teams');
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<ul><li jr-figure-tile></li></ul>', { imports: [JrFigureTile] })).rejects.toThrow(/NG0950/);
  });

  it('should not leak a static value attribute onto the host', async () => {
    const { container } = await render('<ol><li jr-figure-tile value="2" label="teams"></li></ol>', {
      imports: [JrFigureTile],
    });
    expect(container.querySelector('li')).not.toHaveAttribute('value');
    expect(container.querySelector('b')).toHaveTextContent('2');
  });
});
