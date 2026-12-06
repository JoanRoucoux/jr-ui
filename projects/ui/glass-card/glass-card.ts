import { Component, ViewEncapsulation, computed, input } from '@angular/core';

export type JrGlassCardRadius = 'm' | 'l';
export type JrGlassCardPadding = 'default' | 'compact' | 'rows' | 'none';

@Component({
  selector: '[jr-glass-card]',
  template: '<ng-content />',
  styleUrl: './glass-card.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()' },
})
export class JrGlassCard {
  readonly radius = input<JrGlassCardRadius>('m');
  readonly padding = input<JrGlassCardPadding>('default');

  protected readonly classes = computed(() => {
    const classes = ['jr-glass-card', 'jr-glass'];
    if (this.radius() === 'l') classes.push('jr-glass-card--l');
    if (this.padding() !== 'default') classes.push(`jr-glass-card--${this.padding()}`);
    return classes.join(' ');
  });
}
