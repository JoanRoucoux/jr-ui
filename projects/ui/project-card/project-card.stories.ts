import { JrCardGrid } from '@joanroucoux/jr-ui/card-grid';
import type { JrLinkRowItem } from '@joanroucoux/jr-ui/link-row';
import type { JrTechIcon } from '@joanroucoux/jr-ui/tech-badge';
import type { JrTechListItem } from '@joanroucoux/jr-ui/tech-list';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrProjectCard, type JrProjectCardLevel } from './project-card';

type CardArgs = {
  id: string;
  title: string;
  description: string;
  techs: JrTechListItem[];
  links: JrLinkRowItem[];
  newTabLabel: string;
  level: JrProjectCardLevel;
  focusableTitle: boolean;
};

const TECH: Record<string, [string, JrTechIcon?]> = {
  angular: ['Angular', 'angular'],
  react: ['React', 'react'],
  springBoot: ['Spring Boot', 'springboot'],
  docker: ['Docker', 'docker'],
  terraform: ['Terraform', 'terraform'],
  ansible: ['Ansible', 'ansible'],
  caddy: ['Caddy', 'caddy'],
};

const items = (ids: string[]): JrTechListItem[] => ids.map((id) => ({ id, label: TECH[id]![0], icon: TECH[id]![1] }));

const CARDS = [
  {
    id: 'starters',
    title: 'Starters',
    description:
      'Une famille de socles (Angular, React, Spring Boot en architecture hexagonale) et un générateur qui crée une application avec tests, CI et conventions déjà en place. Ce site en est issu.',
    techs: items(['angular', 'react', 'springBoot']),
    href: 'https://github.com/JoanRoucoux/starter-generator',
  },
  {
    id: 'infra',
    title: 'Infra',
    description:
      'Mon infrastructure auto-hébergée, entièrement décrite en code : serveurs, DNS, proxy partagé et supervision. Cairn et ce site tournent dessus.',
    techs: items(['terraform', 'ansible', 'docker', 'caddy']),
    href: 'https://github.com/JoanRoucoux/infra',
  },
];

const STYLES = [
  `.pc-wrap { box-sizing: border-box; width: min(var(--container), 100% - 2 * var(--gutter)); margin: 0 auto; padding: 24px 0; line-height: 1.2; }`,
  `.pc-wrap ::ng-deep * { box-sizing: border-box; }`,
];

const meta: Meta<CardArgs> = {
  title: 'Components/ProjectCard',
  decorators: [moduleMetadata({ imports: [JrProjectCard, JrCardGrid] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A glass card for one project: title, description, small tech badges and a row of links.',
          '',
          '#### When to use',
          '',
          '* To present a project with a short description, its stack and where to find it.',
          '* Inside a card grid of two columns, with a distinct `id` per card.',
          '',
          '#### When not to use',
          '',
          '* For a ringed core stack: the ring belongs to the skills rows.',
          '* To lift or tilt the card on hover.',
          '',
          '#### Accessibility',
          '',
          '* The title is a heading (level 3 unless `level` says otherwise) and every link is described by it.',
          '* External links announce the new tab text when `newTabLabel` is set.',
          '* `focusableTitle` adds `tabindex="-1"` to the title, so focus can move to it after new cards are revealed: call `focusTitle()` or focus `#project-title-<id>`.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="pc-wrap">
        <div jr-card-grid [columns]="2">
          <jr-project-card [id]="id" [title]="title" [description]="description" [techs]="techs" [links]="links" [newTabLabel]="newTabLabel" [level]="level" [focusableTitle]="focusableTitle" />
        </div>
      </div>
    `,
    styles: STYLES,
  }),
  args: {
    id: CARDS[0]!.id,
    title: CARDS[0]!.title,
    description: CARDS[0]!.description,
    techs: CARDS[0]!.techs,
    links: [{ label: 'Voir le code', href: CARDS[0]!.href, external: true }],
    newTabLabel: '(nouvel onglet)',
    level: 3,
    focusableTitle: false,
  },
  argTypes: {
    id: { control: 'text', description: 'Builds the title id `project-title-<id>`, unique on the page.' },
    title: { control: 'text', description: 'Project name.' },
    description: { control: 'text', description: 'One short paragraph.' },
    techs: { control: 'object', description: 'Small badges, never ringed.' },
    links: { control: 'object', description: 'Links, each described by the title unless it brings its own.' },
    newTabLabel: { control: 'text', description: 'Visually hidden text added to external links.' },
    level: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of the title.' },
    focusableTitle: {
      control: 'boolean',
      description:
        'Puts tabindex="-1" on the title so it can take focus from code, for example after revealing more cards. Focus it with `focusTitle()` on the component or `document.getElementById("project-title-<id>")`.',
    },
  },
};

export default meta;
type Story = StoryObj<CardArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { cards: CARDS, tab: '(nouvel onglet)' },
    template: `
      <div class="pc-wrap">
        <div jr-card-grid [columns]="2">
          @for (card of cards; track card.id) {
            <jr-project-card
              [id]="card.id"
              [title]="card.title"
              [description]="card.description"
              [techs]="card.techs"
              [links]="[{ label: 'Voir le code', href: card.href, external: true }]"
              [newTabLabel]="tab"
            />
          }
        </div>
      </div>
    `,
    styles: STYLES,
  }),
};
