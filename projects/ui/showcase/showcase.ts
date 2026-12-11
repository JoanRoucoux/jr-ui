import {
  Component,
  ElementRef,
  ViewEncapsulation,
  computed,
  input,
  linkedSignal,
  numberAttribute,
  viewChildren,
} from '@angular/core';

import { JrGlassCard } from '@joanroucoux/jr-ui/glass-card';
import { JrLinkRow, type JrLinkRowItem } from '@joanroucoux/jr-ui/link-row';
import { JrTechList, type JrTechListItem } from '@joanroucoux/jr-ui/tech-list';

export type JrShowcaseLevel = 2 | 3 | 4 | 5 | 6;

export type JrShowcaseImage = {
  src: string;
  alt: string;
  srcset?: string;
  sizes?: string;
  width?: number;
  height?: number;
};

export type JrShowcaseScreen = {
  id: string;
  label: string;
  desktop: JrShowcaseImage;
  mobile: JrShowcaseImage;
};

@Component({
  selector: 'jr-showcase',
  imports: [JrGlassCard, JrLinkRow, JrTechList],
  template: `
    <article class="jr-showcase" jr-glass-card padding="none" radius="l">
      <div class="jr-showcase__head">
        <div class="jr-showcase__intro">
          @switch (level()) {
            @case (2) {
              <h2 class="jr-showcase__title">
                <img alt="" class="jr-showcase__mark" height="32" width="32" [src]="mark()" />{{ title() }}
              </h2>
            }
            @case (4) {
              <h4 class="jr-showcase__title">
                <img alt="" class="jr-showcase__mark" height="32" width="32" [src]="mark()" />{{ title() }}
              </h4>
            }
            @case (5) {
              <h5 class="jr-showcase__title">
                <img alt="" class="jr-showcase__mark" height="32" width="32" [src]="mark()" />{{ title() }}
              </h5>
            }
            @case (6) {
              <h6 class="jr-showcase__title">
                <img alt="" class="jr-showcase__mark" height="32" width="32" [src]="mark()" />{{ title() }}
              </h6>
            }
            @default {
              <h3 class="jr-showcase__title">
                <img alt="" class="jr-showcase__mark" height="32" width="32" [src]="mark()" />{{ title() }}
              </h3>
            }
          }
          <p class="jr-showcase__description">{{ description() }}</p>
        </div>
        <div class="jr-showcase__aside">
          <div class="jr-showcase__techs">
            <ul jr-tech-list size="sm" [items]="techs()"></ul>
          </div>
          <p jr-link-row [links]="links()" [newTabLabel]="newTabLabel()"></p>
        </div>
      </div>
      <div class="jr-showcase__screens">
        <div class="jr-showcase__tabs" role="tablist" [attr.aria-label]="screensLabel()">
          @for (item of screens(); track item.id) {
            <button
              #tab
              class="jr-showcase__tab"
              role="tab"
              type="button"
              [attr.aria-controls]="panelId()"
              [attr.aria-selected]="item.id === activeId() ? 'true' : 'false'"
              [id]="id() + '-tab-' + item.id"
              [tabindex]="item.id === activeId() ? 0 : -1"
              (click)="current.set(item.id)"
              (keydown)="onTabKeydown($event)"
            >
              {{ item.label }}
            </button>
          }
        </div>
        @if (screen(); as active) {
          <div
            class="jr-showcase__panel"
            role="tabpanel"
            tabindex="0"
            [attr.aria-labelledby]="id() + '-tab-' + active.id"
            [id]="panelId()"
          >
            <div class="jr-showcase__browser">
              <div aria-hidden="true" class="jr-showcase__bar">
                <i class="jr-showcase__dot"></i>
                <i class="jr-showcase__dot"></i>
                <i class="jr-showcase__dot"></i>
                <span class="jr-showcase__url">{{ url() }}</span>
              </div>
              <img
                class="jr-showcase__shot"
                decoding="async"
                loading="lazy"
                [alt]="active.desktop.alt"
                [attr.height]="active.desktop.height ?? 900"
                [attr.sizes]="active.desktop.sizes ?? null"
                [attr.srcset]="active.desktop.srcset ?? null"
                [attr.width]="active.desktop.width ?? 1440"
                [src]="active.desktop.src"
              />
            </div>
            <div class="jr-showcase__phone">
              <img
                class="jr-showcase__shot"
                decoding="async"
                loading="lazy"
                [alt]="active.mobile.alt"
                [attr.height]="active.mobile.height ?? 844"
                [attr.sizes]="active.mobile.sizes ?? null"
                [attr.srcset]="active.mobile.srcset ?? null"
                [attr.width]="active.mobile.width ?? 390"
                [src]="active.mobile.src"
              />
            </div>
          </div>
        }
      </div>
    </article>
  `,
  styleUrl: './showcase.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"', '[attr.id]': 'null', '[attr.title]': 'null' },
})
export class JrShowcase {
  readonly id = input.required<string>();
  readonly title = input.required<string>();
  readonly mark = input.required<string>();
  readonly description = input.required<string>();
  readonly techs = input.required<JrTechListItem[]>();
  readonly links = input.required<JrLinkRowItem[]>();
  readonly newTabLabel = input<string>();
  readonly screensLabel = input.required<string>();
  readonly url = input.required<string>();
  readonly screens = input.required<JrShowcaseScreen[]>();
  readonly defaultScreen = input<string>();
  readonly level = input<JrShowcaseLevel, JrShowcaseLevel | `${JrShowcaseLevel}`>(3, {
    transform: (value) => numberAttribute(value, 3) as JrShowcaseLevel,
  });

  protected readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');
  protected readonly panelId = computed(() => `${this.id()}-panel`);
  protected readonly current = linkedSignal({
    source: computed(() => this.defaultScreen() || this.screens()[0]?.id || ''),
    computation: (initial) => initial,
  });
  protected readonly index = computed(() =>
    Math.max(
      0,
      this.screens().findIndex((s) => s.id === this.current()),
    ),
  );
  protected readonly screen = computed(() => this.screens()[this.index()]);
  protected readonly activeId = computed(() => this.screen()?.id);

  protected onTabKeydown(event: KeyboardEvent): void {
    const screens = this.screens();
    const index = this.index();
    const last = screens.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    this.current.set(screens[target]!.id);
    this.tabs()[target]!.nativeElement.focus();
  }
}
