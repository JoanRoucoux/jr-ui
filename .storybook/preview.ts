import type { Preview } from '@storybook/angular-vite';

import '../projects/ui/styles/fonts.css';
import './preview.css';
import { testRunAnnotations } from './test-run';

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
  beforeEach: testRunAnnotations.beforeEach,
  afterEach: testRunAnnotations.afterEach,
};

export default preview;
