import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrLogoTile } from './logo-tile';

type LogoArgs = { src: string; alt: string; label: string; background: string };

const LOGO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 62 62"><rect width="62" height="62" fill="#c8102e"/><path d="M14 31h34M31 14v34" stroke="#fff" stroke-width="6"/></svg>',
  );

const meta: Meta<LogoArgs> = {
  title: 'Components/LogoTile',
  decorators: [moduleMetadata({ imports: [JrLogoTile] })],
  parameters: {
    docs: {
      description: {
        component: [
          'An opaque 72px rounded tile holding a company logo: an image, a colored brand block, or a custom mark.',
          '',
          '#### When to use',
          '',
          '* In a timeline column so the 72px width lines up.',
          '* Pass the brand color as `background`: the tile never hardcodes one.',
          '',
          '#### When not to use',
          '',
          '* To make it glass: it is opaque.',
          '* To scale the image above 86% of the tile.',
          '',
          '#### Accessibility',
          '',
          '* With `src`, the image carries the alt text.',
          '* With no `src` and a `label`, the tile is an `img` role with that label.',
          '* With neither, the tile is decorative (`aria-hidden`).',
          '* Marks are content: the projected mark is styled by the consumer, never by the tile.',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="lt-stack">
        <div jr-logo-tile [src]="src" [alt]="alt" [label]="label" [background]="background || undefined"></div>
      </div>
    `,
    styles: [`.lt-stack { box-sizing: border-box; display: flex; padding: 24px; line-height: 1.2; }`],
  }),
  args: { src: LOGO, alt: 'Logo de démonstration', label: '', background: '' },
  argTypes: {
    src: { control: 'text', description: 'Logo image URL.' },
    alt: { control: 'text', description: 'Alt text of the image.' },
    label: { control: 'text', description: 'With no `src`, gives the tile `role="img"` and this `aria-label`.' },
    background: { control: 'text', description: 'Any CSS background, brand color or gradient.' },
  },
};

export default meta;
type Story = StoryObj<LogoArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: {
    layout: 'fullscreen',
    a11y: { config: { rules: [{ id: 'color-contrast', selector: '.lt-orange', enabled: false }] } },
  },
  render: () => ({
    props: { logo: LOGO },
    template: `
      <div class="lt-stack">
        <div jr-logo-tile [src]="logo" alt="Caisse des Dépôts, en freelance" background="var(--logo-brand-red)"></div>
        <div
          jr-logo-tile
          label="Société Générale, équipe Cartes"
          background="linear-gradient(var(--logo-brand-red-split) 0 50%, var(--logo-brand-black) 50% 100%)"
        >
          <span class="lt-sg-bar"></span>
        </div>
        <div jr-logo-tile label="Orange, Bagnolet" background="var(--logo-brand-orange)">
          <span class="lt-orange">orange</span>
        </div>
        <div jr-logo-tile>
          <svg class="lt-cap" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
            <path d="M22 10v6" />
            <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
          </svg>
        </div>
      </div>
    `,
    styles: [
      `.lt-stack { box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 24px; padding: 24px; line-height: 1.2; }`,
      `.lt-stack ::ng-deep * { box-sizing: border-box; }`,
      `.lt-sg-bar { box-sizing: border-box; width: 40%; height: 4px; background: var(--white); }`,
      `.lt-orange { box-sizing: border-box; position: absolute; left: 9px; bottom: 9px; color: var(--white); font-size: 14px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; }`,
      `.lt-cap { box-sizing: border-box; display: block; width: 34px; height: 34px; }`,
    ],
  }),
};
