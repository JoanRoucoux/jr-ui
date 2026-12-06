import { Component, ViewEncapsulation, computed, input } from '@angular/core';

import { JR_TECH_ICONS, type JrTechIcon } from './tech-icons';

export type JrTechBadgeSize = 'md' | 'sm';

@Component({
  selector: 'span[jr-tech-badge]',
  template: `
    @if (src(); as src) {
      <img alt="" class="jr-tech-badge__icon" height="17" width="17" [src]="src" />
    }
    <ng-content />
  `,
  styleUrl: './tech-badge.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()' },
})
export class JrTechBadge {
  readonly icon = input<JrTechIcon>();
  readonly core = input(false);
  readonly size = input<JrTechBadgeSize>('md');

  protected readonly src = computed(() => {
    const icon = this.icon();
    return icon ? JR_TECH_ICONS[icon] : null;
  });

  protected readonly classes = computed(() =>
    [
      'jr-tech-badge',
      this.size() === 'sm' && 'jr-tech-badge--sm',
      this.core() && 'jr-tech-badge--core',
      !this.icon() && 'jr-tech-badge--plain',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
