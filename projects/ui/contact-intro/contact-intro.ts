import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'div[jr-contact-intro]',
  template: `
    <h2 class="jr-contact-intro__title">{{ title() }}</h2>
    <p class="jr-contact-intro__text">{{ text() }}</p>
    <p class="jr-contact-intro__actions"><ng-content select="[data-slot=actions]" /></p>
  `,
  styleUrl: './contact-intro.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-contact-intro', '[attr.title]': 'null' },
})
export class JrContactIntro {
  readonly title = input.required<string>();
  readonly text = input.required<string>();
}
