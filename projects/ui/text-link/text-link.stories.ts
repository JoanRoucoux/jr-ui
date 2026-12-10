import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrTextLink } from './text-link';

type LinkArgs = { external: boolean; describedBy: string; newTabLabel: string; label: string };

const meta: Meta<LinkArgs> = {
  title: 'Components/TextLink',
  decorators: [moduleMetadata({ imports: [JrTextLink] })],
  parameters: {
    docs: {
      description: {
        component: [
          'An inline link in semibold small text with a bottom border underline, optionally followed by the external arrow.',
          '',
          '#### When to use',
          '',
          '* For secondary links under a card.',
          '* With short labels, so a LinkRow wraps cleanly.',
          '',
          '#### When not to use',
          '',
          '* As a button: use Button for actions.',
          '* With movement on hover.',
          '',
          '#### Accessibility',
          '',
          '* Use `describedBy` to tie a link to the item it belongs to when several links share the same label.',
          '* External links open a new tab (`target="_blank"`, `rel="noopener"`) and announce it through `newTabLabel`.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="ac-pad">
        <a jr-text-link href="https://example.com" [external]="external" [describedBy]="describedBy || undefined" [newTabLabel]="newTabLabel">{{ label }}</a>
        <p id="ac-hint" class="ac-hint">Décrit par ce texte</p>
      </div>
    `,
    styles: [
      `.ac-pad { box-sizing: border-box; line-height: 1.2; display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); padding: 40px; color: var(--text-primary); }`,
      `.ac-hint { box-sizing: border-box; margin: 0; font-family: var(--font-sans); font-size: 15px; color: var(--text-secondary); }`,
    ],
  }),
  args: { external: true, describedBy: 'ac-hint', newTabLabel: '(nouvel onglet)', label: 'Storybook' },
  argTypes: {
    external: { control: 'boolean', description: 'Adds target, rel and the icon.' },
    describedBy: { control: 'text', description: 'Id of the element describing the link.' },
    newTabLabel: { control: 'text', description: 'Hidden text announced after the label when external.' },
    label: { control: 'text', description: 'Projected label.' },
  },
};

export default meta;
type Story = StoryObj<LinkArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { tab: '(nouvel onglet)' },
    template: `
      <div class="ac-pad">
        <a jr-text-link href="#projets">Voir le code</a>
        <a jr-text-link href="https://example.com" [external]="true" [newTabLabel]="tab">Code du back</a>
        <a jr-text-link href="https://example.com/sb" [external]="true" describedBy="ac-hint" [newTabLabel]="tab">Storybook</a>
        <p id="ac-hint" class="ac-hint">Décrit par ce texte</p>
      </div>
    `,
    styles: [
      `.ac-pad { box-sizing: border-box; line-height: 1.2; display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); padding: 40px; color: var(--text-primary); }`,
      `.ac-hint { box-sizing: border-box; margin: 0; font-family: var(--font-sans); font-size: 15px; color: var(--text-secondary); }`,
    ],
  }),
};
