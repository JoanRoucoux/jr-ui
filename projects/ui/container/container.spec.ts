import { render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrContainer } from './container';

describe('JrContainer', () => {
  it('should add the class on a div host and keep native attributes', async () => {
    const { container } = await render('<div jr-container id="anchor">Body</div>', { imports: [JrContainer] });
    const host = container.querySelector('div')!;
    expect(host.className).toBe('jr-container');
    expect(host).toHaveAttribute('id', 'anchor');
    expect(host).toHaveTextContent('Body');
  });

  it('should let the consumer pick the element', async () => {
    const { container } = await render('<main jr-container></main>', { imports: [JrContainer] });
    expect(container.querySelector('main')).toHaveClass('jr-container');
  });
});
