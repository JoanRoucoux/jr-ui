import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrCardGrid, type JrCardGridColumns } from './card-grid';

type GridArgs = { columns: JrCardGridColumns; count: number };

const STYLES = [
  `.pv-wrap { box-sizing: border-box; width: min(var(--container), 100% - 2 * var(--gutter)); margin: 0 auto; padding: 24px 0; line-height: 1.2; }`,
  `.pv-wrap ::ng-deep * { box-sizing: border-box; }`,
  `.pv-space { height: 24px; }`,
  `.pv-cell { box-sizing: border-box; min-height: 96px; padding: 16px; border: 1px dashed var(--line-subtle); border-radius: 16px; font-family: var(--font-sans); font-size: 15px; color: var(--text-primary); }`,
];

const meta: Meta<GridArgs> = {
  title: 'Components/CardGrid',
  decorators: [moduleMetadata({ imports: [JrCardGrid] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The grid that lays out content cards: two columns for project cards, four for certification cards.',
          '',
          '#### When to use',
          '',
          '* To lay out project cards (2 columns) and certification cards (4 columns).',
          '',
          '#### When not to use',
          '',
          '* For rows lists such as articles or skills: they are full width cards.',
          '',
          '#### Accessibility',
          '',
          '* No role: it is a layout wrapper, cards keep their own semantics.',
          '* It collapses to fewer columns on narrow screens so cards stay readable.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: { columns: args.columns, cells: Array.from({ length: args.count }, (_, i) => i + 1) },
    template: `
      <div class="pv-wrap">
        <div jr-card-grid [columns]="columns">
          @for (cell of cells; track cell) {
            <div class="pv-cell">Carte {{ cell }}</div>
          }
        </div>
      </div>
    `,
    styles: STYLES,
  }),
  args: { columns: 2, count: 4 },
  argTypes: {
    columns: { control: 'inline-radio', options: [2, 4], description: 'Column count on wide screens.' },
    count: { control: 'number', description: 'Number of placeholder cells in the story.' },
  },
};

export default meta;
type Story = StoryObj<GridArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { two: [1, 2], four: [1, 2, 3, 4] },
    template: `
      <div class="pv-wrap">
        <div jr-card-grid [columns]="2">
          @for (cell of two; track cell) {
            <div class="pv-cell">Carte {{ cell }}</div>
          }
        </div>
        <div class="pv-space"></div>
        <div jr-card-grid [columns]="4">
          @for (cell of four; track cell) {
            <div class="pv-cell">Carte {{ cell }}</div>
          }
        </div>
      </div>
    `,
    styles: STYLES,
  }),
};
