import { Injectable, computed, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { PlatformSettings } from '../models/market.models';
import { MockDbService } from './mock/mock-db.service';

/** Platform settings. BACKEND TODO: use ApiService. */
@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly db = inject(MockDbService);
  readonly settings = computed(() => this.db.data().settings);

  save(settings: PlatformSettings): Observable<void> {
    this.db.update(() => ({ settings }));
    return of(undefined);
  }
}
