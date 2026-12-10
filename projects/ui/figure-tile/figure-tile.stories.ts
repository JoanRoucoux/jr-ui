import { JrGlassCard } from '@joanroucoux/jr-ui/glass-card';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrFigureTile } from './figure-tile';

type TileArgs = { value: string; label: string };

const meta: Meta<TileArgs> = {
  title: 'Components/FigureTile',
  decorators: [moduleMetadata({ imports: [JrFigureTile, JrGlassCard] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A clear glass tile with one big gradient figure and a short label, used inside experience cards.',
          '',
          '#### When to use',
          '',
          '* To state one or two digit figures inside a card, stacked in a one column list with an 8px gap.',
          '',
          '#### When not to use',
          '',
          '* On the dark fluid: it is a light glass material.',
          '* As a button: it is not interactive.',
          '',
          '#### Accessibility',
          '',
          '* The root is an `li`: always render tiles inside a `ul`.',
          '* The gradient text is real text, transparent only through `background-clip: text`.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="ft-stack">
        <ul class="ft-list"><li jr-figure-tile [value]="value" [label]="label"></li></ul>
      </div>
    `,
    styles: [
      `.ft-stack { box-sizing: border-box; padding: 24px; line-height: 1.2; }`,
      `.ft-stack ::ng-deep * { box-sizing: border-box; }`,
      `.ft-list { box-sizing: border-box; display: grid; gap: 8px; align-content: start; width: 230px; margin: 0; padding: 0; list-style: none; }`,
    ],
  }),
  args: { value: '2', label: 'équipes : virements et consultation' },
  argTypes: {
    value: { control: 'text', description: 'The figure, plain text.' },
    label: { control: 'text', description: 'What the figure counts, plain text.' },
  },
};

export default meta;
type Story = StoryObj<TileArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    template: `
      <div class="ft-stack">
        <article jr-glass-card>
          <div class="ft-card">
            <p class="ft-text">Deux équipes agiles : virements, puis consultation.</p>
            <ul class="ft-list">
              <li jr-figure-tile value="2" label="équipes : virements et consultation"></li>
              <li jr-figure-tile value="9" label="développeurs au plus par équipe"></li>
            </ul>
          </div>
        </article>
      </div>
    `,
    styles: [
      `.ft-stack { box-sizing: border-box; display: grid; gap: 24px; padding: 24px; line-height: 1.2; }`,
      `.ft-stack ::ng-deep * { box-sizing: border-box; }`,
      `.ft-card { box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr) 230px; gap: 48px; }`,
      `.ft-text { box-sizing: border-box; margin: 0; font-size: 17px; line-height: 1.55; color: var(--text-primary); }`,
      `.ft-list { box-sizing: border-box; display: grid; gap: 8px; align-content: start; margin: 0; padding: 0; list-style: none; }`,
    ],
  }),
};
