import { Component, ViewEncapsulation, input } from '@angular/core';

export type JrFooterBarLink = {
  label: string;
  href: string;
};

@Component({
  selector: 'footer[jr-footer-bar]',
  template: `
    <p class="jr-footer-bar__who">
      <b>{{ name() }}</b>
      <span>{{ role() }}</span>
    </p>
    <p class="jr-footer-bar__nav">
      @for (link of links(); track link.href + link.label) {
        <a class="jr-footer-bar__link" [href]="link.href">{{ link.label }}</a>
      }
    </p>
    <p class="jr-footer-bar__legal">
      <span>{{ owner() }}</span>
      <a class="jr-footer-bar__link jr-footer-bar__link--legal" [href]="legal().href">{{ legal().label }}</a>
    </p>
  `,
  styleUrl: './footer-bar.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-footer-bar jr-glass-dark', '[attr.role]': 'null' },
})
export class JrFooterBar {
  readonly name = input.required<string>();
  readonly role = input.required<string>();
  readonly links = input.required<JrFooterBarLink[]>();
  readonly owner = input.required<string>();
  readonly legal = input.required<JrFooterBarLink>();
}
