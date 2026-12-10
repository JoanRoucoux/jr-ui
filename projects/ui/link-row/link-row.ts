import { Component, ViewEncapsulation, inject, input } from '@angular/core';

import { JR_NAVIGATE, jrNavigateOnClick } from '@joanroucoux/jr-ui/navigate';
import { JrTextLink } from '@joanroucoux/jr-ui/text-link';

export type JrLinkRowItem = {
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
        (click)="navigate($event)"
        >{{ link.label }}</a
      >
    }
  `,
  styleUrl: './link-row.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-link-row' },
})
export class JrLinkRow {
  private readonly navigateHandler = inject(JR_NAVIGATE, { optional: true });

  protected navigate(event: MouseEvent): void {
    jrNavigateOnClick(event, this.navigateHandler);
  }

  readonly links = input.required<JrLinkRowItem[]>();
  readonly newTabLabel = input<string>();
}
