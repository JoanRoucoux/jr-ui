import type { Preview } from '@storybook/angular-vite';

import '../projects/ui/styles/fonts.css';
import './preview.css';

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    a11y: { test: 'error' },
    options: {
      storySort: {
        order: ['Foundations', ['Overview', 'Colors', 'Typography', 'Fluid'], 'Components'],
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;
