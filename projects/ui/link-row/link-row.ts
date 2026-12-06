import { Component, ViewEncapsulation, input } from '@angular/core';

import { JrTextLink } from '@joanroucoux/jr-ui/text-link';

export type JrLink = {
  label: string;
  href: string;
  external?: boolean;
  describedBy?: string;
};

@Component({
  selector: 'p[jr-link-row]',
  imports: [JrTextLink],
  template: `
    @for (link of links(); track link.href + link.label) {
      <a
        jr-text-link
        [describedBy]="link.describedBy"
        [external]="link.external ?? false"
        [href]="link.href"
        [newTabLabel]="newTabLabel()"
        >{{ link.label }}</a
      >
    }
  `,
  styleUrl: './link-row.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-link-row' },
})
export class JrLinkRow {
  readonly links = input.required<JrLink[]>();
  readonly newTabLabel = input<string>();
}
