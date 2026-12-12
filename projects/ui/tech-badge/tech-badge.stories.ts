import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrTechBadge, type JrTechBadgeSize } from './tech-badge';
import { JR_TECH_ICON_IDS, type JrTechIcon } from './tech-icons';

type BadgeArgs = { icon: JrTechIcon | undefined; core: boolean; size: JrTechBadgeSize; label: string };

const meta: Meta<BadgeArgs> = {
  title: 'Components/TechBadge',
  decorators: [moduleMetadata({ imports: [JrTechBadge] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A white pill with a technology icon and its name, optionally ringed by the blue to magenta gradient to mark the core stack.',
          '',
          '#### When to use',
          '',
          '* Pass the resolved, translated label as the content.',
          '* Mark `core` only through a TechList with `markCore`, so the ring stays rare.',
          '* Serve the icon files from `@joanroucoux/jr-ui/styles/tech` at `/tech/`, or provide another base with `provideJrTechIconBase(url)`.',
          '',
          '#### When not to use',
          '',
          '* To make a badge clickable or add a hover effect: it is not a control.',
          '* To recolor the icons: they are the brand files unchanged.',
          '',
          '#### Accessibility',
          '',
          '* The icon has an empty `alt`: the label is the text, so the badge reads as its name only.',
          '* A badge is not focusable.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<div class="tb-stack"><span jr-tech-badge [icon]="icon" [core]="core" [size]="size">{{ label }}</span></div>`,
    styles: [`.tb-stack { box-sizing: border-box; padding: 24px; line-height: 1.2; }`],
  }),
  args: { icon: 'angular', core: false, size: 'md', label: 'Angular' },
  argTypes: {
    icon: {
      control: 'select',
      options: [undefined, ...JR_TECH_ICON_IDS],
      description:
        'One of JR_TECH_ICON_IDS, resolved to a file named after the id under the icon base. No icon gives the plain look.',
    },
    core: { control: 'boolean', description: 'Gradient ring and heavier weight.' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Compact size for cards.' },
    label: { control: 'text', description: 'Projected label.' },
  },
};

export default meta;
type Story = StoryObj<BadgeArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    template: `
      <div class="tb-stack">
        <div class="tb-row">
          <span jr-tech-badge icon="angular" [core]="true">Angular</span>
          <span jr-tech-badge icon="openjdk" [core]="true">Java</span>
          <span jr-tech-badge icon="typescript">TypeScript</span>
          <span jr-tech-badge icon="react">React</span>
          <span jr-tech-badge icon="postgresql">PostgreSQL</span>
          <span jr-tech-badge>Architecture hexagonale</span>
          <span jr-tech-badge [core]="true">Revue de code</span>
        </div>
        <div class="tb-row">
          <span jr-tech-badge size="sm" icon="terraform">Terraform</span>
          <span jr-tech-badge size="sm" icon="ansible">Ansible</span>
          <span jr-tech-badge size="sm" icon="docker">Docker</span>
          <span jr-tech-badge size="sm">Accessibilité</span>
        </div>
      </div>
    `,
    styles: [
      `.tb-stack { box-sizing: border-box; display: grid; gap: 20px; padding: 24px; line-height: 1.2; }`,
      `.tb-row { box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }`,
    ],
  }),
};
