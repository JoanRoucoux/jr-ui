import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: '[jr-container]',
  template: '<ng-content />',
  styleUrl: './container.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'jr-container' },
})
export class JrContainer {}
