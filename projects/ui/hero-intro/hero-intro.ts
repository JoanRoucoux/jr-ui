import { Component, ViewEncapsulation, input } from '@angular/core';

import { JrBadge, type JrBadgeStatus } from '@joanroucoux/jr-ui/badge';

export type JrHeroIntroBadge = {
  status: JrBadgeStatus;
  label: string;
};

@Component({
  selector: 'div[jr-hero-intro]',
  imports: [JrBadge],
  template: `
    @if (badge(); as availability) {
      <p jr-badge [status]="availability.status">{{ availability.label }}</p>
    }
    <h1 class="jr-hero-intro__name">{{ name() }}</h1>
    <p class="jr-hero-intro__role">{{ role() }}</p>
    <p class="jr-hero-intro__pitch">{{ pitch() }}</p>
    <p class="jr-hero-intro__actions"><ng-content select="[data-slot=actions]" /></p>
  `,
  styleUrl: './hero-intro.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-hero-intro', '[attr.role]': 'null' },
})
export class JrHeroIntro {
  readonly badge = input<JrHeroIntroBadge>();
  readonly name = input.required<string>();
  readonly role = input.required<string>();
  readonly pitch = input.required<string>();
}
