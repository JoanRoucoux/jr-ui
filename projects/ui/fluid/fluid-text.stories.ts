import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrFluidText } from './fluid';

type TextArgs = { index: number; title: string };

const meta: Meta<TextArgs> = {
  title: 'Components/FluidText',
  decorators: [moduleMetadata({ imports: [JrFluidText] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A section title whose letters are filled with the blurred fluid, falling back to plain ink.',
          '',
          '#### When to use',
          '',
          '* For section titles on the light page.',
          '* With a distinct `index` per title on the same screen, so neighbouring titles differ.',
          '',
          '#### When not to use',
          '',
          '* On dark or fluid backgrounds: it is the light page treatment.',
          '* With markup inside: the content is a plain string.',
          '',
          '#### Accessibility',
          '',
          '* The title text stays in the DOM as real heading content (transparent when live), so screen readers and selection keep working.',
          '* The canvas is `aria-hidden`. The plain ink fallback keeps contrast on the light page.',
          '* `data-fluid` is `pending` before fonts are ready and the first frame, `live` once painted and `flat` without WebGL or a 2D context. Under reduced motion exactly one frame is drawn.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="fx-titles"><h2 jr-fluid-text [index]="index">{{ title }}</h2></div>`,
    styles: [`.fx-titles { box-sizing: border-box; line-height: 1; padding: 40px 32px; }`],
  }),
  args: { index: 0, title: 'Compétences' },
  argTypes: {
    index: {
      control: 'number',
      description: 'Picks which part of the fluid fills the title (`index * 37 % 120` px).',
    },
    title: { control: 'text', description: 'Projected text content.' },
  },
};

export default meta;
type Story = StoryObj<TextArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: {
      titles: [
        'Compétences',
        'Projets',
        'Expériences',
        'Certifications',
        'Articles',
        'Parlons-en',
        'Mentions légales',
        'Hébergement',
      ],
    },
    template: `
      <div class="fx-titles">
        @for (title of titles; track title; let i = $index) {
          <h2 jr-fluid-text [index]="i">{{ title }}</h2>
        }
      </div>
    `,
    styles: [`.fx-titles { box-sizing: border-box; line-height: 1; display: grid; gap: 28px; padding: 40px 32px; }`],
  }),
};
