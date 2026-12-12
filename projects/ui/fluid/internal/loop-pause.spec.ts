import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { harness, layer, removers } from './loop.spec-helper';

describe('FluidLoop pause and motion preference', () => {
  beforeEach(() => {
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  });

  afterEach(() => {
    removers.splice(0).forEach((remove) => remove());
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('should cancel its frame when every layer is offscreen and resume when one returns', () => {
    const { loop, runFrame, report, observers, frames, cancel } = harness();
    const a = layer();
    const b = layer();
    loop.add(a);
    loop.add(b);
    expect(frames.size).toBe(1);
    report(observers[0]!, a.element, false);
    expect(frames.size).toBe(1);
    expect(cancel).not.toHaveBeenCalled();
    report(observers[0]!, b.element, false);
    expect(frames.size).toBe(0);
    expect(cancel).toHaveBeenCalledTimes(1);
    runFrame(1000);
    expect(a.draw).not.toHaveBeenCalled();
    report(observers[0]!, b.element, true);
    expect(frames.size).toBe(1);
    runFrame(2000);
    expect(b.draw).toHaveBeenCalledWith(42);
    expect(a.draw).not.toHaveBeenCalled();
  });

  it('should stop requesting frames while the tab is hidden and resume on return', () => {
    const hidden = vi.spyOn(document, 'hidden', 'get');
    const { loop, runFrame, frames } = harness();
    const a = layer();
    loop.add(a);
    expect(frames.size).toBe(1);
    hidden.mockReturnValue(true);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(frames.size).toBe(0);
    hidden.mockReturnValue(false);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(frames.size).toBe(1);
    runFrame(3000);
    expect(a.draw).toHaveBeenCalledWith(43);
  });

  it('should not start a frame for a layer added while the tab is hidden', () => {
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    const { loop, frames } = harness();
    loop.add(layer());
    expect(frames.size).toBe(0);
  });

  it('should stop the loops when motion becomes reduced while the page is open', () => {
    const { loop, runFrame, frames, changeMotion } = harness();
    const a = layer();
    loop.add(a);
    runFrame(1000);
    expect(a.draw).toHaveBeenLastCalledWith(41);
    changeMotion(true);
    expect(loop.still).toBe(true);
    runFrame(2000);
    expect(a.draw).toHaveBeenLastCalledWith(40);
    expect(a.draw).toHaveBeenCalledTimes(2);
    expect(frames.size).toBe(0);
    window.dispatchEvent(new Event('resize'));
    runFrame(0);
    expect(a.draw).toHaveBeenCalledTimes(3);
  });

  it('should restart the loops when motion becomes allowed again', () => {
    const { loop, runFrame, frames, changeMotion } = harness({ reduced: true });
    const a = layer();
    loop.add(a);
    runFrame(0);
    changeMotion(false);
    expect(loop.still).toBe(false);
    expect(frames.size).toBe(1);
    runFrame(4000);
    expect(a.draw).toHaveBeenLastCalledWith(44);
    expect(frames.size).toBe(1);
    window.dispatchEvent(new Event('resize'));
    expect(frames.size).toBe(1);
    runFrame(5000);
    expect(a.draw).toHaveBeenCalledTimes(3);
  });

  it('should stop listening to the motion preference when the last layer leaves', () => {
    const { loop, media } = harness();
    const remove = loop.add(layer());
    expect(media.listeners.size).toBe(1);
    remove();
    expect(media.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function));
    expect(media.listeners.size).toBe(0);
  });
});
