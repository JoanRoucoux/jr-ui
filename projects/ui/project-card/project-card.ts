import { Component, ViewEncapsulation, computed, input } from '@angular/core';

import { JrGlassCard } from '@joanroucoux/jr-ui/glass-card';
import { type JrLink, JrLinkRow } from '@joanroucoux/jr-ui/link-row';
import { JrTechList, type JrTechListItem } from '@joanroucoux/jr-ui/tech-list';

export type JrProjectCardLevel = 2 | 3 | 4 | 5 | 6;

@Component({
  selector: 'jr-project-card',
  imports: [JrGlassCard, JrLinkRow, JrTechList],
  template: `
    <article class="jr-project-card" jr-glass-card>
      @switch (level()) {
        @case (2) {
          <h2 class="jr-project-card__title" [id]="titleId()">{{ title() }}</h2>
        }
        @case (4) {
          <h4 class="jr-project-card__title" [id]="titleId()">{{ title() }}</h4>
        }
        @case (5) {
          <h5 class="jr-project-card__title" [id]="titleId()">{{ title() }}</h5>
        }
        @case (6) {
          <h6 class="jr-project-card__title" [id]="titleId()">{{ title() }}</h6>
        }
        @default {
          <h3 class="jr-project-card__title" [id]="titleId()">{{ title() }}</h3>
        }
      }
      <p class="jr-project-card__description">{{ description() }}</p>
      <div class="jr-project-card__techs">
        <ul jr-tech-list size="sm" [items]="techs()"></ul>
      </div>
      <p jr-link-row [links]="describedLinks()" [newTabLabel]="newTabLabel()"></p>
    </article>
  `,
  styleUrl: './project-card.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"', '[attr.id]': 'null', '[attr.title]': 'null' },
})
export class JrProjectCard {
  readonly id = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly techs = input.required<JrTechListItem[]>();
  readonly links = input.required<JrLink[]>();
  readonly newTabLabel = input<string>();
  readonly level = input<JrProjectCardLevel>(3);

  protected readonly titleId = computed(() => `project-title-${this.id()}`);
  protected readonly describedLinks = computed(() =>
    this.links().map((link) => ({ ...link, describedBy: link.describedBy || this.titleId() })),
  );
}
