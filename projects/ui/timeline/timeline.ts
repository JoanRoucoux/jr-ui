import { NgTemplateOutlet } from '@angular/common';
import { Component, ViewEncapsulation, computed, input, numberAttribute } from '@angular/core';

import { JrFigureTile } from '@joanroucoux/jr-ui/figure-tile';
import { JrGlassCard } from '@joanroucoux/jr-ui/glass-card';
import { JrTechList, type JrTechListItem } from '@joanroucoux/jr-ui/tech-list';

export type JrTimelineItemLevel = 2 | 3 | 4 | 5 | 6;

export type JrTimelineItemDetails = {
  label: string;
  points: string[];
};

export type JrTimelineItemFigure = {
  value: string;
  label: string;
};

@Component({
  selector: 'ol[jr-timeline]',
  template: '<ng-content />',
  styleUrl: './timeline.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-timeline' },
})
export class JrTimeline {}

@Component({
  selector: 'div[jr-timeline-item-main]',
  imports: [JrTechList, NgTemplateOutlet],
  template: `
    @switch (level()) {
      @case (2) {
        <h2 class="jr-timeline-item__role" [id]="titleId()">{{ role() }}</h2>
      }
      @case (4) {
        <h4 class="jr-timeline-item__role" [id]="titleId()">{{ role() }}</h4>
      }
      @case (5) {
        <h5 class="jr-timeline-item__role" [id]="titleId()">{{ role() }}</h5>
      }
      @case (6) {
        <h6 class="jr-timeline-item__role" [id]="titleId()">{{ role() }}</h6>
      }
      @default {
        <h3 class="jr-timeline-item__role" [id]="titleId()">{{ role() }}</h3>
      }
    }
    <p class="jr-timeline-item__issuer">{{ issuer() }}</p>
    <p class="jr-timeline-item__date">{{ date() }}</p>
    @if (points().length > 0) {
      <ng-container *ngTemplateOutlet="list; context: { $implicit: points() }" />
    }
    @if (details(); as extra) {
      <details class="jr-timeline-item__details">
        <summary class="jr-timeline-item__summary" [attr.aria-describedby]="titleId()">{{ extra.label }}</summary>
        <ng-container *ngTemplateOutlet="list; context: { $implicit: extra.points }" />
      </details>
    }
    @if (techs().length > 0) {
      <div class="jr-timeline-item__techs">
        <ul jr-tech-list size="sm" [items]="techs()"></ul>
      </div>
    }
    <ng-template #list let-points>
      <ul class="jr-timeline-item__points">
        @for (point of points; track $index) {
          <li class="jr-timeline-item__point">{{ point }}</li>
        }
      </ul>
    </ng-template>
  `,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-timeline-item__main', '[attr.role]': 'null' },
})
export class JrTimelineItemMain {
  readonly titleId = input.required<string>();
  readonly level = input.required<JrTimelineItemLevel, JrTimelineItemLevel | `${JrTimelineItemLevel}`>({
    transform: (value) => numberAttribute(value) as JrTimelineItemLevel,
  });
  readonly role = input.required<string>();
  readonly issuer = input.required<string>();
  readonly date = input.required<string>();
  readonly points = input.required<string[]>();
  readonly details = input<JrTimelineItemDetails>();
  readonly techs = input.required<JrTechListItem[]>();
}

@Component({
  selector: 'li[jr-timeline-item]',
  imports: [JrFigureTile, JrGlassCard, JrTimelineItemMain],
  template: `
    <ng-content select="[data-slot=logo]" />
    <article class="jr-timeline-item__card" jr-glass-card>
      <div
        jr-timeline-item-main
        [date]="date()"
        [details]="details()"
        [issuer]="issuer()"
        [level]="level()"
        [points]="points()"
        [role]="role()"
        [techs]="techs()"
        [titleId]="titleId()"
      ></div>
      @if (!solo()) {
        <ul class="jr-timeline-item__figures">
          @for (figure of figures(); track $index) {
            <li jr-figure-tile [label]="figure.label" [value]="figure.value"></li>
          }
        </ul>
      }
    </article>
  `,
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()', '[attr.id]': 'null', '[attr.role]': 'null' },
})
export class JrTimelineItem {
  readonly id = input.required<string>();
  readonly role = input.required<string>();
  readonly issuer = input.required<string>();
  readonly date = input.required<string>();
  readonly points = input<string[]>([]);
  readonly details = input<JrTimelineItemDetails>();
  readonly techs = input<JrTechListItem[]>([]);
  readonly figures = input<JrTimelineItemFigure[]>([]);
  readonly level = input<JrTimelineItemLevel, JrTimelineItemLevel | `${JrTimelineItemLevel}`>(3, {
    transform: (value) => numberAttribute(value, 3) as JrTimelineItemLevel,
  });

  protected readonly titleId = computed(() => `timeline-item-title-${this.id()}`);
  protected readonly solo = computed(() => this.figures().length === 0);
  protected readonly classes = computed(() =>
    this.solo() ? 'jr-timeline-item jr-timeline-item--solo' : 'jr-timeline-item',
  );
}
