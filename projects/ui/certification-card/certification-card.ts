import { Component, ViewEncapsulation, computed, input, numberAttribute } from '@angular/core';

import { JrExternalIcon } from '@joanroucoux/jr-ui/external-icon';
import { JrGlassCard } from '@joanroucoux/jr-ui/glass-card';

export type JrCertificationCardLevel = 2 | 3 | 4 | 5 | 6;

export type JrCertificationVerify = {
  label: string;
  href: string;
};

@Component({
  selector: 'jr-certification-card',
  imports: [JrExternalIcon, JrGlassCard],
  template: `
    <article class="jr-certification-card" jr-glass-card padding="compact">
      <p class="jr-certification-card__issuer">{{ issuer() }}</p>
      @switch (level()) {
        @case (2) {
          <h2 class="jr-certification-card__title" [id]="titleId()">{{ title() }}</h2>
        }
        @case (4) {
          <h4 class="jr-certification-card__title" [id]="titleId()">{{ title() }}</h4>
        }
        @case (5) {
          <h5 class="jr-certification-card__title" [id]="titleId()">{{ title() }}</h5>
        }
        @case (6) {
          <h6 class="jr-certification-card__title" [id]="titleId()">{{ title() }}</h6>
        }
        @default {
          <h3 class="jr-certification-card__title" [id]="titleId()">{{ title() }}</h3>
        }
      }
      <p class="jr-certification-card__footer">
        <span class="jr-certification-card__date">{{ date() }}</span>
        @if (verify(); as link) {
          <a
            class="jr-certification-card__verify"
            rel="noopener"
            target="_blank"
            [attr.aria-describedby]="titleId()"
            [href]="link.href"
            >{{ link.label }}<jr-external-icon [newTabLabel]="newTabLabel()"
          /></a>
        }
      </p>
    </article>
  `,
  styleUrl: './certification-card.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"', '[attr.id]': 'null', '[attr.title]': 'null' },
})
export class JrCertificationCard {
  readonly id = input.required<string>();
  readonly issuer = input.required<string>();
  readonly title = input.required<string>();
  readonly date = input.required<string>();
  readonly verify = input<JrCertificationVerify>();
  readonly newTabLabel = input<string>();
  readonly level = input<JrCertificationCardLevel, JrCertificationCardLevel | `${JrCertificationCardLevel}`>(3, {
    transform: (value) => numberAttribute(value, 3) as JrCertificationCardLevel,
  });

  protected readonly titleId = computed(() => `certification-title-${this.id()}`);
}
