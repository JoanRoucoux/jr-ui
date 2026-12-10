import { JrButton } from '@joanroucoux/jr-ui/button';
import { JrFluidStage } from '@joanroucoux/jr-ui/fluid-stage';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrContactIntro } from './contact-intro';

type ContactArgs = { title: string; text: string };

const STYLES = [
  `.ci-stack { box-sizing: border-box; display: grid; gap: 0; line-height: 1.2; }`,
  `.ci-stack ::ng-deep * { box-sizing: border-box; }`,
];

const TEMPLATE = `
  <div class="ci-stack">
    <div jr-fluid-stage variant="contact">
      <div jr-contact-intro [title]="title" [text]="text">
        <ng-container ngProjectAs="[data-slot=actions]">
          <a jr-button variant="solid" href="mailto:joan.roucoux@gmail.com">joan.roucoux@gmail.com</a>
          <a jr-button variant="glass-dark" href="https://www.linkedin.com/in/joanroucoux/" [external]="true" [newTabLabel]="tab">LinkedIn</a>
          <a jr-button variant="glass-dark" href="https://github.com/JoanRoucoux" [external]="true" [newTabLabel]="tab">GitHub</a>
          <a jr-button variant="glass-dark" href="https://dev.to/joanroucoux" [external]="true" [newTabLabel]="tab">Dev.to</a>
          <a jr-button variant="glass-dark" href="/cv/joan-roucoux.pdf" [external]="true" [newTabLabel]="tab">Télécharger le CV</a>
        </ng-container>
      </div>
    </div>
  </div>
`;

const meta: Meta<ContactArgs> = {
  title: 'Components/ContactIntro',
  decorators: [moduleMetadata({ imports: [JrContactIntro, JrFluidStage, JrButton] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The contact block content: a title, a question and the actions, in white over the fluid.',
          '',
          '#### When to use',
          '',
          '* Inside a fluid stage of variant `contact`, followed by the footer bar.',
          '* Project the buttons through `data-slot="actions"`: the email (solid) then the profiles and the resume (glass dark, external).',
          '* Project into the `actions` slot with `data-slot="actions"` on one element, or with `ngProjectAs="[data-slot=actions]"` on an `ng-container` to project several elements with no wrapper.',
          '',
          '#### When not to use',
          '',
          '* With a title larger than its token: the contact block stays modest.',
          '* On the light page: the text is white.',
          '',
          '#### Accessibility',
          '',
          '* A level 2 heading opens the block.',
          '* The email button stays in the same tab, the others open a new tab and announce it through their `newTabLabel`.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({ props: { ...args, tab: '(nouvel onglet)' }, template: TEMPLATE, styles: STYLES }),
  args: { title: 'Parlons-en', text: 'Une mission en Angular, en Java Spring Boot ou sur les deux ?' },
  argTypes: {
    title: { control: 'text', description: 'The `h2` text.' },
    text: { control: 'text', description: 'The question under the title.' },
  },
};

export default meta;
type Story = StoryObj<ContactArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: {
      title: 'Parlons-en',
      text: 'Une mission en Angular, en Java Spring Boot ou sur les deux ?',
      tab: '(nouvel onglet)',
    },
    template: TEMPLATE,
    styles: STYLES,
  }),
};
