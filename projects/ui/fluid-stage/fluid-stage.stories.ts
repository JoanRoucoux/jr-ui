import { JrButton } from '@joanroucoux/jr-ui/button';
import { JrContactIntro } from '@joanroucoux/jr-ui/contact-intro';
import { JrHeroIntro } from '@joanroucoux/jr-ui/hero-intro';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrFluidStage, type JrFluidStageVariant } from './fluid-stage';

type StageArgs = { variant: JrFluidStageVariant; edge: 1 | -1 | undefined; title: string; text: string };

const STYLES = [
  `.fs-stack { box-sizing: border-box; display: grid; gap: 0; line-height: 1.2; }`,
  `.fs-stack ::ng-deep * { box-sizing: border-box; }`,
  `.fs-title { box-sizing: border-box; margin: 0; font-family: var(--font-display); font-size: 48px; font-weight: 800; line-height: 1; }`,
  `.fs-text { box-sizing: border-box; margin: 16px 0 0; }`,
];

const meta: Meta<StageArgs> = {
  title: 'Components/FluidStage',
  decorators: [moduleMetadata({ imports: [JrFluidStage, JrButton, JrHeroIntro, JrContactIntro] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A full width dark block over the fluid, with a text scrim and a centered column for its content.',
          '',
          '#### When to use',
          '',
          '* For the page hero (variant `hero`, edge 1) and the contact block (variant `contact`, edge -1).',
          '* Keep the content in the inner column: the scrim sits under it.',
          '',
          '#### When not to use',
          '',
          '* To hold a light glass card: use the dark glass there.',
          '* To override the scrim or padding with classes: use `variant`.',
          '',
          '#### Accessibility',
          '',
          '* The backdrop is `aria-hidden`. Text on the stage is white on a dark scrim.',
          '* Use a `header` host for the page hero and one `h1` in it.',
          '* Without WebGL the backdrop falls back to the flat night color, with reduced motion the fluid draws one frame.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="fs-stack">
        <div jr-fluid-stage [variant]="variant" [edge]="edge">
          <h2 class="fs-title">{{ title }}</h2>
          <p class="fs-text">{{ text }}</p>
        </div>
      </div>
    `,
    styles: STYLES,
  }),
  args: {
    variant: 'hero',
    edge: undefined,
    title: 'Parlons-en',
    text: 'Une mission en Angular, en Java Spring Boot ou sur les deux ?',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['hero', 'contact'], description: 'Scrim and padding preset.' },
    edge: {
      control: 'inline-radio',
      options: [undefined, 1, -1],
      description: 'Wave edge: 1 for hero, -1 for contact.',
    },
    title: { control: 'text', description: 'Projected title of the story.' },
    text: { control: 'text', description: 'Projected text of the story.' },
  },
};

export default meta;
type Story = StoryObj<StageArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: {
      tab: '(nouvel onglet)',
      badge: { status: 'available', label: 'Disponible pour une mission' },
      pitch:
        'Je conçois et livre des applications bancaires en Angular et Java Spring Boot. Aujourd’hui à la Caisse des Dépôts, après presque sept ans à la Société Générale.',
    },
    template: `
      <div class="fs-stack">
        <header jr-fluid-stage variant="hero">
          <div jr-hero-intro [badge]="badge" name="Joan Roucoux" role="Développeur full stack senior, freelance" [pitch]="pitch">
            <ng-container ngProjectAs="[data-slot=actions]">
              <a jr-button variant="solid" href="#contact">M’écrire</a>
              <a jr-button variant="glass-dark" href="/cv/joan-roucoux.pdf" [external]="true" [newTabLabel]="tab">Télécharger le CV</a>
            </ng-container>
          </div>
        </header>
        <div jr-fluid-stage variant="contact">
          <div jr-contact-intro title="Parlons-en" text="Une mission en Angular, en Java Spring Boot ou sur les deux ?">
            <ng-container ngProjectAs="[data-slot=actions]">
              <a jr-button variant="solid" href="mailto:joan.roucoux@gmail.com">joan.roucoux@gmail.com</a>
              <a jr-button variant="glass-dark" href="https://www.linkedin.com/in/joanroucoux/" [external]="true" [newTabLabel]="tab">LinkedIn</a>
              <a jr-button variant="glass-dark" href="https://github.com/JoanRoucoux" [external]="true" [newTabLabel]="tab">GitHub</a>
              <a jr-button variant="glass-dark" href="https://dev.to/joanroucoux" [external]="true" [newTabLabel]="tab">Dev.to</a>
              <a jr-button variant="glass-dark" href="/cv/joan-roucoux.pdf" [external]="true" [newTabLabel]="tab">Télécharger le CV</a>
            </ng-container>
          </div>
        </div>
      </div>
    `,
    styles: STYLES,
  }),
};
