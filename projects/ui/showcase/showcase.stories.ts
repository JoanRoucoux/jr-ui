import type { JrLinkRowItem } from '@joanroucoux/jr-ui/link-row';
import type { JrTechListItem } from '@joanroucoux/jr-ui/tech-list';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrShowcase, type JrShowcaseLevel, type JrShowcaseScreen } from './showcase';

type ShowcaseArgs = {
  id: string;
  title: string;
  mark: string;
  description: string;
  techs: JrTechListItem[];
  links: JrLinkRowItem[];
  newTabLabel: string;
  screensLabel: string;
  url: string;
  screens: JrShowcaseScreen[];
  defaultScreen: string;
  level: JrShowcaseLevel;
};

const MARK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#c8102e"/><path d="M8 22l8-12 8 12z" fill="#fff"/></svg>',
  );

const picture = (width: number, height: number, hue: number): string =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="hsl(${hue} 40% 92%)"/><rect x="${width * 0.06}" y="${height * 0.08}" width="${width * 0.5}" height="${height * 0.06}" rx="8" fill="hsl(${hue} 40% 70%)"/><rect x="${width * 0.06}" y="${height * 0.22}" width="${width * 0.88}" height="${height * 0.3}" rx="12" fill="hsl(${hue} 40% 82%)"/></svg>`,
  );

const shot = (id: string, label: string, hue: number, desktopAlt: string, mobileAlt: string): JrShowcaseScreen => ({
  id,
  label,
  desktop: { src: picture(1440, 900, hue), alt: desktopAlt },
  mobile: { src: picture(390, 844, hue), alt: mobileAlt },
});

const SCREENS: JrShowcaseScreen[] = [
  shot(
    'dashboard',
    'Portefeuille',
    210,
    'Écran Portefeuille de Cairn sur ordinateur : la vue d’ensemble du patrimoine et de ses enveloppes',
    'Écran Portefeuille de Cairn sur mobile : la vue d’ensemble du patrimoine et de ses enveloppes',
  ),
  shot(
    'allocation',
    'Répartition',
    150,
    'Écran Répartition de Cairn sur ordinateur : la répartition du patrimoine entre ses placements',
    'Écran Répartition de Cairn sur mobile : la répartition du patrimoine entre ses placements',
  ),
  shot(
    'holding',
    'Détail d’une ligne',
    30,
    'Écran Détail d’une ligne de Cairn sur ordinateur : les informations d’un placement',
    'Écran Détail d’une ligne de Cairn sur mobile : les informations d’un placement',
  ),
];

const TECHS: JrTechListItem[] = [
  { id: 'angular', label: 'Angular', icon: 'angular' },
  { id: 'springBoot', label: 'Spring Boot', icon: 'springboot' },
  { id: 'java', label: 'Java', icon: 'openjdk' },
  { id: 'kafka', label: 'Kafka', icon: 'apachekafka' },
  { id: 'postgresql', label: 'PostgreSQL', icon: 'postgresql' },
];

const LINKS: JrLinkRowItem[] = [
  { label: 'Code du back', href: 'https://github.com/JoanRoucoux/cairn', external: true },
  { label: 'Code du front', href: 'https://github.com/JoanRoucoux/cairn-web', external: true },
  {
    label: 'Storybook',
    href: 'https://joanroucoux.github.io/cairn-ui/?path=/docs/foundations-overview--docs',
    external: true,
  },
];

const DESCRIPTION =
  'Un suivi de patrimoine personnel, ligne par ligne. Chaque enveloppe (PEA, CTO, PER, assurance vie, crypto) est valorisée automatiquement à partir de plusieurs sources de cours.';

const STYLES = [
  `.sc-wrap { box-sizing: border-box; width: min(var(--container), 100% - 2 * var(--gutter)); margin: 0 auto; padding: 24px 0; line-height: 1.2; }`,
  `.sc-wrap ::ng-deep * { box-sizing: border-box; }`,
];

const meta: Meta<ShowcaseArgs> = {
  title: 'Components/Showcase',
  decorators: [moduleMetadata({ imports: [JrShowcase] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A large glass card presenting a product: title, description, stack and links over a night stage with a tabbed browser and phone mockup.',
          '',
          '#### When to use',
          '',
          '* To present one product with a few screens, each with a desktop and a mobile shot.',
          '* Give each screenshot its real ratio (1440 by 900 desktop, 390 by 844 mobile) and keep the screen labels short.',
          '',
          '#### When not to use',
          '',
          '* With autoplay or a carousel.',
          '* With a light device frame: the night stage is part of the look.',
          '',
          '#### Accessibility',
          '',
          '* A tablist of buttons with a roving tabindex: ArrowRight and ArrowLeft move to the next or previous screen and wrap, Home and End go to the first and last, and focus moves with the selection.',
          '* The panel has `tabindex="0"` and is labelled by the selected tab. The browser bar is `aria-hidden` and screenshots carry their own alt text.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="sc-wrap">
        <jr-showcase [id]="id" [title]="title" [mark]="mark" [description]="description" [techs]="techs" [links]="links" [newTabLabel]="newTabLabel" [screensLabel]="screensLabel" [url]="url" [screens]="screens" [defaultScreen]="defaultScreen" [level]="level" />
      </div>
    `,
    styles: STYLES,
  }),
  args: {
    id: 'cairn',
    title: 'Cairn',
    mark: MARK,
    description: DESCRIPTION,
    techs: TECHS,
    links: LINKS,
    newTabLabel: '(nouvel onglet)',
    screensLabel: 'Écrans de Cairn',
    url: 'cairn.joanroucoux.fr',
    screens: SCREENS,
    defaultScreen: 'dashboard',
    level: 3,
  },
  argTypes: {
    id: { control: 'text', description: 'Prefix of the tab and panel ids, unique on the page.' },
    title: { control: 'text', description: 'Product name, set in the wordmark font.' },
    mark: { control: 'text', description: 'URL of the decorative mark image.' },
    description: { control: 'text', description: 'One short paragraph.' },
    techs: { control: 'object', description: 'Small badges.' },
    links: { control: 'object', description: 'Links under the badges.' },
    newTabLabel: { control: 'text', description: 'Visually hidden text added to external links.' },
    screensLabel: { control: 'text', description: 'Accessible name of the tab list.' },
    url: { control: 'text', description: 'Address shown in the browser bar.' },
    screens: { control: 'object', description: 'One entry per tab, with a desktop and a mobile image.' },
    defaultScreen: { control: 'text', description: 'Initially selected screen id, the first one by default.' },
    level: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of the title.' },
  },
};

export default meta;
type Story = StoryObj<ShowcaseArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { mark: MARK, description: DESCRIPTION, techs: TECHS, links: LINKS, screens: SCREENS },
    template: `
      <div class="sc-wrap">
        <jr-showcase
          id="cairn"
          title="Cairn"
          newTabLabel="(nouvel onglet)"
          screensLabel="Écrans de Cairn"
          url="cairn.joanroucoux.fr"
          defaultScreen="dashboard"
          [mark]="mark"
          [description]="description"
          [techs]="techs"
          [links]="links"
          [screens]="screens"
        />
      </div>
    `,
    styles: STYLES,
  }),
};

const HUES: Record<string, number> = { dashboard: 210, allocation: 150, holding: 30 };

const RESPONSIVE_SCREENS: JrShowcaseScreen[] = SCREENS.map((screen) => {
  const hue = HUES[screen.id] ?? 210;
  return {
    ...screen,
    desktop: {
      ...screen.desktop,
      srcset: [480, 960, 1440].map((width) => `${picture(width, width * 0.625, hue)} ${width}w`).join(', '),
      sizes: '(min-width: 900px) 760px, 90vw',
    },
    mobile: {
      ...screen.mobile,
      srcset: [1, 2].map((ratio) => `${picture(390 * ratio, 844 * ratio, hue)} ${ratio}x`).join(', '),
    },
  };
});

export const Responsive: Story = {
  args: { screens: RESPONSIVE_SCREENS },
  parameters: {
    docs: {
      description: {
        story:
          'Each image can carry `srcset` and `sizes`, so a phone downloads a small desktop screenshot and one density of the phone screenshot. Without them the plain `src` is used. `width` and `height` default to 1440 by 900 and 390 by 844.',
      },
    },
  },
};
