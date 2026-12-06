import { JrGlassCard } from '@joanroucoux/jr-ui/glass-card';
import type { JrSectionHeadLevel } from '@joanroucoux/jr-ui/section-head';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrSection } from './section';

type SectionArgs = { title: string; lede: string; index: number; level: JrSectionHeadLevel; text: string };

const CARDS: [string, string][] = [
  ['Starters', 'Une famille de socles et un générateur qui crée une application prête à livrer.'],
  ['Infra', 'Mon infrastructure auto-hébergée, entièrement décrite en code.'],
  ['Raccourcisseur d’URL', 'Un service de liens courts pensé pour un trafic élevé.'],
];

const STYLES = [
  `.ls-stack { box-sizing: border-box; line-height: 1.2; }`,
  `.ls-stack ::ng-deep * { box-sizing: border-box; }`,
  `.ls-grid { box-sizing: border-box; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--card-gap); }`,
  `.ls-title { box-sizing: border-box; margin: 0; font-family: var(--font-display); font-size: 28px; font-weight: 800; line-height: 1.1; letter-spacing: -0.025em; font-variation-settings: 'opsz' 96; }`,
  `.ls-p { box-sizing: border-box; margin: 8px 0 0; }`,
];

const meta: Meta<SectionArgs> = {
  title: 'Components/Section',
  decorators: [moduleMetadata({ imports: [JrSection, JrGlassCard] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A page section: the container width with the section gap above, its SectionHead, then the content.',
          '',
          '#### When to use',
          '',
          '* For each block of the light page: stack sections directly, the gap above each one is built in.',
          '* Put cards, grids and lists in the content.',
          '',
          '#### When not to use',
          '',
          '* To add a margin above a section: it already has the gap.',
          '* Without a title and a lede: use a Container instead.',
          '',
          '#### Accessibility',
          '',
          '* A `section` with a heading inside is a named region for assistive technology.',
          '* Use `id` for in page links and keep titles unique.',
          '* Bind `title` with `[title]` so no native tooltip attribute is rendered.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="ls-stack">
        <section jr-section id="projets" [title]="title" [lede]="lede" [index]="index" [level]="level">
          <div jr-glass-card><p class="ls-p">{{ text }}</p></div>
        </section>
      </div>
    `,
    styles: STYLES,
  }),
  args: {
    title: 'Compétences',
    lede: 'Cerclées, les technologies au cœur de mes missions.',
    index: 2,
    level: 2,
    text: 'Contenu de la section sous sa tête.',
  },
  argTypes: {
    title: { control: 'text', description: 'Head title.' },
    lede: { control: 'text', description: 'Head lede.' },
    index: { control: 'number', description: 'Fluid atlas slice of the title.' },
    level: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of the title.' },
    text: { control: 'text', description: 'Projected content of the story.' },
  },
};

export default meta;
type Story = StoryObj<SectionArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { cards: CARDS },
    template: `
      <div class="ls-stack">
        <section
          jr-section
          id="projets"
          [title]="'Projets'"
          [lede]="'Ce que je construis en dehors des missions, du code jusqu’à la mise en production.'"
          [index]="3"
        >
          <div class="ls-grid">
            @for (card of cards; track card[0]) {
              <article jr-glass-card>
                <h3 class="ls-title">{{ card[0] }}</h3>
                <p class="ls-p">{{ card[1] }}</p>
              </article>
            }
          </div>
        </section>
        <section
          jr-section
          id="competences"
          [title]="'Compétences'"
          [lede]="'Cerclées, les technologies au cœur de mes missions.'"
          [index]="2"
        >
          <div jr-glass-card><p class="ls-p">Contenu de la section sous sa tête.</p></div>
        </section>
      </div>
    `,
    styles: STYLES,
  }),
};
