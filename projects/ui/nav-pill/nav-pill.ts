import { Component, ViewEncapsulation, computed, input } from '@angular/core';

export type JrNavPillLink = {
  label: string;
  href: string;
};

@Component({
  selector: 'nav[jr-nav-pill]',
  template: `
    @for (link of links(); track link.href + link.label) {
      <a class="jr-nav-pill__link" [href]="link.href">{{ link.label }}</a>
    }
    <ng-content />
  `,
  styleUrl: './nav-pill.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()', '[attr.aria-label]': 'label()' },
})
export class JrNavPill {
  readonly label = input.required<string>();
  readonly links = input.required<JrNavPillLink[]>();
  readonly fixed = input(false);

  protected readonly classes = computed(() => (this.fixed() ? 'jr-nav-pill jr-nav-pill--fixed' : 'jr-nav-pill'));
}
