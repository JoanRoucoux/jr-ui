import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'jr-external-icon',
  template: `
    <svg aria-hidden="true" class="jr-external-icon" viewBox="0 0 24 24">
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
    @if (newTabLabel()) {
      <span class="jr-external-icon__label">{{ newTabLabel() }}</span>
    }
  `,
  styleUrl: './external-icon.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"' },
})
export class JrExternalIcon {
  readonly newTabLabel = input<string>();
}
