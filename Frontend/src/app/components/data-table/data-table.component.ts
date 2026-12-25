import { Component, input } from '@angular/core';

import { EmptyStateComponent } from '../empty-state/empty-state.component';

/**
 * Admin table frame: headings, horizontal scroll and empty message.
 * Put the <tr> rows between the tags.
 */
@Component({
  selector: 'app-data-table',
  imports: [EmptyStateComponent],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css',
})
export class DataTableComponent {
  readonly caption = input.required<string>();
  readonly headers = input.required<string[]>();
  readonly rowCount = input.required<number>();
}
