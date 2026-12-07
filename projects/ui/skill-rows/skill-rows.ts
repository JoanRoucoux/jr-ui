import { Component, ViewEncapsulation, input, numberAttribute } from '@angular/core';

import { JrGlassCard } from '@joanroucoux/jr-ui/glass-card';
import { JrTechList, type JrTechListItem } from '@joanroucoux/jr-ui/tech-list';

export type JrSkillRowsLevel = 2 | 3 | 4 | 5 | 6;

export type JrSkillRow = {
  id: string;
  label: string;
  techs: JrTechListItem[];
};

@Component({
  selector: 'jr-skill-rows',
  imports: [JrGlassCard, JrTechList],
  template: `
    <div class="jr-skill-rows" jr-glass-card padding="rows">
      <ul class="jr-skill-rows__list">
        @for (row of rows(); track row.id) {
          <li class="jr-skill-rows__row">
            @switch (level()) {
              @case (2) {
                <h2 class="jr-skill-rows__label">{{ row.label }}</h2>
              }
              @case (4) {
                <h4 class="jr-skill-rows__label">{{ row.label }}</h4>
              }
              @case (5) {
                <h5 class="jr-skill-rows__label">{{ row.label }}</h5>
              }
              @case (6) {
                <h6 class="jr-skill-rows__label">{{ row.label }}</h6>
              }
              @default {
                <h3 class="jr-skill-rows__label">{{ row.label }}</h3>
              }
            }
            <ul jr-tech-list [items]="row.techs" [markCore]="true"></ul>
          </li>
        }
      </ul>
    </div>
  `,
  styleUrl: './skill-rows.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"' },
})
export class JrSkillRows {
  readonly rows = input.required<JrSkillRow[]>();
  readonly level = input<JrSkillRowsLevel, JrSkillRowsLevel | `${JrSkillRowsLevel}`>(3, {
    transform: (value) => numberAttribute(value, 3) as JrSkillRowsLevel,
  });
}
