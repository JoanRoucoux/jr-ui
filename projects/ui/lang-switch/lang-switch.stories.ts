import { JrNavPill } from '@joanroucoux/jr-ui/nav-pill';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { type JrLangCode, JrLangSwitch, type JrLangSwitchLink } from './lang-switch';

type LangSwitchArgs = { label: string; current: JrLangCode; links: JrLangSwitchLink[] };

const LINKS: JrLangSwitchLink[] = [
  { code: 'fr', href: '/', name: 'Français' },
  { code: 'en', href: '/en', name: 'English' },
];

const STYLES = [
  `.ls-stack { box-sizing: border-box; display: grid; gap: 24px; padding: 24px; line-height: 1.2; color: var(--ink); }`,
  `.ls-pill { box-sizing: border-box; display: flex; line-height: 1.2; }`,
];

const meta: Meta<LangSwitchArgs> = {
  title: 'Components/LangSwitch',
  decorators: [moduleMetadata({ imports: [JrLangSwitch, JrNavPill] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A two language switch: the current language as plain text, the other as a link with an accessible full name.',
          '',
          '#### When to use',
          '',
          '* At the end of the page navigation, or alone in a header or footer.',
          '* Pass the language names in their own language, one entry per language, the current one included.',
          '',
          '#### When not to use',
          '',
          '* To link to the current page: the current language is not a link.',
          '* With flags instead of language codes.',
          '',
          '#### Accessibility',
          '',
          '* A `group` named by `label`. The current language carries `aria-current="true"`.',
          '* Each link has `hreflang` and `lang`, its accessible name is the language name and not the visible code.',
          '* A container restyles it only through the `--jr-lang-switch-*` custom properties.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="ls-stack">
        <div jr-lang-switch [label]="label" [current]="current" [links]="links"></div>
      </div>
    `,
    styles: STYLES,
  }),
  args: { label: 'Langue', current: 'fr', links: LINKS },
  argTypes: {
    label: { control: 'text', description: 'The `aria-label` of the group.' },
    current: { control: 'inline-radio', options: ['fr', 'en'], description: 'The page language, shown as plain text.' },
    links: {
      control: 'object',
      description: 'Every language, the current one included, with its `code`, `href` and `name`.',
    },
  },
};

export default meta;
type Story = StoryObj<LangSwitchArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { links: LINKS, pillLinks: [{ label: 'Contact', href: '#contact' }] },
    template: `
      <div class="ls-stack">
        <div jr-lang-switch label="Langue" current="fr" [links]="links"></div>
        <div jr-lang-switch label="Language" current="en" [links]="links"></div>
        <div class="ls-pill">
          <nav jr-nav-pill label="Sections de la page" [links]="pillLinks">
            <div jr-lang-switch label="Langue" current="fr" [links]="links"></div>
          </nav>
        </div>
      </div>
    `,
    styles: STYLES,
  }),
};
