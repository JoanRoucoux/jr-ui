import type { SheriffConfig } from '@sheriff-arch/sheriff-core';

export const config: SheriffConfig = {
  entryFile: 'projects/ui/src/public-api.ts',
  enableBarrelLess: true,
  modules: {
    'projects/ui/<entry>': 'component:<entry>',
  },
  depRules: {
    root: ['component:*'],
    'component:button': ['component:external-icon'],
    'component:text-link': ['component:external-icon'],
    'component:link-row': ['component:navigate', 'component:text-link'],
    'component:nav-pill': ['component:navigate'],
    'component:lang-switch': ['component:navigate'],
    'component:footer-bar': ['component:navigate'],
    'component:tech-list': ['component:tech-badge'],
    'component:section': ['component:section-head'],
    'component:section-head': ['component:fluid'],
    'component:fluid-stage': ['component:fluid'],
    'component:project-card': ['component:glass-card', 'component:link-row', 'component:tech-list'],
    'component:certification-card': ['component:external-icon', 'component:glass-card'],
    'component:article-list': ['component:glass-card', 'component:tech-list', 'component:text-link'],
    'component:skill-rows': ['component:glass-card', 'component:tech-list'],
    'component:timeline': ['component:figure-tile', 'component:glass-card', 'component:tech-list'],
    'component:showcase': ['component:glass-card', 'component:link-row', 'component:tech-list'],
    'component:hero-intro': ['component:badge'],
    'component:*': [],
  },
};
