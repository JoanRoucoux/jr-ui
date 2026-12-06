import type { JrTechBadgeSize } from '@joanroucoux/jr-ui/tech-badge';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrTechList, type JrTechListItem } from './tech-list';

type ListArgs = { items: JrTechListItem[]; size: JrTechBadgeSize; markCore: boolean };

const TECH: Record<string, [string, string?]> = {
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
  vite: ['Vite', 'vite'],
  shadcn: ['shadcn/ui', 'shadcnui'],
  zod: ['Zod', 'zod'],
  redis: ['Redis', 'redis'],
  nginx: ['Nginx', 'nginx'],
  terraform: ['Terraform', 'terraform'],
  ansible: ['Ansible', 'ansible'],
  caddy: ['Caddy', 'caddy'],
};

const CORE = ['angular', 'java', 'springBoot', 'kafka'];

const items = (ids: string[], markCore: boolean): JrTechListItem[] =>
  ids.map((id) => ({
    id,
    label: TECH[id]![0],
    icon: TECH[id]![1] as JrTechListItem['icon'],
    core: markCore && CORE.includes(id),
  }));

const ROWS: [string, string[]][] = [
  ['Front', ['angular', 'typescript', 'react', 'reactNative', 'redux']],
  ['Back', ['java', 'springBoot', 'kafka', 'postgresql', 'nodejs', 'graphql', 'mongodb', 'hexagonal']],
  ['Design', ['figma', 'designSystem', 'storybook', 'tailwind', 'accessibility']],
  [
    'Qualité et livraison',
    [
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
    ],
  ],
  ['IA appliquée', ['claudeCode', 'skillsMcp', 'copilot', 'mistral']],
  ['Méthodes', ['scrum', 'safe', 'codeReview', 'gdpr']],
];

const CARDS: [string, string[]][] = [
  ['Infra', ['terraform', 'ansible', 'docker', 'caddy']],
  ['Starters', ['angular', 'react', 'springBoot']],
  ['Raccourcisseur d’URL', ['nodejs', 'mongodb', 'redis', 'nginx', 'docker']],
  ['Sous-titres', ['react', 'vite', 'shadcn', 'zod']],
];

const meta: Meta<ListArgs> = {
  title: 'Components/TechList',
  decorators: [moduleMetadata({ imports: [JrTechList] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A wrapping list of tech badges, in a regular size for skills rows or a compact one for cards.',
          '',
          '#### When to use',
          '',
          '* Resolve the label (translation included) before passing the items.',
          '* Keep the order of the items, it is the order of emphasis.',
          '',
          '#### When not to use',
          '',
          '* To set `core` on items of a `sm` list: cards do not ring any badge.',
          '* To put a heading inside the list: use one next to it.',
          '',
          '#### Accessibility',
          '',
          '* A real list: assistive technology announces the number of items.',
          '* Labels are text, icons are decorative.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="tl-stack"><ul jr-tech-list [items]="items" [size]="size" [markCore]="markCore"></ul></div>`,
    styles: [`.tl-stack { box-sizing: border-box; padding: 24px; line-height: 1.2; }`],
  }),
  args: { items: items(ROWS[1]![1], true), size: 'md', markCore: true },
  argTypes: {
    items: { control: 'object', description: 'The badges: id, label, icon and core.' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Passed to every badge.' },
    markCore: { control: 'boolean', description: 'When false, core on an item is ignored.' },
  },
};

export default meta;
type Story = StoryObj<ListArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: {
      rows: ROWS.map(([title, ids]) => ({ title, items: items(ids, true) })),
      cards: CARDS.map(([title, ids]) => ({ title, items: items(ids, false) })),
    },
    template: `
      <div class="tl-stack">
        <div class="tl-card jr-glass">
          <ul class="tl-rows">
            @for (row of rows; track row.title) {
              <li><p class="tl-title">{{ row.title }}</p><ul jr-tech-list [items]="row.items" [markCore]="true"></ul></li>
            }
          </ul>
        </div>
        <div class="tl-card jr-glass">
          <ul class="tl-rows">
            @for (card of cards; track card.title) {
              <li><p class="tl-title">{{ card.title }}</p><ul jr-tech-list [items]="card.items" size="sm"></ul></li>
            }
          </ul>
        </div>
      </div>
    `,
    styles: [
      `.tl-stack { box-sizing: border-box; display: grid; gap: 24px; padding: 24px; line-height: 1.2; }`,
      `.tl-card { box-sizing: border-box; border-radius: 28px; padding: 28px 32px; }`,
      `.tl-rows { box-sizing: border-box; display: grid; gap: 20px; margin: 0; padding: 0; list-style: none; }`,
      `.tl-title { box-sizing: border-box; margin: 0 0 12px; font-family: var(--font-display); font-size: 22px; font-weight: 700; line-height: 1.1; color: var(--text-primary); }`,
    ],
  }),
};
