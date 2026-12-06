import { afterEach, describe, expect, it, vi } from 'vitest';

import { ATLAS_SIZE, FluidAtlas, fluidAtlas } from './atlas';

const stubWebGL = (): {
  gl: Record<string, ReturnType<typeof vi.fn>>;
  loseContext: ReturnType<typeof vi.fn>;
  canvas: () => HTMLCanvasElement;
} => {
  const loseContext = vi.fn();
  const own: Record<string, ReturnType<typeof vi.fn>> = {
    getProgramParameter: vi.fn(() => true),
    getUniformLocation: vi.fn(() => ({})),
    getExtension: vi.fn(() => ({ loseContext })),
    drawArrays: vi.fn(),
    viewport: vi.fn(),
    uniform2f: vi.fn(),
  };
  const gl = new Proxy(own, {
    get: (target, key: string) => (key in target ? target[key] : vi.fn()),
  });
  const spy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation((() => gl) as never);
  return { gl: own, loseContext, canvas: () => spy.mock.contexts[0] as HTMLCanvasElement };
};

describe('FluidAtlas', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should be shared', () => {
    expect(fluidAtlas()).toBe(fluidAtlas());
  });

  it('should render into a square canvas', () => {
    const { gl } = stubWebGL();
    const canvas = new FluidAtlas().render(192, 108, { seconds: 40 });
    expect(canvas).toBeInstanceOf(HTMLCanvasElement);
    expect(canvas!.width).toBe(ATLAS_SIZE);
    expect(canvas!.height).toBe(ATLAS_SIZE);
    expect(gl['uniform2f']).toHaveBeenCalledWith(expect.anything(), 192, 108);
    expect(gl['viewport']).toHaveBeenCalledWith(0, 0, 192, 108);
  });

  it('should reuse the same canvas', () => {
    stubWebGL();
    const atlas = new FluidAtlas();
    expect(atlas.render(10, 10, { seconds: 40 })).toBe(atlas.render(20, 20, { seconds: 41 }));
  });

  it('should return undefined without WebGL', () => {
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext');
    const atlas = new FluidAtlas();
    expect(atlas.render(192, 108, { seconds: 40 })).toBeUndefined();
    expect(atlas.render(192, 108, { seconds: 40 })).toBeUndefined();
    expect(getContext).toHaveBeenCalledTimes(1);
  });

  it('should return undefined after a lost context', () => {
    const { canvas } = stubWebGL();
    const atlas = new FluidAtlas();
    expect(atlas.render(192, 108, { seconds: 40 })).toBeDefined();
    canvas().dispatchEvent(new Event('webglcontextlost'));
    expect(atlas.render(192, 108, { seconds: 40 })).toBeUndefined();
  });

  it('should lose its context when the last user releases it and render again after', () => {
    const { loseContext } = stubWebGL();
    const atlas = new FluidAtlas();
    const first = atlas.retain();
    const second = atlas.retain();
    atlas.render(10, 10, { seconds: 40 });
    first();
    first();
    expect(loseContext).not.toHaveBeenCalled();
    second();
    expect(loseContext).toHaveBeenCalledTimes(1);
    expect(atlas.render(10, 10, { seconds: 40 })).toBeDefined();
  });

  it('should release without ever rendering', () => {
    const atlas = new FluidAtlas();
    expect(() => atlas.retain()()).not.toThrow();
  });

  it('should forget a lost context once released', () => {
    const { canvas } = stubWebGL();
    const atlas = new FluidAtlas();
    const release = atlas.retain();
    atlas.render(10, 10, { seconds: 40 });
    canvas().dispatchEvent(new Event('webglcontextlost'));
    expect(atlas.render(10, 10, { seconds: 40 })).toBeUndefined();
    release();
    expect(atlas.render(10, 10, { seconds: 40 })).toBeDefined();
  });
});
