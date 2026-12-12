import type { StorybookConfig } from '@storybook/angular-vite';
import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../projects/ui/docs/**/*.mdx', '../projects/ui/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  framework: {
    name: '@storybook/angular-vite',
    options: { compodoc: false },
  },
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      build: { cssMinify: false },
      resolve: {
        alias: [
          {
            find: /^@joanroucoux\/jr-ui\/(?!styles\/)(.+)$/,
            replacement: `${fileURLToPath(new URL('../projects/ui', import.meta.url))}/$1`,
          },
        ],
      },
    }),
  staticDirs: ['../public', { from: '../projects/ui/styles/tech', to: '/tech' }],
  features: {
    sidebarOnboardingChecklist: false,
    menuOnboardingChecklist: false,
  },
};

export default config;
