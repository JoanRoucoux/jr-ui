import { Component, ViewEncapsulation, input, numberAttribute } from '@angular/core';

import { JrSectionHead, type JrSectionHeadLevel } from '@joanroucoux/jr-ui/section-head';

@Component({
  selector: 'section[jr-section]',
  imports: [JrSectionHead],
  template: `
    <div jr-section-head [index]="index()" [lede]="lede()" [level]="level()" [title]="title()"></div>
    <ng-content />
  `,
  styleUrl: './section.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-section', '[attr.title]': 'null' },
})
export class JrSection {
  readonly title = input.required<string>();
  readonly lede = input.required<string>();
  readonly index = input.required<number, number | string>({ transform: numberAttribute });
  readonly level = input<JrSectionHeadLevel, JrSectionHeadLevel | `${JrSectionHeadLevel}`>(2, {
    transform: (value) => numberAttribute(value, 2) as JrSectionHeadLevel,
  });
}
