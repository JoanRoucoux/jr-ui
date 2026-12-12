import { type Mock, vi } from 'vitest';

import { FluidLoop } from './loop';

export type Observer = {
  callback: IntersectionObserverCallback;
  observed: Element[];
  disconnect: () => void;
};

export type Harness = {
  loop: FluidLoop;
  frames: Map<number, FrameRequestCallback>;
  cancel: Mock<(id: number) => boolean>;
  observers: Observer[];
  runFrame: (ms: number) => void;
  report: (observer: Observer, target: Element, isIntersecting: boolean) => void;
  matchMedia: Mock<() => Media>;
  media: Media;
  changeMotion: (reduced: boolean) => void;
};

export type Media = {
  matches: boolean;
  listeners: Set<(event: { matches: boolean }) => void>;
  addEventListener: Mock<(type: string, listener: (event: { matches: boolean }) => void) => void>;
  removeEventListener: Mock<(type: string, listener: (event: { matches: boolean }) => void) => void>;
};

export type TestLayer = { element: HTMLDivElement; draw: Mock<(seconds: number) => void> };

export const removers: (() => void)[] = [];

export const harness = (options: { reduced?: boolean; reportOnObserve?: boolean } = {}): Harness => {
  const frames = new Map<number, FrameRequestCallback>();
  let nextId = 1;
  const cancel = vi.fn((id: number) => frames.delete(id));
  const observers: Observer[] = [];
  const report = (observer: Observer, target: Element, isIntersecting: boolean): void =>
    observer.callback([{ target, isIntersecting } as IntersectionObserverEntry], {} as never);

  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frames.set(nextId, callback);
    return nextId++;
  });
  vi.stubGlobal('cancelAnimationFrame', cancel);
  const media: Media = {
    matches: options.reduced ?? false,
    listeners: new Set(),
    addEventListener: vi.fn((_type, listener) => void media.listeners.add(listener)),
    removeEventListener: vi.fn((_type, listener) => void media.listeners.delete(listener)),
  };
  const matchMedia = vi.fn(() => media);
  const changeMotion = (reduced: boolean): void => {
    media.matches = reduced;
    [...media.listeners].forEach((listener) => listener({ matches: reduced }));
  };
  vi.stubGlobal('matchMedia', matchMedia);
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      readonly #observer: Observer;
      constructor(callback: IntersectionObserverCallback) {
        this.#observer = { callback, observed: [], disconnect: vi.fn() as () => void };
        observers.push(this.#observer);
      }
      observe(element: Element): void {
        this.#observer.observed.push(element);
        if (options.reportOnObserve ?? true) {
          report(this.#observer, element, true);
        }
      }
      unobserve(element: Element): void {
        this.#observer.observed = this.#observer.observed.filter((e) => e !== element);
      }
      disconnect(): void {
        this.#observer.disconnect();
      }
    },
  );

  const loop = new FluidLoop();
  const add = loop.add.bind(loop);
  loop.add = (added) => {
    const remove = add(added);
    removers.push(remove);
    return remove;
  };
  const runFrame = (ms: number): void => {
    const pending = [...frames.values()];
    frames.clear();
    for (const run of pending) {
      run(ms);
    }
  };
  return { loop, frames, cancel, observers, runFrame, report, matchMedia, media, changeMotion };
};

export const layer = (): TestLayer => ({
  element: document.createElement('div'),
  draw: vi.fn<(seconds: number) => void>(),
});
