import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrGlassCard } from './glass-card';

describe('JrGlassCard', () => {
  const mount = (template: string): Promise<RenderResult<unknown>> => render(template, { imports: [JrGlassCard] });

  it('should render the default card on a div host', async () => {
    const { container } = await mount('<div jr-glass-card>Body</div>');
    const card = container.querySelector('div')!;
    expect(card.className).toBe('jr-glass jr-glass-card');
    expect(card).toHaveTextContent('Body');
  });

  it('should let the consumer pick the element', async () => {
    const { container } = await mount('<article jr-glass-card>Body</article>');
    expect(container.querySelector('article')).toHaveClass('jr-glass-card');
  });

  it('should add the large radius class', async () => {
    const { container } = await mount('<div jr-glass-card radius="l"></div>');
    expect(container.querySelector('div')!.className).toBe('jr-glass jr-glass-card jr-glass-card--l');
  });

  it.each(['compact', 'rows', 'none'])('should add the %s padding class', async (padding) => {
    const { container } = await mount(`<div jr-glass-card padding="${padding}"></div>`);
    expect(container.querySelector('div')).toHaveClass(`jr-glass-card--${padding}`);
  });

  it('should not add a padding class for the default padding', async () => {
    const { container } = await mount('<div jr-glass-card padding="default" class="extra"></div>');
    expect(container.querySelector('div')!.className).toBe('extra jr-glass jr-glass-card');
  });
});
