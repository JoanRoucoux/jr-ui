import { Component, ElementRef, ViewEncapsulation, booleanAttribute, computed, inject, input } from '@angular/core';

import { JrExternalIcon } from '@joanroucoux/jr-ui/external-icon';

export type JrButtonVariant = 'solid' | 'glass' | 'glass-dark';

@Component({
  selector: 'a[jr-button], button[jr-button]',
  imports: [JrExternalIcon],
  template: `
    <ng-content />
    @if (external()) {
      <jr-external-icon [newTabLabel]="newTabLabel()" />
    }
  `,
  styleUrl: './button.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'classes()',
    '[attr.target]': 'opensNewTab() ? "_blank" : null',
    '[attr.rel]': 'opensNewTab() ? "noopener" : null',
  },
})
export class JrButton {
  readonly variant = input<JrButtonVariant>('solid');
  readonly external = input(false, { transform: booleanAttribute });
  readonly newTabLabel = input<string>();

  private readonly isAnchor = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === 'A';

  protected readonly opensNewTab = computed(() => this.external() && this.isAnchor);

  protected readonly classes = computed(() => {
    const variant = this.variant();
    const glass = variant === 'glass' ? ' jr-glass' : variant === 'glass-dark' ? ' jr-glass-dark' : '';
    return `jr-button jr-button--${variant}${glass}`;
  });
}
