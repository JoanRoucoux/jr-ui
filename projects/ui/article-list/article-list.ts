import { NgTemplateOutlet } from '@angular/common';
import { Component, ViewEncapsulation, input, numberAttribute } from '@angular/core';

import { JrGlassCard } from '@joanroucoux/jr-ui/glass-card';
import { JrTechList, type JrTechListItem } from '@joanroucoux/jr-ui/tech-list';
import { JrTextLink } from '@joanroucoux/jr-ui/text-link';

export type JrArticleListLevel = 2 | 3 | 4 | 5 | 6;

export type JrArticleListItem = {
  id: string;
  date: string;
  title: string;
  href: string;
  techs: JrTechListItem[];
};

@Component({
  selector: 'jr-article-list',
  imports: [JrGlassCard, JrTechList, JrTextLink, NgTemplateOutlet],
  template: `
    <div class="jr-article-list" jr-glass-card padding="rows">
      <ul class="jr-article-list__list">
        @for (item of items(); track item.id) {
          <li class="jr-article-list__item">
            <span class="jr-article-list__date">{{ item.date }}</span>
            <div>
              @switch (level()) {
                @case (2) {
                  <h2 class="jr-article-list__title" [id]="'article-title-' + item.id">
                    <ng-container *ngTemplateOutlet="link; context: { $implicit: item }" />
                  </h2>
                }
                @case (4) {
                  <h4 class="jr-article-list__title" [id]="'article-title-' + item.id">
                    <ng-container *ngTemplateOutlet="link; context: { $implicit: item }" />
                  </h4>
                }
                @case (5) {
                  <h5 class="jr-article-list__title" [id]="'article-title-' + item.id">
                    <ng-container *ngTemplateOutlet="link; context: { $implicit: item }" />
                  </h5>
                }
                @case (6) {
                  <h6 class="jr-article-list__title" [id]="'article-title-' + item.id">
                    <ng-container *ngTemplateOutlet="link; context: { $implicit: item }" />
                  </h6>
                }
                @default {
                  <h3 class="jr-article-list__title" [id]="'article-title-' + item.id">
                    <ng-container *ngTemplateOutlet="link; context: { $implicit: item }" />
                  </h3>
                }
              }
              <div class="jr-article-list__techs">
                <ul jr-tech-list size="sm" [items]="item.techs"></ul>
              </div>
            </div>
            <a
              jr-text-link
              [describedBy]="'article-title-' + item.id"
              [external]="true"
              [href]="item.href"
              [newTabLabel]="newTabLabel()"
              >{{ readLabel() }}</a
            >
          </li>
        }
      </ul>
    </div>
    <ng-template #link let-item>
      <a class="jr-article-list__link" rel="noopener" target="_blank" [href]="item.href"
        >{{ item.title }} <span class="jr-article-list__sr">{{ newTabLabel() }}</span></a
      >
    </ng-template>
  `,
  styleUrl: './article-list.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"' },
})
export class JrArticleList {
  readonly items = input.required<JrArticleListItem[]>();
  readonly readLabel = input.required<string>();
  readonly newTabLabel = input<string>();
  readonly level = input<JrArticleListLevel, JrArticleListLevel | `${JrArticleListLevel}`>(3, {
    transform: (value) => numberAttribute(value, 3) as JrArticleListLevel,
  });
}
