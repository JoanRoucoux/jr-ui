import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrFluidBackdrop } from './fluid';

type BackdropArgs = { edge: 1 | -1 };

const meta: Meta<BackdropArgs> = {
  title: 'Components/FluidBackdrop',
  decorators: [moduleMetadata({ imports: [JrFluidBackdrop] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The WebGL fluid used as the background of a block, with an animated wave edge at the bottom or the top.',
          '',
          '#### When to use',
          '',
          '* As the background of a dark hero or contact block, inside a `position: relative` parent that gives the size.',
          '* With `jr-glass-dark` cards on top of it.',
          '',
          '#### When not to use',
          '',
          '* Where the parent has no explicit size: the backdrop fills it.',
          '* To carry meaning: the flat fallback is plain night, so no information may depend on the fluid colors.',
          '',
          '#### Accessibility',
          '',
          '* Decorative: `aria-hidden="true"` and `pointer-events: none`.',
          '* Content on top must meet contrast against the darkest and the brightest fluid colors.',
          '* `data-fluid` is `pending` before the first frame, `live` once drawn and `flat` without WebGL or after a lost context. Under reduced motion exactly one frame is drawn.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="fx-block"><div jr-fluid-backdrop [edge]="edge"></div></div>`,
    styles: [
      `.fx-block { box-sizing: border-box; line-height: 1; position: relative; height: 320px; border-radius: 28px; overflow: hidden; }`,
    ],
  }),
  args: { edge: 1 },
  argTypes: {
    edge: {
      control: 'inline-radio',
      options: [1, -1],
      description: '`1` puts the wave at the bottom, `-1` at the top.',
    },
  },
};

export default meta;
type Story = StoryObj<BackdropArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    template: `
      <div class="fx-stack">
        <div class="fx-block"><div jr-fluid-backdrop [edge]="1"></div></div>
        <div class="fx-block"><div jr-fluid-backdrop [edge]="-1"></div></div>
      </div>
    `,
    styles: [
      `
        .fx-stack, .fx-block { box-sizing: border-box; line-height: 1; }
        .fx-stack { display: grid; gap: 24px; width: 1440px; }
        .fx-block { position: relative; width: 1440px; height: 600px; border-radius: 28px; overflow: hidden; }
      `,
    ],
  }),
};
