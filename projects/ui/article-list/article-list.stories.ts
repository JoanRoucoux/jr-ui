import type { JrTechIcon } from '@joanroucoux/jr-ui/tech-badge';
import type { JrTechListItem } from '@joanroucoux/jr-ui/tech-list';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrArticleList, type JrArticleListItem, type JrArticleListLevel } from './article-list';

type ListArgs = { items: JrArticleListItem[]; readLabel: string; newTabLabel: string; level: JrArticleListLevel };

const TECH: Record<string, [string, JrTechIcon?]> = {
  react: ['React', 'react'],
  typescript: ['TypeScript', 'typescript'],
  docker: ['Docker', 'docker'],
  githubActions: ['GitHub Actions', 'githubactions'],
  nodejs: ['Node.js', 'nodedotjs'],
  mongodb: ['MongoDB', 'mongodb'],
  tailwind: ['Tailwind CSS', 'tailwindcss'],
  vite: ['Vite', 'vite'],
  shadcn: ['shadcn/ui', 'shadcnui'],
  reactHookForm: ['React Hook Form', 'reacthookform'],
  zod: ['Zod', 'zod'],
  redis: ['Redis', 'redis'],
  nginx: ['Nginx', 'nginx'],
  deno: ['Deno', 'deno'],
  qwik: ['Qwik', 'qwik'],
};

const items = (ids: string[]): JrTechListItem[] => ids.map((id) => ({ id, label: TECH[id]![0], icon: TECH[id]![1] }));

const ARTICLES: JrArticleListItem[] = [
  {
    id: 'subtitles',
    date: 'Janvier 2025',
    title: 'Synchroniser des sous-titres avec React, React Hook Form et shadcn/ui',
    href: 'https://dev.to/joanroucoux/easily-sync-your-subtitles-with-react-rhf-and-shadcnui-3gfe',
    techs: items(['react', 'vite', 'shadcn', 'reactHookForm', 'zod']),
  },
  {
    id: 'shortener',
    date: 'Novembre 2024',
    title: 'Construire un raccourcisseur d’URL avec Node.js, en deux parties',
    href: 'https://dev.to/joanroucoux/building-a-scalable-url-shortener-with-nodejs-part-12-232i',
    techs: items(['nodejs', 'mongodb', 'redis', 'nginx', 'docker']),
  },
  {
    id: 'readme',
    date: 'Septembre 2024',
    title: 'Mettre à jour son README avec ses derniers articles',
    href: 'https://dev.to/joanroucoux/update-readme-with-latest-articles-using-github-actions-41m3',
    techs: items(['githubActions', 'deno', 'typescript']),
  },
  {
    id: 'marvel',
    date: 'Juillet 2024',
    title: 'Construire une application de recherche Marvel avec Qwik',
    href: 'https://dev.to/joanroucoux/building-a-marvel-search-application-with-qwik-ll7',
    techs: items(['qwik', 'tailwind']),
  },
];

const STYLES = [
  `.al-wrap { box-sizing: border-box; width: min(var(--container), 100% - 2 * var(--gutter)); margin: 0 auto; padding: 24px 0; line-height: 1.2; }`,
  `.al-wrap ::ng-deep * { box-sizing: border-box; }`,
];

const meta: Meta<ListArgs> = {
  title: 'Components/ArticleList',
  decorators: [moduleMetadata({ imports: [JrArticleList] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A glass card listing articles: a date, the title as a link with its small tech badges, and a read link.',
          '',
          '#### When to use',
          '',
          '* To list published articles with their date and stack, each with a distinct `id`.',
          '* Pass dates already formatted in the page language and keep the same href on both links.',
          '',
          '#### When not to use',
          '',
          '* With more than five badges on a row.',
          '* For a list of projects: use the project card.',
          '',
          '#### Accessibility',
          '',
          '* Each row has two links to the same article: the title (with hidden new tab text) and the read link, described by the title.',
          '* Each title is a heading (level 3 unless `level` says otherwise).',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="al-wrap">
        <jr-article-list [items]="items" [readLabel]="readLabel" [newTabLabel]="newTabLabel" [level]="level" />
      </div>
    `,
    styles: STYLES,
  }),
  args: { items: ARTICLES, readLabel: 'Lire', newTabLabel: '(nouvel onglet)', level: 3 },
  argTypes: {
    items: { control: 'object', description: 'The articles; each `id` builds its title id and must be unique.' },
    readLabel: { control: 'text', description: 'Label of the right hand link.' },
    newTabLabel: { control: 'text', description: 'Visually hidden text for both links.' },
    level: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of each title.' },
  },
};

export default meta;
type Story = StoryObj<ListArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { items: ARTICLES },
    template: `
      <div class="al-wrap">
        <jr-article-list [items]="items" readLabel="Lire" newTabLabel="(nouvel onglet)" />
      </div>
    `,
    styles: STYLES,
  }),
};
