import { Component, model } from '@angular/core';

/** Search box above the admin tables. Use with [(value)]. */
@Component({
  selector: 'app-list-search',
  templateUrl: './list-search.component.html',
  styleUrl: './list-search.component.css',
})
export class ListSearchComponent {
  readonly value = model('');

  protected update(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
