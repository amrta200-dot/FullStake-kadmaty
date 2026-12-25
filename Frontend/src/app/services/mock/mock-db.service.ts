import { Injectable, signal } from '@angular/core';

import { Market } from '../../models/market.models';
import { createDemoMarket } from './mock-data';

/**
 * In-memory stand-in for the database, so the app works before it is connected.
 * Data is lost on page reload, exactly like the original preview.
 */
@Injectable({ providedIn: 'root' })
export class MockDbService {
  private readonly state = signal<Market>(createDemoMarket());
  readonly data = this.state.asReadonly();

  update(change: (market: Market) => Partial<Market>): void {
    this.state.update((market) => ({ ...market, ...change(market) }));
  }
}
