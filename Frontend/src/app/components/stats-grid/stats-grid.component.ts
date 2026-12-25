import { Component, input } from '@angular/core';

import { ArNumberPipe } from '../../pipes/ar-number.pipe';

export interface Stat {
  label: string;
  value: number | string;
}

@Component({
  selector: 'app-stats-grid',
  imports: [ArNumberPipe],
  templateUrl: './stats-grid.component.html',
  styleUrl: './stats-grid.component.css',
})
export class StatsGridComponent {
  readonly items = input.required<Stat[]>();

  protected isNumber(value: number | string): value is number {
    return typeof value === 'number';
  }
}
