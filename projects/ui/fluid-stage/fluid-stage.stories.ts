import { JrBadge } from '@joanroucoux/jr-ui/badge';
import { JrButton } from '@joanroucoux/jr-ui/button';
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
  decorators: [moduleMetadata({ imports: [JrFluidStage, JrBadge, JrButton] })],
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

const INTRO_STYLES = [
  `.jr-hero-intro { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; width: 100%; margin: 0; padding: 0; font-family: var(--font-sans); font-size: var(--t-body); font-weight: var(--t-body-weight); line-height: var(--t-body-lh); letter-spacing: normal; text-align: center; color: var(--text-on-fluid); }`,
  `.jr-hero-intro > * { animation: jr-hero-intro-rise 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: calc(var(--jr-hero-intro-step, 0) * 90ms + 150ms); }`,
  `.jr-hero-intro > :nth-child(2) { --jr-hero-intro-step: 1; }`,
  `.jr-hero-intro > :nth-child(3) { --jr-hero-intro-step: 2; }`,
  `.jr-hero-intro > :nth-child(4) { --jr-hero-intro-step: 3; }`,
  `.jr-hero-intro > :nth-child(5) { --jr-hero-intro-step: 4; }`,
  `.jr-hero-intro .jr-hero-intro__name { box-sizing: border-box; margin: var(--space-4) 0 0; padding: 0; font-family: var(--font-display); font-size: var(--t-display); font-weight: var(--t-display-weight); line-height: var(--t-display-lh); letter-spacing: -0.025em; font-variation-settings: 'opsz' 96; color: inherit; }`,
  `.jr-hero-intro .jr-hero-intro__role { box-sizing: border-box; margin: var(--space-3) 0 0; padding: 0; font-size: var(--t-role); font-weight: var(--t-role-weight); line-height: var(--t-role-lh); letter-spacing: -0.01em; }`,
  `.jr-hero-intro .jr-hero-intro__pitch { box-sizing: border-box; max-width: 54ch; margin: var(--space-2) 0 0; padding: 0; font-size: var(--t-pitch); font-weight: var(--t-pitch-weight); line-height: var(--t-pitch-lh); color: var(--text-on-fluid-pitch); text-wrap: pretty; }`,
  `.jr-hero-intro .jr-hero-intro__actions { box-sizing: border-box; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin: var(--space-4) 0 0; padding: 0; }`,
  `@keyframes jr-hero-intro-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }`,
  `.jr-contact-intro { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; width: 100%; margin: 0; padding: 0; font-family: var(--font-sans); font-size: var(--t-body); font-weight: var(--t-body-weight); line-height: var(--t-body-lh); letter-spacing: normal; text-align: center; color: var(--text-on-fluid); }`,
  `.jr-contact-intro .jr-contact-intro__title { box-sizing: border-box; margin: 0; padding: 0; font-family: var(--font-display); font-size: var(--t-contact); font-weight: var(--t-contact-weight); line-height: var(--t-contact-lh); letter-spacing: -0.025em; font-variation-settings: 'opsz' 96; color: inherit; }`,
  `.jr-contact-intro .jr-contact-intro__text { box-sizing: border-box; margin: var(--space-3) 0 0; padding: 0; font-size: var(--t-role); font-weight: var(--t-role-weight); line-height: var(--t-role-lh); letter-spacing: -0.01em; }`,
  `.jr-contact-intro .jr-contact-intro__actions { box-sizing: border-box; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin: var(--space-4) 0 0; padding: 0; }`,
];

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { tab: '(nouvel onglet)' },
    template: `
      <div class="fs-stack">
        <header jr-fluid-stage variant="hero">
          <div class="jr-hero-intro">
            <p jr-badge status="available">Disponible pour une mission</p>
            <h1 class="jr-hero-intro__name">Joan Roucoux</h1>
            <p class="jr-hero-intro__role">Développeur full stack senior, freelance</p>
            <p class="jr-hero-intro__pitch">Je conçois et livre des applications bancaires en Angular et Java Spring Boot. Aujourd’hui à la Caisse des Dépôts, après presque sept ans à la Société Générale.</p>
            <p class="jr-hero-intro__actions">
              <a jr-button variant="solid" href="#contact">M’écrire</a>
              <a jr-button variant="glass-dark" href="/cv/joan-roucoux.pdf" [external]="true" [newTabLabel]="tab">Télécharger le CV</a>
            </p>
          </div>
        </header>
        <div jr-fluid-stage variant="contact">
          <div class="jr-contact-intro">
            <h2 class="jr-contact-intro__title">Parlons-en</h2>
            <p class="jr-contact-intro__text">Une mission en Angular, en Java Spring Boot ou sur les deux ?</p>
            <p class="jr-contact-intro__actions">
              <a jr-button variant="solid" href="mailto:joan.roucoux@gmail.com">joan.roucoux@gmail.com</a>
              <a jr-button variant="glass-dark" href="https://www.linkedin.com/in/joanroucoux/" [external]="true" [newTabLabel]="tab">LinkedIn</a>
              <a jr-button variant="glass-dark" href="https://github.com/JoanRoucoux" [external]="true" [newTabLabel]="tab">GitHub</a>
              <a jr-button variant="glass-dark" href="https://dev.to/joanroucoux" [external]="true" [newTabLabel]="tab">Dev.to</a>
              <a jr-button variant="glass-dark" href="/cv/joan-roucoux.pdf" [external]="true" [newTabLabel]="tab">Télécharger le CV</a>
            </p>
          </div>
        </div>
      </div>
    `,
    styles: [...STYLES, ...INTRO_STYLES],
  }),
};
