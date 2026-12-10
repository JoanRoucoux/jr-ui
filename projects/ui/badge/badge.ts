import { Component, ViewEncapsulation, input } from '@angular/core';

export type JrBadgeStatus = 'available' | 'away';

@Component({
  selector: 'p[jr-badge]',
  template: `
    <i class="jr-badge__dot"></i>
    <span class="jr-badge__text"><ng-content /></span>
  `,
  styleUrl: './badge.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'jr-badge jr-glass-dark',
    '[attr.data-status]': 'status()',
  },
})
export class JrBadge {
  readonly status = input<JrBadgeStatus>('away');
}
