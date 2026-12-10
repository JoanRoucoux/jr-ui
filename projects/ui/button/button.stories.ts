import { JrFluidBackdrop } from '@joanroucoux/jr-ui/fluid';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrButton, type JrButtonVariant } from './button';

type ButtonArgs = { variant: JrButtonVariant; external: boolean; newTabLabel: string; label: string };

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  decorators: [moduleMetadata({ imports: [JrButton, JrFluidBackdrop] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The pill button, in a white solid, a light glass and a dark glass variant, on an anchor or a native button.',
          '',
          '#### When to use',
          '',
          '* `solid` and `glass-dark` on the fluid, `glass` on the light page.',
          '* An anchor with `href` for navigation and a native button with a click handler for actions.',
          '',
          '#### When not to use',
          '',
          '* `glass` on the dark fluid or `glass-dark` on the light page.',
          '* Movement on hover or press: states are colors only.',
          '',
          '#### Accessibility',
          '',
          '* Link buttons are real anchors, action buttons are real buttons: set `type="button"` on a native button.',
          '* An external anchor opens a new tab (`target="_blank"`, `rel="noopener"`), so pass `newTabLabel`. On a native button `external` only shows the icon.',
          '* The focus ring is visible on all variants.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="ac-stage"><a jr-button href="#target" [variant]="variant" [external]="external" [newTabLabel]="newTabLabel">{{ label }}</a></div>`,
    styles: [`.ac-stage { box-sizing: border-box; padding: 40px; line-height: 1.2; }`],
  }),
  args: { variant: 'glass', external: false, newTabLabel: '(nouvel onglet)', label: 'Voir le code' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'glass', 'glass-dark'], description: 'Look of the button.' },
    external: { control: 'boolean', description: 'Adds target, rel and the icon on an anchor.' },
    newTabLabel: { control: 'text', description: 'Hidden text announced after the label when external.' },
    label: { control: 'text', description: 'Projected label.' },
  },
};

export default meta;
type Story = StoryObj<ButtonArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { tab: '(nouvel onglet)' },
    template: `
      <div class="ac-stack">
        <div class="ac-block">
          <div class="ac-row">
            <button jr-button variant="glass" type="button">Voir plus de projets</button>
            <a jr-button variant="glass" href="#projets">Voir le code</a>
            <a jr-button variant="glass" href="https://example.com" [external]="true" [newTabLabel]="tab">Storybook</a>
          </div>
        </div>
        <div class="ac-block ac-night">
          <div jr-fluid-backdrop [edge]="1"></div>
          <div class="ac-row">
            <a jr-button variant="solid" href="#contact">M’écrire</a>
            <a jr-button variant="glass-dark" href="https://example.com/cv.pdf" [external]="true" [newTabLabel]="tab">Télécharger le CV</a>
            <button jr-button variant="solid" type="button">Action</button>
          </div>
        </div>
      </div>
    `,
    styles: [
      `.ac-stack { box-sizing: border-box; display: grid; gap: 24px; padding: 24px; line-height: 1.2; }`,
      `.ac-block { box-sizing: border-box; position: relative; isolation: isolate; overflow: hidden; border-radius: 28px; padding: 40px; }`,
      `.ac-night { background: var(--surface-fluid); }`,
      `.ac-row { box-sizing: border-box; position: relative; z-index: 2; display: flex; flex-wrap: wrap; gap: 12px; }`,
    ],
  }),
};
