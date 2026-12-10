import { Component, ViewEncapsulation, booleanAttribute, computed, inject, input } from '@angular/core';

import { JR_NAVIGATE, jrNavigateOnClick } from '@joanroucoux/jr-ui/navigate';

export type JrNavPillLink = {
  label: string;
  href: string;
};

@Component({
  selector: 'nav[jr-nav-pill]',
  template: `
    @for (link of links(); track link.href + link.label) {
      <a class="jr-nav-pill__link" [href]="link.href" (click)="navigate($event)">{{ link.label }}</a>
    }
    <ng-content />
  `,
  styleUrl: './nav-pill.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()', '[attr.aria-label]': 'label()' },
})
export class JrNavPill {
  private readonly navigateHandler = inject(JR_NAVIGATE, { optional: true });

  protected navigate(event: MouseEvent): void {
    jrNavigateOnClick(event, this.navigateHandler);
  }

  readonly label = input.required<string>();
  readonly links = input.required<JrNavPillLink[]>();
  readonly fixed = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => (this.fixed() ? 'jr-nav-pill jr-nav-pill--fixed' : 'jr-nav-pill'));
}
