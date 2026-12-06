import type { SheriffConfig } from '@softarc/sheriff-core';

export const config: SheriffConfig = {
  entryFile: 'projects/ui/src/public-api.ts',
  enableBarrelLess: true,
  modules: {
    'projects/ui/<entry>': 'component:<entry>',
  },
  depRules: {
    root: ['component:*'],
    'component:button': ['component:external-icon', 'component:fluid'],
    'component:text-link': ['component:external-icon'],
    'component:link-row': ['component:text-link'],
    'component:badge': ['component:fluid'],
    'component:tech-list': ['component:tech-badge'],
    'component:*': [],
  },
};
