import { render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrExternalIcon } from './external-icon';

describe('JrExternalIcon', () => {
  it('should render the decorative svg with its three paths', async () => {
    const { container } = await render('<jr-external-icon />', { imports: [JrExternalIcon] });
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveClass('jr-external-icon');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg.querySelectorAll('path')).toHaveLength(3);
  });

  it('should render no label without newTabLabel', async () => {
    const { container } = await render('<jr-external-icon />', { imports: [JrExternalIcon] });
    expect(container.querySelector('.jr-external-icon__label')).toBeNull();
  });

  it('should render the screen reader label when given', async () => {
    const { container } = await render('<jr-external-icon newTabLabel="(new tab)" />', {
      imports: [JrExternalIcon],
    });
    expect(container.querySelector('.jr-external-icon__label')).toHaveTextContent('(new tab)');
  });

  it('should not add a box of its own', async () => {
    const { container } = await render('<jr-external-icon />', { imports: [JrExternalIcon] });
    expect(container.querySelector('jr-external-icon')).toHaveStyle({ display: 'contents' });
  });
});
