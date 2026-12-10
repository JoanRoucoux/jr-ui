import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrFluidStage } from './fluid-stage';

describe('JrFluidStage', () => {
  const mount = (template: string): Promise<RenderResult<unknown>> => render(template, { imports: [JrFluidStage] });

  it('should render the backdrop, the scrim and the inner column in order', async () => {
    const { container } = await mount('<div jr-fluid-stage><p class="body">Body</p></div>');
    const stage = container.querySelector('div')!;
    expect(stage.className).toBe('jr-fluid-stage jr-fluid-stage--hero');
    const [backdrop, scrim, inner] = Array.from(stage.children);
    expect(backdrop).toHaveClass('jr-fluid-backdrop');
    expect(scrim).toHaveClass('jr-fluid-stage__scrim');
    expect(inner).toHaveClass('jr-fluid-stage__inner');
    expect(inner!.querySelector('.body')).toHaveTextContent('Body');
    expect(scrim!.children).toHaveLength(0);
  });

  it('should pick the edge from the variant', async () => {
    const { container } = await mount(
      '<div jr-fluid-stage variant="hero"></div><div jr-fluid-stage variant="contact"></div>',
    );
    const [hero, contact] = Array.from(container.querySelectorAll('.jr-fluid-stage'));
    expect(hero).toHaveClass('jr-fluid-stage--hero');
    expect(contact).toHaveClass('jr-fluid-stage--contact');
    expect(hero!.querySelector('.jr-fluid-backdrop')).toHaveAttribute('data-edge', '1');
    expect(contact!.querySelector('.jr-fluid-backdrop')).toHaveAttribute('data-edge', '-1');
  });

  it('should let an explicit edge win and let the consumer pick the element', async () => {
    const { container } = await mount('<header jr-fluid-stage variant="contact" [edge]="1"></header>');
    const stage = container.querySelector('header')!;
    expect(stage).toHaveClass('jr-fluid-stage');
    expect(stage.querySelector('.jr-fluid-backdrop')).toHaveAttribute('data-edge', '1');
  });
});
