import { Component, input } from '@angular/core';

/** "Nothing here" box. Put action buttons between the tags. */
@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.css',
})
export class EmptyStateComponent {
  readonly message = input.required<string>();
}
