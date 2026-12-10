import { Component, ViewEncapsulation, booleanAttribute, input } from '@angular/core';

import { JrExternalIcon } from '@joanroucoux/jr-ui/external-icon';

@Component({
  selector: 'a[jr-text-link]',
  imports: [JrExternalIcon],
  template: `
    <ng-content />
    @if (external()) {
      <jr-external-icon [newTabLabel]="newTabLabel()" />
    }
  `,
  styleUrl: './text-link.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'jr-text-link',
    '[attr.aria-describedby]': 'describedBy() ?? null',
    '[attr.target]': 'external() ? "_blank" : null',
    '[attr.rel]': 'external() ? "noopener" : null',
  },
})
export class JrTextLink {
  readonly external = input(false, { transform: booleanAttribute });
  readonly describedBy = input<string>();
  readonly newTabLabel = input<string>();
}
