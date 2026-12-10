import { Component, ViewEncapsulation, input, numberAttribute } from '@angular/core';

import { JrFluidText } from '@joanroucoux/jr-ui/fluid';

export type JrSectionHeadLevel = 2 | 3 | 4 | 5 | 6;

@Component({
  selector: 'div[jr-section-head]',
  imports: [JrFluidText],
  template: `
    @switch (level()) {
      @case (3) {
        <h3 jr-fluid-text [index]="index()">{{ title() }}</h3>
      }
      @case (4) {
        <h4 jr-fluid-text [index]="index()">{{ title() }}</h4>
      }
      @case (5) {
        <h5 jr-fluid-text [index]="index()">{{ title() }}</h5>
      }
      @case (6) {
        <h6 jr-fluid-text [index]="index()">{{ title() }}</h6>
      }
      @default {
        <h2 jr-fluid-text [index]="index()">{{ title() }}</h2>
      }
    }
    <p class="jr-section-head__lede">{{ lede() }}</p>
  `,
  styleUrl: './section-head.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-section-head', '[attr.title]': 'null' },
})
export class JrSectionHead {
  readonly title = input.required<string>();
  readonly lede = input.required<string>();
  readonly index = input.required<number, number | string>({ transform: numberAttribute });
  readonly level = input<JrSectionHeadLevel, JrSectionHeadLevel | `${JrSectionHeadLevel}`>(2, {
    transform: (value) => numberAttribute(value, 2) as JrSectionHeadLevel,
  });
}
