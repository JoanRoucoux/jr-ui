import type { ComponentFixture } from '@angular/core/testing';

import { render } from '@testing-library/angular';
import { type Mock, afterEach, describe, expect, it, vi } from 'vitest';

import { JrFluidHalo } from './fluid';
import { flush, resetEnv, stubEnv } from './fluid.spec-helper';

afterEach(resetEnv);

type Mounted = {
  fixture: ComponentFixture<unknown>;
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  rerender: (properties: { componentProperties: Record<string, unknown> }) => Promise<void>;
};

describe('JrFluidHalo', () => {
  const mount = async (animated = true, contained = false): Promise<Mounted> => {
    const { fixture, container, rerender } = await render(
      `<div jr-fluid-halo [animated]="animated" [contained]="contained"></div>`,
      { imports: [JrFluidHalo], componentProperties: { animated, contained } },
    );
    await flush();
    const host = container.querySelector<HTMLElement>('.jr-fluid-halo')!;
    return { fixture, host, rerender, canvas: host.querySelector('canvas')! };
  };

  it('should render the root and canvas classes', async () => {
    stubEnv();
    const { host, canvas } = await mount();
    expect(host.tagName).toBe('DIV');
    expect(host).toHaveAttribute('aria-hidden', 'true');
    expect(host).not.toHaveClass('jr-fluid-halo--contained');
    expect(canvas).toHaveClass('jr-fluid-halo__canvas');
  });

  it('should add the contained modifier', async () => {
    stubEnv();
    const { host } = await mount(true, true);
    expect(host).toHaveClass('jr-fluid-halo', 'jr-fluid-halo--contained');
  });

  it('should be flat when it is not animated', async () => {
    const env = stubEnv();
    const { fixture, host } = await mount(false);
    await fixture.whenStable();
    env.runFrame(0);
    expect(host).toHaveAttribute('data-fluid', 'flat');
    expect(env.context2d['drawImage']).not.toHaveBeenCalled();
    expect(env.pending()).toBe(0);
  });

  it('should be flat without a 2d context', async () => {
    stubEnv({ context2d: false });
    const { fixture, host } = await mount();
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'flat');
  });

  it('should be flat without WebGL after its first frame', async () => {
    const env = stubEnv({ webgl: false });
    const { fixture, host } = await mount();
    expect(host).toHaveAttribute('data-fluid', 'pending');
    env.runFrame(0);
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'flat');
    expect(env.pending()).toBe(0);
  });

  it('should be pending, then live with the bottom left corner of the atlas', async () => {
    const env = stubEnv();
    vi.stubGlobal('innerWidth', 1000);
    vi.stubGlobal('innerHeight', 500);
    const { fixture, host, canvas } = await mount();
    expect(host).toHaveAttribute('data-fluid', 'pending');
    env.runFrame(0);
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'live');
    expect(env.gl['viewport']).toHaveBeenCalledWith(0, 0, 192, 96);
    expect(env.gl['uniform1f']).toHaveBeenCalledWith(expect.anything(), 1);
    expect(env.context2d['drawImage']).toHaveBeenCalledWith(expect.anything(), 0, 416, 192, 96, 0, 0, 192, 96);
    expect(canvas.width).toBe(192);
    expect(canvas.height).toBe(96);
  });

  it('should cap its height to the atlas size', async () => {
    const env = stubEnv();
    vi.stubGlobal('innerWidth', 100);
    vi.stubGlobal('innerHeight', 1000);
    await mount();
    env.runFrame(0);
    expect(env.context2d['drawImage']).toHaveBeenCalledWith(expect.anything(), 0, 0, 192, 512, 0, 0, 192, 512);
  });

  it('should go flat when the atlas context is lost', async () => {
    const env = stubEnv();
    const { fixture, host } = await mount();
    env.runFrame(0);
    await fixture.whenStable();
    env.webglCanvases()[0]!.dispatchEvent(new Event('webglcontextlost'));
    (env.context2d['drawImage'] as Mock).mockClear();
    env.runFrame(16);
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'flat');
    expect(env.context2d['drawImage']).not.toHaveBeenCalled();
    expect(env.pending()).toBe(0);
  });

  it('should draw exactly one frame under reduced motion', async () => {
    const env = stubEnv({ reduced: true });
    const { fixture, host } = await mount();
    env.runFrame(0);
    await fixture.whenStable();
    expect(env.context2d['drawImage']).toHaveBeenCalledTimes(1);
    expect(host).toHaveAttribute('data-fluid', 'live');
    expect(env.pending()).toBe(0);
  });

  it('should leave the loop when animated turns off', async () => {
    const env = stubEnv();
    const { fixture, host, rerender } = await mount();
    env.runFrame(0);
    await fixture.whenStable();
    await rerender({ componentProperties: { animated: false } });
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'flat');
    expect(env.pending()).toBe(0);
    expect(env.loseContext).toHaveBeenCalledTimes(1);
  });

  it('should lose the shared context and leave no pending frame on destroy', async () => {
    const env = stubEnv();
    const { fixture } = await mount();
    env.runFrame(0);
    expect(env.pending()).toBe(1);
    fixture.destroy();
    expect(env.loseContext).toHaveBeenCalledTimes(1);
    expect(env.pending()).toBe(0);
  });
});
