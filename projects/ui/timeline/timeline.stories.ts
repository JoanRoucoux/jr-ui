import { JrLogoTile } from '@joanroucoux/jr-ui/logo-tile';
import type { JrTechIcon } from '@joanroucoux/jr-ui/tech-badge';
import type { JrTechListItem } from '@joanroucoux/jr-ui/tech-list';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrTimeline, JrTimelineItem } from './timeline';

const LOGO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 62 62"><rect width="62" height="62" fill="#c8102e"/><path d="M14 31h34M31 14v34" stroke="#fff" stroke-width="6"/></svg>',
  );

const TECH: Record<string, [string, JrTechIcon?]> = {
  angular: ['Angular', 'angular'],
  typescript: ['TypeScript', 'typescript'],
  react: ['React', 'react'],
  reactNative: ['React Native', 'react'],
  redux: ['Redux', 'redux'],
  java: ['Java', 'openjdk'],
  springBoot: ['Spring Boot', 'springboot'],
  kafka: ['Kafka', 'apachekafka'],
  postgresql: ['PostgreSQL', 'postgresql'],
  nodejs: ['Node.js', 'nodedotjs'],
  storybook: ['Storybook', 'storybook'],
  jest: ['Jest', 'jest'],
  sonarqube: ['SonarQube', 'sonarqubeserver'],
  jenkins: ['Jenkins', 'jenkins'],
  helm: ['Helm', 'helm'],
  kibana: ['Kibana', 'kibana'],
  gitlab: ['GitLab', 'gitlab'],
  claude: ['Claude', 'claude'],
  php: ['PHP', 'php'],
};

const techs = (ids: string[]): JrTechListItem[] => ids.map((id) => ({ id, label: TECH[id]![0], icon: TECH[id]![1] }));

const MORE = 'Plus de détails';

const CDC = {
  role: 'Développeur full stack senior',
  issuer: 'Caisse des Dépôts, en freelance',
  date: 'Juin 2025 à aujourd’hui, Paris',
  points: [
    'Reconstruction des services de la nouvelle banque en ligne : virements, consultation des comptes et des mouvements, mandats de prélèvement, commandes de chéquiers.',
    'Développement assisté par IA au quotidien et documentation du socle front.',
    'Un mois en task force sur un incident de production, puis suivi de production.',
  ],
  details: {
    label: MORE,
    points: [
      'Front en Angular avec des API générées par OpenAPI Generator et des composants documentés dans Storybook.',
      'Back en Spring Boot et Java, en architecture hexagonale, avec Kafka en production et en consommation (Avro).',
      'Skills et serveur MCP Storybook pour accélérer le développement assisté par IA.',
      'Deux équipes agiles : virements, puis consultation.',
    ],
  },
  techs: techs([
    'angular',
    'typescript',
    'storybook',
    'java',
    'springBoot',
    'kafka',
    'postgresql',
    'helm',
    'gitlab',
    'kibana',
    'claude',
  ]),
  figures: [
    { value: '2', label: 'équipes : virements et consultation' },
    { value: '9', label: 'développeurs au plus par équipe' },
  ],
};

const SG_LEAD = {
  role: 'Tech lead',
  issuer: 'Société Générale, équipe Cartes',
  date: '2022 à 2025, Val de Fontenay',
  points: [
    'Encadrement de 2 à 3 développeurs : montée en compétences, revues de code, feuilles de route techniques alignées sur les priorités métier.',
    'Consultation du code PIN, activation de carte en ligne, commande en masse de cartes affaires, changement de visuel de carte.',
    'Migrations de Backbone vers React et de WildFly vers Spring Boot.',
  ],
  details: {
    label: MORE,
    points: [
      'Sécurité : chiffrement asymétrique et symétrique des données sensibles (CipherTrust), conformité RGPD.',
      'Performance : gestion du cache et chargement différé.',
      'Qualité : SonarQube, tests JUnit et Mockito côté back, Jest et React Testing Library côté front.',
      'Accessibilité : standards W3C, audits avec AXE, design system sous Storybook avec les UX/UI.',
      'Déploiements orchestrés et production surveillée avec des tableaux de bord Kibana.',
    ],
  },
  techs: techs([
    'react',
    'reactNative',
    'typescript',
    'storybook',
    'java',
    'springBoot',
    'jenkins',
    'sonarqube',
    'kibana',
  ]),
  figures: [
    { value: '20+', label: 'fonctionnalités livrées' },
    { value: '5', label: 'applications, 3 marchés, 2 canaux' },
  ],
};

const SG_DEV = {
  role: 'Développeur full stack',
  issuer: 'Société Générale, équipe Cartes',
  date: '2018 à 2022, Val de Fontenay',
  points: [
    'Parcours de gestion de la carte bancaire pour les particuliers, les professionnels et les entreprises : opposition, plafonds de paiement, cartes virtuelles, Apple Pay.',
    'Équipe agile de 2 à 4 développeurs (Scrum, SAFe), avec UX/UI, PO, BA et QA.',
  ],
  techs: techs(['react', 'reactNative', 'redux', 'java', 'nodejs', 'jest']),
  figures: [{ value: 'Millions', label: 'de demandes traitées par mois' }],
};

const ORANGE = {
  role: 'Développeur full stack, stage',
  issuer: 'Orange, Bagnolet',
  date: 'Février à juillet 2018',
  points: [
    'Application web pour les chargés d’études en déplacement : cadrage, spécifications techniques, ateliers.',
    'Auparavant, six mois de stage aux États-Unis (Xtreme Action Park, Fort Lauderdale) sur un projet de bornes interactives.',
  ],
  techs: techs(['angular', 'nodejs', 'php']),
};

const CESI = {
  role: 'Master en ingénierie informatique',
  issuer: 'CESI, école d’ingénieurs',
  date: '2013 à 2018',
};

const STYLES = [
  `.tl-wrap { box-sizing: border-box; width: min(var(--container), 100% - 2 * var(--gutter)); margin: 0 auto; padding: 24px 0; line-height: 1.2; }`,
  `.tl-wrap ::ng-deep * { box-sizing: border-box; }`,
  `.tl-sg-bar { box-sizing: border-box; width: 40%; height: 4px; background: var(--white); }`,
  `.tl-orange { box-sizing: border-box; position: absolute; left: 9px; bottom: 9px; color: var(--white); font-size: 14px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; }`,
  `.tl-cap { box-sizing: border-box; display: block; width: 34px; height: 34px; }`,
];

const meta: Meta = {
  title: 'Components/Timeline',
  decorators: [moduleMetadata({ imports: [JrTimeline, JrTimelineItem, JrLogoTile] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The ordered list of a career timeline: a plain grid container, the line belongs to each timeline item.',
          '',
          '#### When to use',
          '',
          '* To hold timeline items, newest first, under a section head.',
          '* Give every item a distinct `id`: the title ids derive from it.',
          '',
          '#### When not to use',
          '',
          '* With anything but timeline items inside: the line geometry assumes a 72px logo column.',
          '* To animate the line or the cards on scroll.',
          '',
          '#### Accessibility',
          '',
          '* An `ol` with `li` children, so a screen reader announces the count and the order of the items.',
          '* The line is a pseudo element and carries no meaning.',
        ].join('\n'),
      },
    },
  },
  render: () => ({
    props: { logo: LOGO, cdc: CDC, cesi: CESI },
    template: `
      <div class="tl-wrap">
        <ol jr-timeline>
          <li jr-timeline-item id="cdc" [role]="cdc.role" [issuer]="cdc.issuer" [date]="cdc.date" [points]="cdc.points" [details]="cdc.details" [techs]="cdc.techs" [figures]="cdc.figures">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" [src]="logo" alt="Caisse des Dépôts, en freelance" background="var(--logo-brand-red)"></div>
          </li>
          <li jr-timeline-item id="cesi" [role]="cesi.role" [issuer]="cesi.issuer" [date]="cesi.date">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]"></div>
          </li>
        </ol>
      </div>
    `,
    styles: STYLES,
  }),
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: () => ({
    props: { logo: LOGO, cdc: CDC, sgLead: SG_LEAD, sgDev: SG_DEV, orange: ORANGE, cesi: CESI },
    template: `
      <div class="tl-wrap">
        <ol jr-timeline>
          <li jr-timeline-item id="cdc" [role]="cdc.role" [issuer]="cdc.issuer" [date]="cdc.date" [points]="cdc.points" [details]="cdc.details" [techs]="cdc.techs" [figures]="cdc.figures">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" [src]="logo" alt="Caisse des Dépôts, en freelance" background="var(--logo-brand-red)"></div>
          </li>
          <li jr-timeline-item id="sgLead" [role]="sgLead.role" [issuer]="sgLead.issuer" [date]="sgLead.date" [points]="sgLead.points" [details]="sgLead.details" [techs]="sgLead.techs" [figures]="sgLead.figures">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" label="Société Générale, équipe Cartes" background="linear-gradient(var(--logo-brand-red-split) 0 50%, var(--logo-brand-black) 50% 100%)"><span class="tl-sg-bar"></span></div>
          </li>
          <li jr-timeline-item id="sgDev" [role]="sgDev.role" [issuer]="sgDev.issuer" [date]="sgDev.date" [points]="sgDev.points" [techs]="sgDev.techs" [figures]="sgDev.figures">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" label="Société Générale, équipe Cartes" background="linear-gradient(var(--logo-brand-red-split) 0 50%, var(--logo-brand-black) 50% 100%)"><span class="tl-sg-bar"></span></div>
          </li>
          <li jr-timeline-item id="orange" [role]="orange.role" [issuer]="orange.issuer" [date]="orange.date" [points]="orange.points" [techs]="orange.techs">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]" label="Orange, Bagnolet" background="var(--logo-brand-orange)"><span class="tl-orange">orange</span></div>
          </li>
          <li jr-timeline-item id="cesi" [role]="cesi.role" [issuer]="cesi.issuer" [date]="cesi.date">
            <div jr-logo-tile ngProjectAs="[data-slot=logo]">
              <svg class="tl-cap" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                <path d="M22 10v6" />
                <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
              </svg>
            </div>
          </li>
        </ol>
      </div>
    `,
    styles: STYLES,
  }),
};
