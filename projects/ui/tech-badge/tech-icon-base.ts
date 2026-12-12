import { InjectionToken, type Provider } from '@angular/core';

export const JR_TECH_ICON_BASE = new InjectionToken<string>('JR_TECH_ICON_BASE', {
  providedIn: 'root',
  factory: () => '/tech/',
});

export const provideJrTechIconBase = (base: string): Provider => ({ provide: JR_TECH_ICON_BASE, useValue: base });
