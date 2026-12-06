import { JrCardGrid } from '@joanroucoux/jr-ui/card-grid';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular-vite';

import { JrCertificationCard, type JrCertificationCardLevel, type JrCertificationVerify } from './certification-card';

type CertArgs = {
  id: string;
  issuer: string;
  title: string;
  date: string;
  verify: JrCertificationVerify | undefined;
  newTabLabel: string;
  level: JrCertificationCardLevel;
};

const verify = (href: string): JrCertificationVerify => ({ label: 'Vérifier', href });

const CERTS: { id: string; issuer: string; title: string; date: string; verify?: JrCertificationVerify }[] = [
  {
    id: 'safe',
    issuer: 'Scaled Agile',
    title: 'SAFe 6 Agilist',
    date: 'Mai 2024',
    verify: verify('https://www.credly.com/badges/7b2ea63c-efd3-4d3c-bdbf-e05430d1dcee'),
  },
  {
    id: 'aws',
    issuer: 'Amazon Web Services',
    title: 'AWS Cloud Practitioner',
    date: 'Mars 2021',
    verify: verify('https://www.credly.com/badges/913d05ed-2c20-42a2-bcfa-33fb38cebb6d'),
  },
  { id: 'psm', issuer: 'Scrum.org', title: 'Professional Scrum Master I', date: 'Avril 2020' },
  { id: 'toeic', issuer: 'ETS', title: 'TOEIC, 945 sur 990', date: 'Anglais, niveau C2' },
];

const STYLES = [
  `.cc-wrap { box-sizing: border-box; width: min(var(--container), 100% - 2 * var(--gutter)); margin: 0 auto; padding: 24px 0; line-height: 1.2; }`,
  `.cc-wrap ::ng-deep * { box-sizing: border-box; }`,
];

const meta: Meta<CertArgs> = {
  title: 'Components/CertificationCard',
  decorators: [moduleMetadata({ imports: [JrCertificationCard, JrCardGrid] })],
  parameters: {
    docs: {
      description: {
        component: [
          'A compact glass card for one certification: issuer, title, and a footer with the date and an optional verify link.',
          '',
          '#### When to use',
          '',
          '* To list certifications in a card grid of four columns, with a distinct `id` per card.',
          '* Omit `verify` when no public proof exists: the footer keeps only the date.',
          '',
          '#### When not to use',
          '',
          '* To add a link without a URL.',
          '* To change the minimum height per card: equal heights keep the row aligned.',
          '',
          '#### Accessibility',
          '',
          '* The verify link opens a new tab and is described by the title, so it is announced with the certification name.',
          '* The title is a heading (level 3 unless `level` says otherwise).',
        ].join('\n'),
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="cc-wrap">
        <div jr-card-grid [columns]="4">
          <jr-certification-card [id]="id" [issuer]="issuer" [title]="title" [date]="date" [verify]="verify" [newTabLabel]="newTabLabel" [level]="level" />
        </div>
      </div>
    `,
    styles: STYLES,
  }),
  args: {
    id: CERTS[0]!.id,
    issuer: CERTS[0]!.issuer,
    title: CERTS[0]!.title,
    date: CERTS[0]!.date,
    verify: CERTS[0]!.verify,
    newTabLabel: '(nouvel onglet)',
    level: 3,
  },
  argTypes: {
    id: { control: 'text', description: 'Builds the title id `certification-title-<id>`, unique on the page.' },
    issuer: { control: 'text', description: 'Who delivered it.' },
    title: { control: 'text', description: 'Certification name.' },
    date: { control: 'text', description: 'Date or level, already formatted.' },
    verify: { control: 'object', description: 'Label and href of the proof link, when there is one.' },
    newTabLabel: { control: 'text', description: 'Visually hidden text after the verify link.' },
    level: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of the title.' },
  },
};

export default meta;
type Story = StoryObj<CertArgs>;

export const Default: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    props: { certs: CERTS, tab: '(nouvel onglet)' },
    template: `
      <div class="cc-wrap">
        <div jr-card-grid [columns]="4">
          @for (cert of certs; track cert.id) {
            <jr-certification-card
              [id]="cert.id"
              [issuer]="cert.issuer"
              [title]="cert.title"
              [date]="cert.date"
              [verify]="cert.verify"
              [newTabLabel]="tab"
            />
          }
        </div>
      </div>
    `,
    styles: STYLES,
  }),
};
