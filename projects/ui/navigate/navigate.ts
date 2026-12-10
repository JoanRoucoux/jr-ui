import { InjectionToken, type Provider } from '@angular/core';

export type JrNavigateHandler = (url: string) => void;

export const JR_NAVIGATE = new InjectionToken<JrNavigateHandler>('JR_NAVIGATE');

export const provideJrNavigate = (factory: () => JrNavigateHandler): Provider => ({
  provide: JR_NAVIGATE,
  useFactory: factory,
});

const ABSOLUTE_URL = /^([a-z][a-z0-9+.-]*:|\/\/)/i;

export const jrNavigateOnClick = (event: MouseEvent, handler: JrNavigateHandler | null | undefined): void => {
  if (!handler || event.defaultPrevented || event.button !== 0) return;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const anchor = event.currentTarget as HTMLAnchorElement | null;
  const target = anchor?.getAttribute('target');
  if (target && target !== '_self') return;
  const url = anchor?.getAttribute('href');
  if (!url || ABSOLUTE_URL.test(url)) return;
  event.preventDefault();
  handler(url);
};
