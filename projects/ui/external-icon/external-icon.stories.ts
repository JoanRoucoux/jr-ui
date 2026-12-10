import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrExternalIcon } from './external-icon';

type IconArgs = { newTabLabel: string };

const meta: Meta<IconArgs> = {
  title: 'Components/ExternalIcon',
  decorators: [moduleMetadata({ imports: [JrExternalIcon] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The small "opens in a new tab" arrow shown after the label of an external link or button.',
          '',
          '#### When to use',
          '',
          '* Place it last in an inline flex parent, so the parent `gap` spaces it.',
          '* Let it inherit the text color and size its parent through the font size.',
          '',
          '#### When not to use',
          '',
          '* Do not set a width or height on it, size it through the font size.',
          '* Do not use it for links that stay in the same tab.',
          '',
          '#### Accessibility',
          '',
          '* The SVG is `aria-hidden`. Pass `newTabLabel` so the new tab behaviour is announced.',
          '* Button, TextLink and LinkRow forward their own `newTabLabel` input to it.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<span class="ac-size">Label<jr-external-icon [newTabLabel]="newTabLabel" /></span>`,
    styles: [
      `.ac-size { box-sizing: border-box; display: inline-flex; align-items: center; gap: 8px; padding: 32px; color: var(--text-primary); font-family: var(--font-sans); line-height: 1.2; }`,
    ],
  }),
  args: { newTabLabel: '(nouvel onglet)' },
  argTypes: {
    newTabLabel: { control: 'text', description: 'Visually hidden text after the icon.' },
  },
};

export default meta;
type Story = StoryObj<IconArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { sizes: [14, 16, 24, 40], tab: '(nouvel onglet)' },
    template: `
      <div class="ac-row">
        @for (size of sizes; track size; let i = $index) {
          <span class="ac-size" [style.fontSize.px]="size">{{ size }}px<jr-external-icon [newTabLabel]="i === 0 ? tab : undefined" /></span>
        }
      </div>
    `,
    styles: [
      `.ac-row { box-sizing: border-box; display: flex; align-items: center; gap: 32px; padding: 32px; color: var(--text-primary); font-family: var(--font-sans); line-height: 1.2; }`,
      `.ac-row span.ac-size { box-sizing: border-box; display: inline-flex; align-items: center; gap: 8px; }`,
    ],
  }),
};
