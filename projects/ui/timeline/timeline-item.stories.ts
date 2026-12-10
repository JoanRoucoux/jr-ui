import { JrLogoTile } from '@joanroucoux/jr-ui/logo-tile';
import type { JrTechIcon } from '@joanroucoux/jr-ui/tech-badge';
import type { JrTechListItem } from '@joanroucoux/jr-ui/tech-list';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import {
  JrTimeline,
  JrTimelineItem,
  type JrTimelineItemDetails,
  type JrTimelineItemFigure,
  type JrTimelineItemLevel,
} from './timeline';

type ItemArgs = {
  id: string;
  role: string;
  issuer: string;
  date: string;
  points: string[];
  details: JrTimelineItemDetails | undefined;
  techs: JrTechListItem[];
  figures: JrTimelineItemFigure[];
  level: JrTimelineItemLevel;
};

const LOGO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 62 62"><rect width="62" height="62" fill="#c8102e"/><path d="M14 31h34M31 14v34" stroke="#fff" stroke-width="6"/></svg>',
  );

const TECH: Record<string, [string, JrTechIcon?]> = {
  react: ['React', 'react'],
  reactNative: ['React Native', 'react'],
  redux: ['Redux', 'redux'],
  java: ['Java', 'openjdk'],
  nodejs: ['Node.js', 'nodedotjs'],
  jest: ['Jest', 'jest'],
  angular: ['Angular', 'angular'],
  php: ['PHP', 'php'],
  typescript: ['TypeScript', 'typescript'],
  storybook: ['Storybook', 'storybook'],
  springBoot: ['Spring Boot', 'springboot'],
};

const techs = (ids: string[]): JrTechListItem[] => ids.map((id) => ({ id, label: TECH[id]![0], icon: TECH[id]![1] }));

const SG_LEAD = {
  role: 'Tech lead',
  issuer: 'Société Générale, équipe Cartes',
  date: '2022 à 2025, Val de Fontenay',
  points: [
    'Encadrement de 2 à 3 développeurs : montée en compétences, revues de code, feuilles de route techniques alignées sur les priorités métier.',
    'Migrations de Backbone vers React et de WildFly vers Spring Boot.',
  ],
  details: {
    label: 'Plus de détails',
    points: [
      'Performance : gestion du cache et chargement différé.',
      'Qualité : SonarQube, tests JUnit et Mockito côté back, Jest et React Testing Library côté front.',
    ],
  },
  techs: techs(['react', 'typescript', 'storybook', 'java', 'springBoot']),
  figures: [
    { value: '20+', label: 'fonctionnalités livrées' },
    { value: '5', label: 'applications, 3 marchés, 2 canaux' },
  ],
};

const SG_DEV = {
  role: 'Développeur full stack',
  issuer: 'Société Générale, équipe Cartes',
  date: '2018 à 2022, Val de Fontenay',
  points: ['Équipe agile de 2 à 4 développeurs (Scrum, SAFe), avec UX/UI, PO, BA et QA.'],
  techs: techs(['react', 'reactNative', 'redux', 'java', 'nodejs', 'jest']),
  figures: [{ value: 'Millions', label: 'de demandes traitées par mois' }],
};

const ORANGE = {
  role: 'Développeur full stack, stage',
  issuer: 'Orange, Bagnolet',
  date: 'Février à juillet 2018',
  points: ['Application web pour les chargés d’études en déplacement : cadrage, spécifications techniques, ateliers.'],
  details: {
    label: 'Plus de détails',
    points: [
      'Auparavant, six mois de stage aux États-Unis (Xtreme Action Park, Fort Lauderdale) sur un projet de bornes interactives.',
    ],
  },
  techs: techs(['angular', 'nodejs', 'php']),
};

const STYLES = [
  `.ti-wrap { box-sizing: border-box; width: min(var(--container), 100% - 2 * var(--gutter)); margin: 0 auto; padding: 24px 0; line-height: 1.2; }`,
  `.ti-wrap ::ng-deep * { box-sizing: border-box; }`,
  `.ti-sg-bar { box-sizing: border-box; width: 40%; height: 4px; background: var(--white); }`,
  `.ti-orange { box-sizing: border-box; position: absolute; left: 9px; bottom: 9px; color: var(--white); font-size: 14px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; }`,
];

const meta: Meta<ItemArgs> = {
  title: 'Components/TimelineItem',
  decorators: [moduleMetadata({ imports: [JrTimeline, JrTimelineItem, JrLogoTile] })],
  parameters: {
    docs: {
      description: {
        component: [
          'One step of a timeline: a logo, then a glass card with role, issuer, date, points, an optional disclosure, small tech badges and key figures.',
          '',
          '#### When to use',
          '',
          '* Inside a timeline, with the logo tile projected through `data-slot="logo"` and a distinct `id`.',
          '* Project into the `logo` slot with `data-slot="logo"` on one element, or with `ngProjectAs="[data-slot=logo]"` on an `ng-container` to project several elements with no wrapper.',
          '* Leave `figures` out rather than passing an empty figure: the item then uses the solo layout.',
          '',
          '#### When not to use',
          '',
          '* Outside a timeline: the line expects the `ol`.',
          '* With long copy in `figures`: a value is one short word or number.',
          '',
          '#### Accessibility',
          '',
          '* The summary is described by the role title, so its label is announced with the step it belongs to. Enter and Space toggle the native disclosure.',
          '* The logo accessible name is the logo tile own: `alt` for an image, `label` for a custom mark, nothing for a decorative one.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: { ...args, logo: LOGO },
    template: `
      <div class="ti-wrap">
        <ol jr-timeline>
          <li jr-timeline-item [id]="id" [role]="role" [issuer]="issuer" [date]="date" [points]="points" [details]="details" [techs]="techs" [figures]="figures" [level]="level">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" [src]="logo" alt="Logo de démonstration" background="var(--logo-brand-red)"></div>
          </li>
        </ol>
      </div>
    `,
    styles: STYLES,
  }),
  args: { id: 'sgLead', ...SG_LEAD, level: 3 },
  argTypes: {
    id: { control: 'text', description: 'Builds the title id `timeline-item-title-<id>`, unique on the page.' },
    role: { control: 'text', description: 'The step title.' },
    issuer: { control: 'text', description: 'The organization the step belongs to.' },
    date: { control: 'text', description: 'Period and place, already formatted.' },
    points: { control: 'object', description: 'Main bullets.' },
    details: { control: 'object', description: 'Adds the disclosure; `label` is its summary text.' },
    techs: { control: 'object', description: 'Small badges, never ringed.' },
    figures: { control: 'object', description: 'Key figures; when empty the item uses the solo layout.' },
    level: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of the role.' },
  },
};

export default meta;
type Story = StoryObj<ItemArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: {
    layout: 'fullscreen',
    a11y: { config: { rules: [{ id: 'color-contrast', selector: '*:not(.ti-orange)' }] } },
  },
  render: () => ({
    props: { sgLead: SG_LEAD, sgDev: SG_DEV, orange: ORANGE },
    template: `
      <div class="ti-wrap">
        <ol jr-timeline>
          <li jr-timeline-item id="sgLead" [role]="sgLead.role" [issuer]="sgLead.issuer" [date]="sgLead.date" [points]="sgLead.points" [details]="sgLead.details" [techs]="sgLead.techs" [figures]="sgLead.figures">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" label="Société Générale, équipe Cartes" background="linear-gradient(var(--logo-brand-red-split) 0 50%, var(--logo-brand-black) 50% 100%)"><span class="ti-sg-bar"></span></div>
          </li>
          <li jr-timeline-item id="sgDev" [role]="sgDev.role" [issuer]="sgDev.issuer" [date]="sgDev.date" [points]="sgDev.points" [techs]="sgDev.techs" [figures]="sgDev.figures">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" label="Société Générale, équipe Cartes" background="linear-gradient(var(--logo-brand-red-split) 0 50%, var(--logo-brand-black) 50% 100%)"><span class="ti-sg-bar"></span></div>
          </li>
          <li jr-timeline-item id="orange" [role]="orange.role" [issuer]="orange.issuer" [date]="orange.date" [points]="orange.points" [details]="orange.details" [techs]="orange.techs">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" label="Orange, Bagnolet" background="var(--logo-brand-orange)"><span class="ti-orange">orange</span></div>
          </li>
        </ol>
      </div>
    `,
    styles: STYLES,
  }),
};
