import { JrContainer } from '@joanroucoux/jr-ui/container';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrSectionHead, type JrSectionHeadLevel } from './section-head';

type HeadArgs = { title: string; lede: string; index: number; level: JrSectionHeadLevel };

const HEADS: [string, string, number, JrSectionHeadLevel][] = [
  ['Compétences', 'Cerclées, les technologies au cœur de mes missions.', 2, 2],
  ['Projets', 'Ce que je construis en dehors des missions, du code jusqu’à la mise en production.', 3, 2],
  ['Expériences', 'Dans la banque depuis 2018, du développement au rôle de tech lead.', 4, 3],
];

const meta: Meta<HeadArgs> = {
  title: 'Components/SectionHead',
  decorators: [moduleMetadata({ imports: [JrSectionHead, JrContainer] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The centered head of a page section: a fluid title, then a one line lede in soft ink.',
          '',
          '#### When to use',
          '',
          '* At the top of each section of the light page, with a distinct `index` per title.',
          '* Keep the lede to one sentence of about 80 characters or fewer.',
          '',
          '#### When not to use',
          '',
          '* With markup in the title: it is drawn on a canvas as plain text.',
          '* Left aligned: every section head is centered.',
          '',
          '#### Accessibility',
          '',
          '* The title is a real heading with its text in the DOM, the canvas is `aria-hidden`.',
          '* Keep one `h1` per page and use `level` (2 to 6) to keep the outline in order.',
          '* Bind `title` with `[title]` so no native tooltip attribute is rendered.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="lh-stack">
        <div jr-container><div jr-section-head [title]="title" [lede]="lede" [index]="index" [level]="level"></div></div>
      </div>
    `,
    styles: [
      `.lh-stack { box-sizing: border-box; display: grid; gap: 48px; padding: 40px 0; line-height: 1.2; }`,
      `.lh-stack ::ng-deep * { box-sizing: border-box; }`,
    ],
  }),
  args: { title: 'Compétences', lede: 'Cerclées, les technologies au cœur de mes missions.', index: 2, level: 2 },
  argTypes: {
    title: { control: 'text', description: 'The heading text, painted by the fluid when WebGL is available.' },
    lede: { control: 'text', description: 'One sentence under the title.' },
    index: { control: 'number', description: 'Picks the slice of the fluid atlas, so neighbouring titles differ.' },
    level: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of the title.' },
  },
};

export default meta;
type Story = StoryObj<HeadArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { heads: HEADS },
    template: `
      <div class="lh-stack">
        <div jr-container>
          @for (head of heads; track head[0]) {
            <div jr-section-head [title]="head[0]" [lede]="head[1]" [index]="head[2]" [level]="head[3]"></div>
          }
        </div>
      </div>
    `,
    styles: [
      `.lh-stack { box-sizing: border-box; display: grid; gap: 48px; padding: 40px 0; line-height: 1.2; }`,
      `.lh-stack ::ng-deep * { box-sizing: border-box; }`,
    ],
  }),
};
