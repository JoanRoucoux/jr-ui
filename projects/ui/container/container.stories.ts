import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrContainer } from './container';

type ContainerArgs = { text: string };

const TEXT = 'Conteneur centré : largeur 1160px au plus, avec une gouttière de 20px à 40px de chaque côté.';

const meta: Meta<ContainerArgs> = {
  title: 'Components/Container',
  decorators: [moduleMetadata({ imports: [JrContainer] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The centered column of the page: at most 1160px wide, with a gutter of 20px to 40px on each side.',
          '',
          '#### When to use',
          '',
          '* To wrap every block of the light page so left and right edges line up.',
          '',
          '#### When not to use',
          '',
          '* For the fluid stages: they run edge to edge with their own gutter.',
          '* To add a card grid max width inside it: the column is already the limit.',
          '',
          '#### Accessibility',
          '',
          '* No role of its own: pick a `main` host once per page for the main landmark.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="lc-stack">
        <div jr-container><p class="lc-box">{{ text }}</p></div>
      </div>
    `,
    styles: [
      `.lc-stack { box-sizing: border-box; display: grid; gap: 24px; padding: 24px 0; line-height: 1.2; }`,
      `.lc-stack ::ng-deep * { box-sizing: border-box; }`,
      `.lc-box { box-sizing: border-box; margin: 0; padding: 24px; border: 1px dashed var(--line-subtle); font-family: var(--font-sans); font-size: 17px; line-height: 1.55; color: var(--text-primary); }`,
    ],
  }),
  args: { text: TEXT },
  argTypes: {
    text: { control: 'text', description: 'Projected content of the story.' },
  },
};

export default meta;
type Story = StoryObj<ContainerArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { text: TEXT },
    template: `
      <div class="lc-stack">
        <div jr-container><p class="lc-box">{{ text }}</p></div>
        <main jr-container><p class="lc-box">Le même conteneur rendu en main.</p></main>
      </div>
    `,
    styles: [
      `.lc-stack { box-sizing: border-box; display: grid; gap: 24px; padding: 24px 0; line-height: 1.2; }`,
      `.lc-stack ::ng-deep * { box-sizing: border-box; }`,
      `.lc-box { box-sizing: border-box; margin: 0; padding: 24px; border: 1px dashed var(--line-subtle); font-family: var(--font-sans); font-size: 17px; line-height: 1.55; color: var(--text-primary); }`,
    ],
  }),
};
