import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-title',
  templateUrl: './page-title.component.html',
  styleUrl: './page-title.component.css',
})
export class PageTitleComponent {
  readonly heading = input.required<string>();
  readonly badge = input('');
  readonly intro = input('');
}
