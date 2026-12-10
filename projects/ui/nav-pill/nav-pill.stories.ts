import { JrFluidBackdrop } from '@joanroucoux/jr-ui/fluid';
import { JrLangSwitch, type JrLangSwitchLink } from '@joanroucoux/jr-ui/lang-switch';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrNavPill, type JrNavPillLink } from './nav-pill';

type NavPillArgs = { label: string; links: JrNavPillLink[]; fixed: boolean };

const LINKS: JrNavPillLink[] = [
  { label: 'Compétences', href: '#competences' },
  { label: 'Projets', href: '#projets' },
  { label: 'Expériences', href: '#experiences' },
  { label: 'Contact', href: '#contact' },
];

const LANGS: JrLangSwitchLink[] = [
  { code: 'fr', href: '/', name: 'Français' },
  { code: 'en', href: '/en', name: 'English' },
];

const STYLES = [
  `.np-stack { box-sizing: border-box; display: grid; gap: 0; line-height: 1.2; }`,
  `.np-strip { position: relative; box-sizing: border-box; height: 120px; padding-top: 16px; line-height: 1.2; }`,
  `.np-strip > .jr-nav-pill { position: relative; z-index: 2; }`,
  `.np-frame { line-height: 1.2; position: relative; box-sizing: border-box; height: 120px; overflow: hidden; transform: translateZ(0); }`,
];

const meta: Meta<NavPillArgs> = {
  title: 'Components/NavPill',
  decorators: [moduleMetadata({ imports: [JrNavPill, JrLangSwitch, JrFluidBackdrop] })],
  parameters: {
    docs: {
      description: {
        component: [
          'The light glass pill of in-page anchors, with an optional language switch at its end.',
          '',
          '#### When to use',
          '',
          '* As the page navigation over the fluid, with four short labels at most.',
          '* Put the language switch last, as projected content.',
          '',
          '#### When not to use',
          '',
          '* Twice with `fixed` on the same page.',
          '* To hold buttons or icons: the links are plain text.',
          '',
          '#### Accessibility',
          '',
          '* A `nav` landmark named by `label`, and real anchors.',
          '* In a routed application, provide `provideJrNavigate(() => { const router = inject(Router); return (url) => router.navigateByUrl(url); })` from `@joanroucoux/jr-ui/navigate` so a plain click routes instead of reloading. See Foundations/Navigation.',
          '* From 900px down only the first two links remain, from 360px down only the first, so keep the first link to the most useful section.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: { ...args, langs: LANGS },
    template: `
      <div class="np-stack">
        <div class="np-strip">
          <div jr-fluid-backdrop [edge]="1"></div>
          <nav jr-nav-pill [label]="label" [links]="links" [fixed]="fixed">
            <div jr-lang-switch label="Langue" current="fr" [links]="langs"></div>
          </nav>
        </div>
      </div>
    `,
    styles: STYLES,
  }),
  args: { label: 'Sections de la page', links: LINKS, fixed: false },
  argTypes: {
    label: { control: 'text', description: 'The `aria-label` of the nav.' },
    links: { control: 'object', description: 'The anchors, in order, each with a `label` and an `href`.' },
    fixed: {
      control: 'boolean',
      description: 'Pins the pill to the top of the viewport, centered, with `z-index: 20`.',
    },
  },
};

export default meta;
type Story = StoryObj<NavPillArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: {
    layout: 'fullscreen',
    a11y: { config: { rules: [{ id: 'landmark-unique', selector: '.np-strip > nav' }] } },
  },
  render: () => ({
    props: { links: LINKS, langs: LANGS },
    template: `
      <div class="np-stack">
        <div class="np-strip">
          <div jr-fluid-backdrop [edge]="1"></div>
          <nav jr-nav-pill label="Sections de la page" [links]="links">
            <div jr-lang-switch label="Langue" current="fr" [links]="langs"></div>
          </nav>
        </div>
        <div class="np-frame">
          <div jr-fluid-backdrop [edge]="1"></div>
          <nav jr-nav-pill label="Sections de la page" [links]="links" [fixed]="true">
            <div jr-lang-switch label="Langue" current="fr" [links]="langs"></div>
          </nav>
        </div>
      </div>
    `,
    styles: STYLES,
  }),
};
