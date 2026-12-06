import { Component, ViewEncapsulation, computed, input } from '@angular/core';

export type JrCardGridColumns = 2 | 4;

@Component({
  selector: 'div[jr-card-grid]',
  template: '<ng-content />',
  styleUrl: './card-grid.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()' },
})
export class JrCardGrid {
  readonly columns = input<JrCardGridColumns>(2);

  protected readonly classes = computed(() => `jr-card-grid jr-card-grid--${this.columns()}`);
}
