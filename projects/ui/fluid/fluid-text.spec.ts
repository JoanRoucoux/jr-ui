import type { ComponentFixture } from '@angular/core/testing';

import { render } from '@testing-library/angular';
import { afterEach, describe, expect, it } from 'vitest';

import { JrFluidText } from './fluid';
import { flush, resetEnv, stubEnv } from './fluid.spec-helper';

afterEach(resetEnv);

type Mounted = {
  fixture: ComponentFixture<unknown>;
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  rerender: (properties: { componentProperties: Record<string, unknown> }) => Promise<void>;
};

describe('JrFluidText', () => {
  const mount = async (index = 0, tag = 'h2'): Promise<Omit<Mounted, 'rerender'>> => {
    const { fixture, container } = await render(`<${tag} jr-fluid-text [index]="index">Title</${tag}>`, {
      imports: [JrFluidText],
      componentProperties: { index },
    });
    const host = container.querySelector<HTMLElement>('.jr-fluid-text')!;
    return { fixture, host, canvas: host.querySelector('canvas')! };
  };

  it('should keep the consumer element and render the canvas', async () => {
    stubEnv();
    const { host, canvas } = await mount(0, 'h3');
    expect(host.tagName).toBe('H3');
    expect(host.firstChild?.textContent).toBe('Title');
    expect(canvas).toHaveClass('jr-fluid-text__canvas');
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
  });

  it('should be flat without a 2d context', async () => {
    stubEnv({ context2d: false });
    const { fixture, host } = await mount();
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'flat');
    expect(host).not.toHaveClass('jr-fluid-text--on');
  });

  it('should be pending, then live with the text transparent class', async () => {
    const env = stubEnv();
    const { fixture, host } = await mount(2);
    expect(host).toHaveAttribute('data-fluid', 'pending');
    await flush();
    env.runFrame(0);
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'live');
    expect(host).toHaveClass('jr-fluid-text', 'jr-fluid-text--on');
    expect(env.context2d['fillText']).toHaveBeenCalledWith('Title', 0, expect.any(Number));
    expect(env.context2d['drawImage']).toHaveBeenCalledWith(
      expect.anything(),
      74,
      384,
      380,
      128,
      expect.any(Number),
      expect.any(Number),
      expect.any(Number),
      expect.any(Number),
    );
  });

  it('should fall back to a scratch canvas without the 2d filter', async () => {
    const env = stubEnv();
    delete env.context2d['filter'];
    const { fixture, host } = await mount();
    await flush();
    env.runFrame(0);
    env.runFrame(16);
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'live');
    expect(env.context2d['drawImage']).toHaveBeenCalledTimes(4);
  });

  it('should go flat without WebGL and clear its canvas', async () => {
    const env = stubEnv({ webgl: false });
    const { fixture, host } = await mount();
    await flush();
    env.runFrame(0);
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'flat');
    expect(env.context2d['clearRect']).toHaveBeenCalled();
    expect(env.pending()).toBe(0);
  });

  it('should draw exactly one frame under reduced motion', async () => {
    const env = stubEnv({ reduced: true });
    const { fixture, host } = await mount();
    await flush();
    env.runFrame(0);
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'live');
    expect(env.pending()).toBe(0);
  });

  it('should not join the loop when destroyed before the fonts are ready', async () => {
    const env = stubEnv();
    const { fixture } = await mount();
    fixture.destroy();
    await flush();
    expect(env.pending()).toBe(0);
  });

  it('should lose the shared context and leave no pending frame on destroy', async () => {
    const env = stubEnv();
    const { fixture } = await mount();
    await flush();
    env.runFrame(0);
    expect(env.pending()).toBe(1);
    fixture.destroy();
    expect(env.loseContext).toHaveBeenCalledTimes(1);
    expect(env.pending()).toBe(0);
  });
});
