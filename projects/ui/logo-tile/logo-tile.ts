import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'div[jr-logo-tile]',
  template: `
    @if (src()) {
      <img class="jr-logo-tile__image" height="62" loading="lazy" width="62" [alt]="alt() || ''" [src]="src()" />
    } @else {
      <ng-content />
    }
  `,
  styleUrl: './logo-tile.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'jr-logo-tile',
    '[attr.role]': 'role()',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.aria-hidden]': 'ariaHidden()',
    '[style.background]': 'background()',
  },
})
export class JrLogoTile {
  readonly src = input<string>();
  readonly alt = input<string>();
  readonly label = input<string>();
  readonly background = input<string>();

  protected readonly role = computed(() => (!this.src() && this.label() ? 'img' : null));
  protected readonly ariaLabel = computed(() => (!this.src() && this.label() ? this.label() : null));
  protected readonly ariaHidden = computed(() => (!this.src() && !this.label() ? 'true' : null));
}
