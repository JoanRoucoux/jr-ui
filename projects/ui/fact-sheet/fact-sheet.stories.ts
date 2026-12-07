import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrFactSheet, type JrFactSheetFact } from './fact-sheet';

type SheetArgs = { facts: JrFactSheetFact[] };

const FACTS: JrFactSheetFact[] = [
  { label: 'Mission actuelle', value: 'Caisse des Dépôts, depuis juin 2025' },
  { label: 'Expérience', value: '8 ans, dans le secteur bancaire' },
  { label: 'Lieu', value: 'Paris, télétravail possible' },
  { label: 'Stack principale', value: 'Angular, Java, Spring Boot, Kafka' },
];

const meta: Meta<SheetArgs> = {
  title: 'Components/FactSheet',
  decorators: [moduleMetadata({ imports: [JrFactSheet] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A glass card with four key facts in a row, each a label over a value, split by hairlines.',
          '',
          '#### When to use',
          '',
          '* Below a hero to state four short facts.',
          '* Keep each value to one short line.',
          '',
          '#### When not to use',
          '',
          '* To position it over the hero wave: the overlap belongs to the page.',
          '* To add icons or links in the cells.',
          '',
          '#### Accessibility',
          '',
          '* A real description list: terms and values stay paired for screen readers.',
          '* The grid is built for four facts, and the label is also the key so labels must stay distinct.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="fs-stack"><dl jr-fact-sheet [facts]="facts"></dl></div>`,
    styles: [
      `.fs-stack { box-sizing: border-box; padding: 24px; line-height: 1.2; }`,
      `.fs-stack ::ng-deep * { box-sizing: border-box; }`,
    ],
  }),
  args: { facts: FACTS },
  argTypes: {
    facts: { control: 'object', description: 'One entry per column: label and value, plain text.' },
  },
};

export default meta;
type Story = StoryObj<SheetArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { facts: FACTS },
    template: `<div class="fs-stack"><dl jr-fact-sheet [facts]="facts"></dl></div>`,
    styles: [
      `.fs-stack { box-sizing: border-box; padding: 24px; line-height: 1.2; }`,
      `.fs-stack ::ng-deep * { box-sizing: border-box; }`,
    ],
  }),
};
