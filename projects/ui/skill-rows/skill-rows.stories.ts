import type { JrTechIcon } from '@joanroucoux/jr-ui/tech-badge';
import type { JrTechListItem } from '@joanroucoux/jr-ui/tech-list';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { type JrSkillRow, JrSkillRows, type JrSkillRowsLevel } from './skill-rows';

type RowsArgs = { rows: JrSkillRow[]; level: JrSkillRowsLevel };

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
  graphql: ['GraphQL', 'graphql'],
  mongodb: ['MongoDB', 'mongodb'],
  hexagonal: ['Architecture hexagonale'],
  figma: ['Figma', 'figma'],
  designSystem: ['Design system'],
  storybook: ['Storybook', 'storybook'],
  tailwind: ['Tailwind CSS', 'tailwindcss'],
  accessibility: ['Accessibilité'],
  junit: ['JUnit', 'junit5'],
  mockito: ['Mockito'],
  jest: ['Jest', 'jest'],
  playwright: ['Playwright'],
  sonarqube: ['SonarQube', 'sonarqubeserver'],
  gitlabCi: ['GitLab CI', 'gitlab'],
  githubActions: ['GitHub Actions', 'githubactions'],
  jenkins: ['Jenkins', 'jenkins'],
  docker: ['Docker', 'docker'],
  helm: ['Helm', 'helm'],
  kibana: ['Kibana', 'kibana'],
  aws: ['AWS'],
  claudeCode: ['Claude Code', 'claude'],
  skillsMcp: ['Skills et serveurs MCP'],
  copilot: ['Copilot', 'githubcopilot'],
  mistral: ['Mistral', 'mistralai'],
  scrum: ['Scrum'],
  safe: ['SAFe'],
  codeReview: ['Revue de code'],
  gdpr: ['RGPD'],
};

const CORE = ['angular', 'java', 'springBoot', 'kafka'];

const items = (ids: string[]): JrTechListItem[] =>
  ids.map((id) => ({ id, label: TECH[id]![0], icon: TECH[id]![1], core: CORE.includes(id) }));

const ROWS: JrSkillRow[] = [
  { id: 'front', label: 'Front', techs: items(['angular', 'typescript', 'react', 'reactNative', 'redux']) },
  {
    id: 'back',
    label: 'Back',
    techs: items(['java', 'springBoot', 'kafka', 'postgresql', 'nodejs', 'graphql', 'mongodb', 'hexagonal']),
  },
  { id: 'design', label: 'Design', techs: items(['figma', 'designSystem', 'storybook', 'tailwind', 'accessibility']) },
  {
    id: 'quality',
    label: 'Qualité et livraison',
    techs: items([
      'junit',
      'mockito',
      'jest',
      'playwright',
      'sonarqube',
      'gitlabCi',
      'githubActions',
      'jenkins',
      'docker',
      'helm',
      'kibana',
      'aws',
    ]),
  },
  { id: 'ai', label: 'IA appliquée', techs: items(['claudeCode', 'skillsMcp', 'copilot', 'mistral']) },
  { id: 'methods', label: 'Méthodes', techs: items(['scrum', 'safe', 'codeReview', 'gdpr']) },
];

const STYLES = [
  `.sr-wrap { box-sizing: border-box; width: min(var(--container), 100% - 2 * var(--gutter)); margin: 0 auto; padding: 24px 0; line-height: 1.2; }`,
  `.sr-wrap ::ng-deep * { box-sizing: border-box; }`,
];

const meta: Meta<RowsArgs> = {
  title: 'Components/SkillRows',
  decorators: [moduleMetadata({ imports: [JrSkillRows] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A glass card of skill families: one row per family with its label and a list of tech badges, the core stack ringed.',
          '',
          '#### When to use',
          '',
          '* To show the skills grouped by family, with `core: true` on the few items that define the profile.',
          '* Keep a family under twelve badges.',
          '',
          '#### When not to use',
          '',
          '* To ring more than a handful of badges: the ring loses its meaning.',
          '* On the fluid: it is a light glass card.',
          '',
          '#### Accessibility',
          '',
          '* One heading per row (level 3 unless `level` says otherwise) and a real list of badges.',
          '* Long labels wrap, the row never overflows at 390px.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="sr-wrap">
        <jr-skill-rows [rows]="rows" [level]="level" />
      </div>
    `,
    styles: STYLES,
  }),
  args: { rows: ROWS, level: 3 },
  argTypes: {
    rows: { control: 'object', description: 'Families, with `core: true` on the ringed items.' },
    level: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of each row label.' },
  },
};

export default meta;
type Story = StoryObj<RowsArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { rows: ROWS },
    template: `
      <div class="sr-wrap">
        <jr-skill-rows [rows]="rows" />
      </div>
    `,
    styles: STYLES,
  }),
};
