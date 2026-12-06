import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'li[jr-figure-tile]',
  template: `
    <b class="jr-figure-tile__value">{{ value() }}</b>
    <span class="jr-figure-tile__label">{{ label() }}</span>
  `,
  styleUrl: './figure-tile.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-figure-tile', '[attr.value]': 'null' },
})
export class JrFigureTile {
  readonly value = input.required<string>();
  readonly label = input.required<string>();
}
