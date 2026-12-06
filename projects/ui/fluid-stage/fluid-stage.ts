import { Component, ViewEncapsulation, computed, input } from '@angular/core';

import { JrFluidBackdrop } from '@joanroucoux/jr-ui/fluid';

export type JrFluidStageVariant = 'hero' | 'contact';

@Component({
  selector: '[jr-fluid-stage]',
  imports: [JrFluidBackdrop],
  template: `
    <div jr-fluid-backdrop [edge]="resolvedEdge()"></div>
    <div class="jr-fluid-stage__scrim"></div>
    <div class="jr-fluid-stage__inner"><ng-content /></div>
  `,
  styleUrl: './fluid-stage.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': 'classes()' },
})
export class JrFluidStage {
  readonly variant = input<JrFluidStageVariant>('hero');
  readonly edge = input<1 | -1>();

  protected readonly resolvedEdge = computed(() => this.edge() ?? (this.variant() === 'contact' ? -1 : 1));
  protected readonly classes = computed(() => `jr-fluid-stage jr-fluid-stage--${this.variant()}`);
}
