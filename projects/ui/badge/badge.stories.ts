import { JrFluidBackdrop } from '@joanroucoux/jr-ui/fluid';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrBadge, type JrBadgeStatus } from './badge';

type BadgeArgs = { status: JrBadgeStatus; label: string };

const meta: Meta<BadgeArgs> = {
  title: 'Components/Badge',
  decorators: [moduleMetadata({ imports: [JrBadge, JrFluidBackdrop] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The availability pill: dark glass, a pulsing dot and a short status text.',
          '',
          '#### When to use',
          '',
          '* On the dark fluid only.',
          '* With one short sentence of text.',
          '',
          '#### When not to use',
          '',
          '* To make it move, tilt or react to hover: it is not interactive.',
          '* On the light page.',
          '',
          '#### Accessibility',
          '',
          '* The dot is decorative, the meaning is carried by the text: color alone never conveys the status.',
          '* With reduced motion the dot animation runs once.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="ac-block"><p jr-badge [status]="status">{{ label }}</p></div>`,
    styles: [
      `.ac-block { box-sizing: border-box; line-height: 1.2; border-radius: 28px; padding: 40px; background: var(--surface-fluid); }`,
    ],
  }),
  args: { status: 'available', label: 'Disponible pour une mission' },
  argTypes: {
    status: { control: 'inline-radio', options: ['available', 'away'], description: 'Color of the dot.' },
    label: { control: 'text', description: 'Projected status text.' },
  },
};

export default meta;
type Story = StoryObj<BadgeArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    template: `
      <div class="ac-stack">
        <div class="ac-block">
          <div jr-fluid-backdrop [edge]="1"></div>
          <div class="ac-row">
            <p jr-badge status="available">Disponible pour une mission</p>
            <p jr-badge status="away">En mission, prochaine disponibilité à préciser</p>
          </div>
        </div>
      </div>
    `,
    styles: [
      `.ac-stack { box-sizing: border-box; padding: 24px; line-height: 1.2; }`,
      `.ac-block { box-sizing: border-box; position: relative; isolation: isolate; overflow: hidden; border-radius: 28px; padding: 40px; background: var(--surface-fluid); }`,
      `.ac-row { box-sizing: border-box; position: relative; z-index: 2; display: flex; flex-wrap: wrap; gap: 16px; }`,
    ],
  }),
};
