import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    colorPrimary: '#15153f',
    colorSecondary: '#2a3bff',
    appBg: '#efeff7',
    appContentBg: '#ffffff',
    appBorderColor: 'rgba(21, 21, 63, 0.12)',
    textColor: '#15153f',
    textMutedColor: '#4a4a75',
    fontBase: "Geist, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
    brandTitle: 'JR UI',
    brandUrl: './',
  }),
});
