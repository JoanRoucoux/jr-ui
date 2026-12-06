import { render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrBadge } from './badge';

describe('JrBadge', () => {
  it('should render the dot and the text with the away status by default', async () => {
    const { container } = await render('<p jr-badge>Busy</p>', { imports: [JrBadge] });
    const badge = container.querySelector('p')!;
    expect(badge.className).toBe('jr-badge jr-glass-dark');
    expect(badge).toHaveAttribute('data-status', 'away');
    expect(badge.querySelector('i')).toHaveClass('jr-badge__dot');
    expect(badge.querySelector('.jr-badge__text')).toHaveTextContent('Busy');
  });

  it('should reflect the available status', async () => {
    const { container } = await render('<p jr-badge status="available">Free</p>', { imports: [JrBadge] });
    expect(container.querySelector('p')).toHaveAttribute('data-status', 'available');
  });
});
