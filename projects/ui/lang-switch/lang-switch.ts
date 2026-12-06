import { Component, ViewEncapsulation, input } from '@angular/core';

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
        <a class="jr-lang-switch__link" [attr.hreflang]="link.code" [attr.lang]="link.code" [href]="link.href">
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
  readonly label = input.required<string>();
  readonly current = input.required<JrLangCode>();
  readonly links = input.required<JrLangSwitchLink[]>();
}
