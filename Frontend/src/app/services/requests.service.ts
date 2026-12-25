import { Injectable, computed, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { RequestState } from '../models/market.models';
import { newId } from '../shared/utils';
import { MockDbService } from './mock/mock-db.service';

/** Direct service requests. BACKEND TODO: use ApiService. */
@Injectable({ providedIn: 'root' })
export class RequestsService {
  private readonly db = inject(MockDbService);
  readonly requests = computed(() => this.db.data().requests);

  sentBy(userId: string) {
    return this.requests().filter((r) => r.from === userId);
  }

  receivedBy(userId: string) {
    return this.requests().filter((r) => r.to === userId);
  }

  create(from: string, to: string, text: string): Observable<void> {
    this.db.update((m) => ({ requests: [{ id: newId(), from, to, text, state: 'pending' }, ...m.requests] }));
    return of(undefined);
  }

  respond(id: string, state: RequestState): Observable<void> {
    this.db.update((m) => ({ requests: m.requests.map((r) => (r.id === id ? { ...r, state } : r)) }));
    return of(undefined);
  }
}
