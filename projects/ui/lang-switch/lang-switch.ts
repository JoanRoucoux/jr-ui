import { Component, ViewEncapsulation, inject, input } from '@angular/core';

import { JR_NAVIGATE, jrNavigateOnClick } from '@joanroucoux/jr-ui/navigate';

export type JrLangCode = 'fr' | 'en';

export type JrLangSwitchLink = {
  code: JrLangCode;
  href: string;
  name: string;
};

@Component({
  selector: 'div[jr-lang-switch]',
  template: `
    @for (link of links(); track link.code) {
      @if (link.code === current()) {
        <span aria-current="true" [attr.lang]="link.code">{{ link.code.toUpperCase() }}</span>
      } @else {
        <a
          class="jr-lang-switch__link"
          [attr.hreflang]="link.code"
          [attr.lang]="link.code"
          [href]="link.href"
          (click)="navigate($event)"
        >
          <span aria-hidden="true">{{ link.code.toUpperCase() }}</span>
          <span class="jr-lang-switch__sr">{{ link.name }}</span>
        </a>
      }
    }
  `,
  styleUrl: './lang-switch.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-lang-switch', role: 'group', '[attr.aria-label]': 'label()' },
})
export class JrLangSwitch {
  private readonly navigateHandler = inject(JR_NAVIGATE, { optional: true });

  protected navigate(event: MouseEvent): void {
    jrNavigateOnClick(event, this.navigateHandler);
  }

  readonly label = input.required<string>();
  readonly current = input.required<JrLangCode>();
  readonly links = input.required<JrLangSwitchLink[]>();
}
