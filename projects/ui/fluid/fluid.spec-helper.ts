import { TestBed } from '@angular/core/testing';

import { type Mock, vi } from 'vitest';

import { FluidLoop } from './internal/loop';

export type Env = {
  runFrame: (ms: number) => void;
  pending: () => number;
  setReduced: (reduced: boolean) => void;
  loseContext: Mock;
  gl: Record<string, Mock>;
  context2d: Record<string, Mock | string>;
  webglCanvases: () => HTMLCanvasElement[];
};

export const stubEnv = (options: { webgl?: boolean; context2d?: boolean; reduced?: boolean } = {}): Env => {
  const { webgl = true, context2d = true, reduced = false } = options;
  const frames = new Map<number, FrameRequestCallback>();
  const owned = new Set<number>();
  let next = 1;
  let inLoop = false;
  const inside = <T>(run: () => T): T => {
    const before = inLoop;
    inLoop = true;
    try {
      return run();
    } finally {
      inLoop = before;
    }
  };
  const add = FluidLoop.prototype.add;
  vi.spyOn(FluidLoop.prototype, 'add').mockImplementation(function (this: FluidLoop, layer) {
    const draw = (seconds: number): void => {
      const before = inLoop;
      inLoop = false;
      try {
        layer.draw(seconds);
      } finally {
        inLoop = before;
      }
    };
    return inside(() => add.call(this, { element: layer.element, draw }));
  });
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frames.set(next, callback);
    if (inLoop) {
      owned.add(next);
    }
    return next++;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
  const media = {
    matches: reduced,
    listeners: new Set<(event: { matches: boolean }) => void>(),
    addEventListener(_type: string, listener: (event: { matches: boolean }) => void): void {
      media.listeners.add(listener);
    },
    removeEventListener(_type: string, listener: (event: { matches: boolean }) => void): void {
      media.listeners.delete(listener);
    },
  };
  vi.stubGlobal('matchMedia', () => media);
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      readonly #callback: IntersectionObserverCallback;
      constructor(callback: IntersectionObserverCallback) {
        this.#callback = callback;
      }
      observe(target: Element): void {
        this.#callback([{ target, isIntersecting: true } as IntersectionObserverEntry], {} as never);
      }
      unobserve(): void {
        return;
      }
      disconnect(): void {
        return;
      }
    },
  );
  Object.defineProperty(document, 'fonts', { value: { ready: Promise.resolve() }, configurable: true });

  const loseContext = vi.fn();
  const gl: Record<string, Mock> = {
    getProgramParameter: vi.fn(() => true),
    getUniformLocation: vi.fn(() => ({})),
    getExtension: vi.fn(() => ({ loseContext })),
    viewport: vi.fn(),
    uniform1f: vi.fn(),
    uniform4f: vi.fn(),
  };
  const glProxy = new Proxy(gl, { get: (target, key: string) => (key in target ? target[key] : vi.fn()) });
  const drawing: Record<string, Mock | string> = {
    filter: '',
    drawImage: vi.fn(),
    fillText: vi.fn(),
    clearRect: vi.fn(),
    measureText: vi.fn(() => ({ fontBoundingBoxAscent: 10, fontBoundingBoxDescent: 2 })),
  };
  const webglCanvases: HTMLCanvasElement[] = [];
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(function (
    this: HTMLCanvasElement,
    type: string,
  ) {
    if (type === 'webgl') {
      if (!webgl) {
        return null;
      }
      webglCanvases.push(this);
      return glProxy;
    }
    return context2d ? drawing : null;
  } as never);
  vi.spyOn(window, 'getComputedStyle').mockReturnValue({
    fontSize: '40px',
    fontWeight: '800',
    fontFamily: 'Test',
    letterSpacing: '-1px',
  } as CSSStyleDeclaration);
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);

  const runFrame = (ms: number): void => {
    const pending = [...frames.entries()];
    frames.clear();
    pending.forEach(([id, callback]) => (owned.has(id) ? inside(() => callback(ms)) : callback(ms)));
  };
  return {
    runFrame,
    pending: () => [...frames.keys()].filter((id) => owned.has(id)).length,
    setReduced: (value) => {
      media.matches = value;
      media.listeners.forEach((listener) => listener({ matches: value }));
    },
    loseContext,
    gl,
    context2d: drawing,
    webglCanvases: () => webglCanvases,
  };
};

export const size = (element: HTMLElement, width: number, height: number): void => {
  Object.defineProperty(element, 'clientWidth', { value: width, configurable: true });
  Object.defineProperty(element, 'clientHeight', { value: height, configurable: true });
};

export const flush = async (): Promise<void> => {
  await vi.dynamicImportSettled();
  await Promise.resolve();
  await Promise.resolve();
};

export const resetEnv = (): void => {
  TestBed.resetTestingModule();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(document, 'fonts');
};
