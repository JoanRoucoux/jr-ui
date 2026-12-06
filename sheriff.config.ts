import type { SheriffConfig } from '@softarc/sheriff-core';

export const config: SheriffConfig = {
  entryFile: 'projects/ui/src/public-api.ts',
  enableBarrelLess: true,
  modules: {
    'projects/ui/<entry>': 'component:<entry>',
  },
  depRules: {
    root: ['component:*'],
    'component:*': [],
  },
};
