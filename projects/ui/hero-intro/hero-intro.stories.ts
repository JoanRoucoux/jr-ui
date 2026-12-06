import { JrButton } from '@joanroucoux/jr-ui/button';
import { JrFluidStage } from '@joanroucoux/jr-ui/fluid-stage';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrHeroIntro, type JrHeroIntroBadge } from './hero-intro';

type HeroArgs = { badge: JrHeroIntroBadge | undefined; name: string; role: string; pitch: string };

const PITCH =
  'Je conçois et livre des applications bancaires en Angular et Java Spring Boot. Aujourd’hui à la Caisse des Dépôts, après presque sept ans à la Société Générale.';

const BADGE: JrHeroIntroBadge = { status: 'away', label: 'En mission, prochaine disponibilité à préciser' };

const STYLES = [
  `.hi-stack { box-sizing: border-box; display: grid; gap: 0; line-height: 1.2; }`,
  `.hi-stack ::ng-deep * { box-sizing: border-box; }`,
];

const meta: Meta<HeroArgs> = {
  title: 'Components/HeroIntro',
  decorators: [moduleMetadata({ imports: [JrHeroIntro, JrFluidStage, JrButton] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The page hero content: an availability badge, the name as the page title, a role, a pitch and the actions, in white over the fluid.',
          '',
          '#### When to use',
          '',
          '* Once per page, inside a fluid stage of variant `hero`.',
          '* Project two buttons through `data-slot="actions"`: write to me (solid) then the resume (glass dark, external).',
          '* Project into the `actions` slot with `data-slot="actions"` on one element, or with `ngProjectAs="[data-slot=actions]"` on an `ng-container` to project several elements with no wrapper.',
          '',
          '#### When not to use',
          '',
          '* With a second heading or more than two buttons.',
          '* On the light page: the text is white.',
          '',
          '#### Accessibility',
          '',
          '* It holds the only `h1` of the page. The badge status is carried by its text, not by the dot color.',
          '* Every child rises and fades in on load. With reduced motion the foundation rule shows the content at once.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: { ...args, tab: '(nouvel onglet)' },
    template: `
      <div class="hi-stack">
        <header jr-fluid-stage variant="hero">
          <div jr-hero-intro [badge]="badge" [name]="name" [role]="role" [pitch]="pitch">
            <ng-container ngProjectAs="[data-slot=actions]">
              <a jr-button variant="solid" href="#contact">M’écrire</a>
              <a jr-button variant="glass-dark" href="/cv/joan-roucoux.pdf" [external]="true" [newTabLabel]="tab">Télécharger le CV</a>
            </ng-container>
          </div>
        </header>
      </div>
    `,
    styles: STYLES,
  }),
  args: { badge: BADGE, name: 'Joan Roucoux', role: 'Développeur full stack senior, freelance', pitch: PITCH },
  argTypes: {
    badge: {
      control: 'object',
      description: 'Availability badge with a status and a label; omitted, the hero starts with the name.',
    },
    name: { control: 'text', description: 'The `h1` text.' },
    role: { control: 'text', description: 'The line under the name.' },
    pitch: { control: 'text', description: 'One or two sentences.' },
  },
};

export default meta;
type Story = StoryObj<HeroArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { badge: BADGE, pitch: PITCH, tab: '(nouvel onglet)' },
    template: `
      <div class="hi-stack">
        <header jr-fluid-stage variant="hero">
          <div jr-hero-intro [badge]="badge" name="Joan Roucoux" role="Développeur full stack senior, freelance" [pitch]="pitch">
            <ng-container ngProjectAs="[data-slot=actions]">
              <a jr-button variant="solid" href="#contact">M’écrire</a>
              <a jr-button variant="glass-dark" href="/cv/joan-roucoux.pdf" [external]="true" [newTabLabel]="tab">Télécharger le CV</a>
            </ng-container>
          </div>
        </header>
      </div>
    `,
    styles: STYLES,
  }),
};
