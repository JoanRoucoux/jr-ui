import { Component, ViewEncapsulation, booleanAttribute, computed, input } from '@angular/core';

import { JrTechBadge, type JrTechBadgeSize, type JrTechIcon } from '@joanroucoux/jr-ui/tech-badge';

export type JrTechListItem = {
  id: string;
  label: string;
  icon?: JrTechIcon;
  core?: boolean;
};

@Component({
  selector: 'ul[jr-tech-list]',
  imports: [JrTechBadge],
  template: `
    @for (item of items(); track item.id) {
      <li class="jr-tech-list__item">
        <span jr-tech-badge [core]="markCore() && !!item.core" [icon]="item.icon" [size]="size()">{{
          item.label
        }}</span>
      </li>
    }
  `,
  styleUrl: './tech-list.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()' },
})
export class JrTechList {
  readonly items = input.required<JrTechListItem[]>();
  readonly size = input<JrTechBadgeSize>('md');
  readonly markCore = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() =>
    this.size() === 'sm' ? 'jr-tech-list jr-tech-list--sm' : 'jr-tech-list',
  );
}
