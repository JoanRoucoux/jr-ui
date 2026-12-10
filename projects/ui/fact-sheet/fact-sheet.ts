import { Component, ViewEncapsulation, input } from '@angular/core';

export type JrFactSheetFact = {
  label: string;
  value: string;
};

@Component({
  selector: 'dl[jr-fact-sheet]',
  template: `
    @for (fact of facts(); track fact.label) {
      <div class="jr-fact-sheet__item">
        <dt class="jr-fact-sheet__term">{{ fact.label }}</dt>
        <dd class="jr-fact-sheet__value">{{ fact.value }}</dd>
      </div>
    }
  `,
  styleUrl: './fact-sheet.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-fact-sheet jr-glass' },
})
export class JrFactSheet {
  readonly facts = input.required<JrFactSheetFact[]>();
}
