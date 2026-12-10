import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrFluidHalo } from './fluid';

type HaloArgs = { animated: boolean; contained: boolean };

const meta: Meta<HaloArgs> = {
  title: 'Components/FluidHalo',
  decorators: [moduleMetadata({ imports: [JrFluidHalo] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The soft blurred fluid halo behind the page, drawn from the shared WebGL atlas in light mode.',
          '',
          '#### When to use',
          '',
          '* Once per page, as the page background, so glass surfaces have a color to pick up.',
          '* With `contained` in a preview or mockup block that is `position: relative` and `isolation: isolate`.',
          '',
          '#### When not to use',
          '',
          '* Several at once: the halo is the page background.',
          '* The fixed variant inside a scrolling container or a mockup frame.',
          '',
          '#### Accessibility',
          '',
          '* Decorative: `aria-hidden="true"`, `pointer-events: none`, behind all content.',
          '* `data-fluid` is `pending` before the first frame (gradients only), `live` once drawn and `flat` without WebGL, after a lost context or when `animated` is false.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="fx-block"><div jr-fluid-halo [animated]="animated" [contained]="contained"></div></div>`,
    styles: [
      `.fx-block { box-sizing: border-box; line-height: 1; position: relative; isolation: isolate; height: 300px; border-radius: 28px; overflow: hidden; background: var(--surface-page); }`,
    ],
  }),
  args: { animated: true, contained: true },
  argTypes: {
    animated: { control: 'boolean', description: '`false` keeps the static gradients and never draws.' },
    contained: {
      control: 'boolean',
      description:
        'Switches the host to `position: absolute` so the halo fills its nearest positioned ancestor instead of the viewport.',
    },
  },
};

export default meta;
type Story = StoryObj<HaloArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    template: `
      <div class="fx-stack">
        <div class="fx-block"><div jr-fluid-halo [contained]="true"></div></div>
        <div class="fx-block"><div jr-fluid-halo [contained]="true" [animated]="false"></div></div>
      </div>
    `,
    styles: [
      `
        .fx-stack, .fx-block { box-sizing: border-box; line-height: 1; }
        .fx-stack { display: grid; gap: 24px; padding: 24px; }
        .fx-block { position: relative; isolation: isolate; height: 300px; border-radius: 28px; overflow: hidden; background: var(--surface-page); }
      `,
    ],
  }),
};
