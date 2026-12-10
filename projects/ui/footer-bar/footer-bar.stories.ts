import { JrFluidStage } from '@joanroucoux/jr-ui/fluid-stage';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrFooterBar, type JrFooterBarLink } from './footer-bar';

type FooterBarArgs = {
  name: string;
  role: string;
  links: JrFooterBarLink[];
  owner: string;
  legal: JrFooterBarLink;
};

const ARGS: FooterBarArgs = {
  name: 'Joan Roucoux',
  role: 'Développeur full stack senior, freelance',
  links: [
    { label: 'Compétences', href: '#competences' },
    { label: 'Projets', href: '#projets' },
    { label: 'Expériences', href: '#experiences' },
    { label: 'Articles', href: '#articles' },
  ],
  owner: 'JR Consulting, 2026',
  legal: { label: 'Mentions légales', href: '/mentions-legales' },
};

const STYLES = [
  `.fb-stack { box-sizing: border-box; display: grid; gap: 0; line-height: 1.2; }`,
  `.fb-stack ::ng-deep * { box-sizing: border-box; }`,
  `.fb-contact { margin: 0; font-size: var(--t-contact); line-height: 0.96; }`,
];

const TEMPLATE = `
  <div class="fb-stack">
    <div jr-fluid-stage variant="contact">
      <h2 class="jr-display fb-contact">Parlons-en</h2>
      <footer jr-footer-bar [name]="name" [role]="role" [links]="links" [owner]="owner" [legal]="legal"></footer>
    </div>
  </div>
`;

const meta: Meta<FooterBarArgs> = {
  title: 'Components/FooterBar',
  decorators: [moduleMetadata({ imports: [JrFooterBar, JrFluidStage] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The dark glass footer bar: identity on the left, section links in the center, owner and legal link on the right.',
          '',
          '#### When to use',
          '',
          '* As the last child of a `FluidStage` with variant `contact`.',
          '',
          '#### When not to use',
          '',
          '* On a light surface: it is white text on dark glass.',
          '* To hold buttons: it holds links only.',
          '',
          '#### Accessibility',
          '',
          '* A `footer` landmark with real anchors, each with the foundation focus ring in white.',
          '* Keep it over the fluid or a night block so the white text keeps its contrast.',
          '* Under 900px it falls to one centered column.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({ props: args, template: TEMPLATE, styles: STYLES }),
  args: ARGS,
  argTypes: {
    name: { control: 'text', description: 'The person or brand.' },
    role: { control: 'text', description: 'The line under the name.' },
    links: { control: 'object', description: 'The section links, each with a `label` and an `href`.' },
    owner: { control: 'text', description: 'The owner and year text.' },
    legal: { control: 'object', description: 'The legal notice link, with a `label` and an `href`.' },
  },
};

export default meta;
type Story = StoryObj<FooterBarArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({ props: ARGS, template: TEMPLATE, styles: STYLES }),
};
