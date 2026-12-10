import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrGlassCard, type JrGlassCardPadding, type JrGlassCardRadius } from './glass-card';

type CardArgs = { radius: JrGlassCardRadius; padding: JrGlassCardPadding; title: string; text: string };

const meta: Meta<CardArgs> = {
  title: 'Components/GlassCard',
  decorators: [moduleMetadata({ imports: [JrGlassCard] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The light glass card of the page, with a standard radius or a large one, on any block element chosen by the consumer.',
          '',
          '#### When to use',
          '',
          '* For experience, certification, skills and articles blocks on the light page.',
          '* Place it with a wrapper or a grid cell: the card takes no class from outside.',
          '',
          '#### When not to use',
          '',
          '* On the dark fluid: use the dark glass there.',
          '* Nested in another glass card: use a FigureTile or a plain divider.',
          '* To tilt, lift or scale it: it is not interactive.',
          '',
          '#### Accessibility',
          '',
          '* A card has no role of its own: use an `article` for a self standing entry, a `section` with a heading for a named block.',
          '* Text sits on the glass over the ground, keep it in ink.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="gc-stack">
        <article jr-glass-card [radius]="radius" [padding]="padding">
          <h3 class="gc-title">{{ title }}</h3>
          <p class="gc-p">{{ text }}</p>
        </article>
      </div>
    `,
    styles: [
      `.gc-stack { box-sizing: border-box; padding: 24px; line-height: 1.2; }`,
      `.gc-stack ::ng-deep * { box-sizing: border-box; }`,
      `.gc-title { margin: 0; font-family: var(--font-display); font-size: 28px; font-weight: 800; line-height: 1; letter-spacing: -0.025em; font-variation-settings: 'opsz' 96; }`,
      `.gc-p { margin: 0; }`,
    ],
  }),
  args: {
    radius: 'm',
    padding: 'default',
    title: 'Développeur full stack senior',
    text: 'Reconstruction des services de la nouvelle banque en ligne : virements, consultation des comptes et des mouvements.',
  },
  argTypes: {
    radius: { control: 'inline-radio', options: ['m', 'l'], description: 'Corner radius: 24px or 32px.' },
    padding: {
      control: 'select',
      options: ['default', 'compact', 'rows', 'none'],
      description: 'Inner padding: 32px, 24px, 8px 32px or none.',
    },
    title: { control: 'text', description: 'Heading text of the story content.' },
    text: { control: 'text', description: 'Paragraph text of the story content.' },
  },
};

export default meta;
type Story = StoryObj<CardArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: {
      rows: [
        ['Front', 'Angular, TypeScript, React'],
        ['Back', 'Java, Spring Boot, Kafka'],
        ['Design', 'Figma, Storybook, Tailwind CSS'],
      ],
    },
    template: `
      <div class="gc-stack">
        <article jr-glass-card>
          <h3 class="gc-title">Développeur full stack senior</h3>
          <p class="gc-p">Reconstruction des services de la nouvelle banque en ligne : virements, consultation des comptes et des mouvements.</p>
        </article>
        <section jr-glass-card padding="rows">
          <ul class="gc-rows">
            @for (row of rows; track row[0]) {
              <li class="gc-row">
                <h3 class="gc-title">{{ row[0] }}</h3>
                <p class="gc-p">{{ row[1] }}</p>
              </li>
            }
          </ul>
        </section>
        <div jr-glass-card radius="l">
          <h3 class="gc-title">Cairn</h3>
          <p class="gc-p">Un grand panneau, au rayon de 32px, à la marge standard.</p>
        </div>
        <article jr-glass-card padding="compact">
          <h3 class="gc-title">Certification</h3>
          <p class="gc-p">Marge intérieure compacte, 24px.</p>
        </article>
        <div jr-glass-card padding="none">
          <p class="gc-p">Sans marge intérieure.</p>
        </div>
      </div>
    `,
    styles: [
      `.gc-stack { box-sizing: border-box; display: grid; gap: 24px; padding: 24px; line-height: 1.2; }`,
      `.gc-stack ::ng-deep * { box-sizing: border-box; }`,
      `.gc-row { box-sizing: border-box; display: grid; grid-template-columns: 160px minmax(0, 1fr); gap: 24px; align-items: center; margin: 0; padding: 24px 0; list-style: none; }`,
      `.gc-rows { box-sizing: border-box; margin: 0; padding: 0; list-style: none; }`,
      `.gc-rows > li + li { border-top: 1px solid var(--line-subtle); }`,
      `.gc-title { box-sizing: border-box; margin: 0; font-family: var(--font-display); font-size: 28px; font-weight: 800; line-height: 1; letter-spacing: -0.025em; font-variation-settings: 'opsz' 96; }`,
      `.gc-p { box-sizing: border-box; margin: 0; }`,
    ],
  }),
};
