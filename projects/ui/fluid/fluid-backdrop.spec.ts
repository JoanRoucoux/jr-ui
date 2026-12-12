import type { ComponentFixture } from '@angular/core/testing';

import { render } from '@testing-library/angular';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { JrFluidBackdrop } from './fluid';
import { flush, resetEnv, size, stubEnv } from './fluid.spec-helper';

afterEach(resetEnv);

type Mounted = {
  fixture: ComponentFixture<unknown>;
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  rerender: (properties: { componentProperties: Record<string, unknown> }) => Promise<void>;
};

describe('JrFluidBackdrop', () => {
  const mount = async (edge: 1 | -1 = 1): Promise<Mounted> => {
    const { fixture, container, rerender } = await render(`<div jr-fluid-backdrop [edge]="edge"></div>`, {
      imports: [JrFluidBackdrop],
      componentProperties: { edge },
    });
    await flush();
    const host = container.querySelector<HTMLElement>('.jr-fluid-backdrop')!;
    return { fixture, host, rerender, canvas: host.querySelector('canvas')! };
  };

  it('should render the root and canvas classes with the edge and aria-hidden', async () => {
    stubEnv();
    const { host, canvas } = await mount(-1);
    expect(host.tagName).toBe('DIV');
    expect(host).toHaveAttribute('aria-hidden', 'true');
    expect(host).toHaveAttribute('data-edge', '-1');
    expect(canvas).toHaveClass('jr-fluid-backdrop__canvas');
  });

  it('should be flat without WebGL', async () => {
    stubEnv({ webgl: false });
    const { fixture, host } = await mount();
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'flat');
  });

  it('should be pending until the first frame, then live', async () => {
    const env = stubEnv();
    const { fixture, host, canvas } = await mount(-1);
    size(canvas, 800, 400);
    expect(host).toHaveAttribute('data-fluid', 'pending');
    env.runFrame(0);
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'live');
    expect(env.gl['viewport']).toHaveBeenCalledWith(0, 0, 800, 400);
    expect(env.gl['uniform4f']).toHaveBeenCalledWith(expect.anything(), -1, 60, 1, 1);
  });

  it('should follow the edge input on the next frame', async () => {
    const env = stubEnv();
    const { rerender, canvas } = await mount(1);
    size(canvas, 800, 400);
    env.runFrame(0);
    await rerender({ componentProperties: { edge: -1 } });
    env.runFrame(16);
    expect(env.gl['uniform4f']).toHaveBeenLastCalledWith(expect.anything(), -1, 60, 1, 1);
  });

  it('should go flat and leave the loop when the context is lost', async () => {
    const env = stubEnv();
    const { fixture, host, canvas } = await mount();
    size(canvas, 800, 400);
    env.runFrame(0);
    await fixture.whenStable();
    canvas.dispatchEvent(new Event('webglcontextlost'));
    await fixture.whenStable();
    expect(host).toHaveAttribute('data-fluid', 'flat');
    expect(env.pending()).toBe(0);
    env.gl['viewport']!.mockClear();
    env.runFrame(16);
    expect(env.gl['viewport']).not.toHaveBeenCalled();
  });

  it('should resize its buffer only on change and clamp the pixel ratio', async () => {
    const env = stubEnv();
    vi.stubGlobal('devicePixelRatio', 3);
    const { canvas } = await mount();
    const writes: number[] = [];
    let width = 300;
    Object.defineProperty(canvas, 'width', {
      get: () => width,
      set: (value: number) => {
        writes.push(value);
        width = value;
      },
      configurable: true,
    });
    size(canvas, 800, 400);
    env.runFrame(0);
    env.runFrame(16);
    expect(writes).toEqual([1200]);
    size(canvas, 1000, 400);
    env.runFrame(32);
    expect(writes).toEqual([1200, 1500]);
  });

  it('should limit the buffer to 2000 pixels and keep two pixels for an empty element', async () => {
    const env = stubEnv();
    const { canvas } = await mount();
    env.runFrame(0);
    expect(env.gl['viewport']).toHaveBeenCalledWith(0, 0, 2, 2);
    size(canvas, 4000, 1000);
    env.runFrame(16);
    expect(env.gl['viewport']).toHaveBeenCalledWith(0, 0, 2000, 500);
  });

  it('should draw exactly one frame under reduced motion', async () => {
    const env = stubEnv({ reduced: true });
    const { fixture, host, canvas } = await mount();
    size(canvas, 800, 400);
    env.runFrame(0);
    await fixture.whenStable();
    expect(env.gl['viewport']).toHaveBeenCalledTimes(1);
    expect(host).toHaveAttribute('data-fluid', 'live');
    expect(env.pending()).toBe(0);
  });

  it('should stop animating when reduced motion is switched on while the page is open', async () => {
    const env = stubEnv();
    const { fixture, canvas } = await mount();
    size(canvas, 800, 400);
    env.runFrame(0);
    expect(env.pending()).toBe(1);
    env.setReduced(true);
    env.runFrame(16);
    const drawn = env.gl['viewport']!.mock.calls.length;
    env.runFrame(32);
    expect(env.gl['viewport']).toHaveBeenCalledTimes(drawn);
    env.setReduced(false);
    env.runFrame(48);
    expect(env.gl['viewport']!.mock.calls.length).toBeGreaterThan(drawn);
    fixture.destroy();
  });

  it('should lose its context and leave no pending frame on destroy', async () => {
    const env = stubEnv();
    const { fixture } = await mount();
    env.runFrame(0);
    expect(env.pending()).toBe(1);
    fixture.destroy();
    expect(env.loseContext).toHaveBeenCalledTimes(1);
    expect(env.pending()).toBe(0);
  });
});
