import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrLinkRow, type JrLinkRowItem } from './link-row';

type RowArgs = { links: JrLinkRowItem[]; newTabLabel: string };

const LINKS: JrLinkRowItem[] = [
  { label: 'Code du back', href: 'https://example.com/back', external: true },
  { label: 'Code du front', href: 'https://example.com/front', external: true },
  { label: 'Storybook', href: 'https://example.com/storybook', external: true },
];

const meta: Meta<RowArgs> = {
  title: 'Components/LinkRow',
  decorators: [moduleMetadata({ imports: [JrLinkRow] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A wrapping row of TextLinks, with the spacing of the link block under a card.',
          '',
          '#### When to use',
          '',
          '* Under a card to list code, demo or documentation links.',
          '',
          '#### When not to use',
          '',
          '* To mix buttons into it: use a Button row for actions.',
          '',
          '#### Accessibility',
          '',
          '* The row is a `p`, links keep their own names.',
          '* Long labels wrap onto the next line instead of overflowing.',
          '* External links open a new tab and announce it through `newTabLabel`.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="ac-pad"><p jr-link-row [links]="links" [newTabLabel]="newTabLabel"></p></div>`,
    styles: [
      `.ac-pad { box-sizing: border-box; line-height: 1.2; padding: 24px 40px 40px; color: var(--text-primary); }`,
    ],
  }),
  args: { links: LINKS, newTabLabel: '(nouvel onglet)' },
  argTypes: {
    links: { control: 'object', description: 'The links: label, href, external and describedBy.' },
    newTabLabel: { control: 'text', description: 'Hidden new tab text forwarded to external links.' },
  },
};

export default meta;
type Story = StoryObj<RowArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { links: LINKS, tab: '(nouvel onglet)' },
    template: `
      <div class="ac-pad">
        <p jr-link-row [links]="links" [newTabLabel]="tab"></p>
        <div class="ac-narrow"><p jr-link-row [links]="links" [newTabLabel]="tab"></p></div>
      </div>
    `,
    styles: [
      `.ac-pad { box-sizing: border-box; line-height: 1.2; padding: 24px 40px 40px; color: var(--text-primary); }`,
      `.ac-narrow { box-sizing: border-box; width: 200px; }`,
    ],
  }),
};
