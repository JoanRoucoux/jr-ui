import { Component, ViewEncapsulation, booleanAttribute, computed, inject, input } from '@angular/core';

import { JR_TECH_ICON_BASE } from './tech-icon-base';
import type { JrTechIcon } from './tech-icons';

export type JrTechBadgeSize = 'md' | 'sm';

@Component({
  selector: 'span[jr-tech-badge]',
  template: `
    @if (src(); as url) {
      <img alt="" class="jr-tech-badge__icon" decoding="async" height="17" loading="lazy" width="17" [src]="url" />
    }
    <ng-content />
  `,
  styleUrl: './tech-badge.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()' },
})
export class JrTechBadge {
  readonly icon = input<JrTechIcon>();
  readonly core = input(false, { transform: booleanAttribute });
  readonly size = input<JrTechBadgeSize>('md');

  readonly #base = inject(JR_TECH_ICON_BASE);

  protected readonly src = computed(() => {
    const icon = this.icon();
    if (!icon) {
      return null;
    }
    return `${this.#base.endsWith('/') ? this.#base : this.#base + '/'}${icon}.svg`;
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
