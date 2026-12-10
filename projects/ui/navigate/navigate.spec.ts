import { Injector } from '@angular/core';

import { describe, expect, it, vi } from 'vitest';

import { JR_NAVIGATE, jrNavigateOnClick, provideJrNavigate } from './navigate';

const anchor = (attributes: Record<string, string | undefined> = { href: '/local#part' }): HTMLAnchorElement => {
  const element = document.createElement('a');
  for (const [name, value] of Object.entries(attributes)) if (value !== undefined) element.setAttribute(name, value);
  return element;
};

const click = (element: HTMLAnchorElement, init: MouseEventInit = {}): MouseEvent => {
  const event = new MouseEvent('click', { cancelable: true, button: 0, ...init });
  element.addEventListener('click', (e) => jrNavigateOnClick(e, handler), { once: true });
  element.dispatchEvent(event);
  return event;
};

const handler = vi.fn<(url: string) => void>();

describe('navigate', () => {
  beforeEach(() => handler.mockClear());

  it('should provide the handler built by the factory', () => {
    const injector = Injector.create({ providers: [provideJrNavigate(() => handler)] });
    expect(injector.get(JR_NAVIGATE)).toBe(handler);
  });

  it('should hand a plain primary click to the handler with the href as written', () => {
    const event = click(anchor());
    expect(handler).toHaveBeenCalledExactlyOnceWith('/local#part');
    expect(event.defaultPrevented).toBe(true);
  });

  it.each([{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }])(
    'should not intercept a modified or non primary click %o',
    (init) => {
      const event = click(anchor(), init);
      expect(handler).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    },
  );

  it.each([
    { href: '/local', target: '_blank' },
    { href: 'https://example.com/' },
    { href: '//example.com/' },
    { href: 'mailto:someone@example.com' },
    { href: '/local', target: 'frame' },
    {},
  ])('should not intercept %o', (attributes) => {
    const event = click(anchor(attributes));
    expect(handler).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it('should accept an explicit _self target', () => {
    click(anchor({ href: '/local', target: '_self' }));
    expect(handler).toHaveBeenCalledExactlyOnceWith('/local');
  });

  it('should not intercept an already prevented click', () => {
    const element = anchor();
    element.addEventListener('click', (e) => e.preventDefault(), { once: true });
    click(element);
    expect(handler).not.toHaveBeenCalled();
  });

  it('should do nothing without a handler', () => {
    const element = anchor();
    const event = new MouseEvent('click', { cancelable: true, button: 0 });
    element.addEventListener('click', (e) => jrNavigateOnClick(e, null), { once: true });
    element.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });
});
