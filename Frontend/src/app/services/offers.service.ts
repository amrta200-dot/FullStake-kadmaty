import { Injectable, computed, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Offer } from '../models/market.models';
import { newId } from '../shared/utils';
import { MockDbService } from './mock/mock-db.service';

/** Offers sent by providers. BACKEND TODO: load and save through ApiService. */
@Injectable({ providedIn: 'root' })
export class OffersService {
  private readonly db = inject(MockDbService);
  readonly offers = computed(() => this.db.data().offers);

  forProject(projectId: string): Offer[] {
    return this.offers().filter((o) => o.project === projectId);
  }

  byProvider(providerId: string): Offer[] {
    return this.offers().filter((o) => o.provider === providerId);
  }

  /** Offers received on any project owned by this customer. */
  receivedBy(customerId: string): Offer[] {
    const ids = this.db.data().projects.filter((p) => p.owner === customerId).map((p) => p.id);
    return this.offers().filter((o) => ids.includes(o.project));
  }

  submit(offer: Omit<Offer, 'id'>): Observable<void> {
    this.db.update((m) => ({ offers: [{ ...offer, id: newId() }, ...m.offers] }));
    return of(undefined);
  }

  remove(id: string): Observable<void> {
    this.db.update((m) => ({ offers: m.offers.filter((o) => o.id !== id) }));
    return of(undefined);
  }
}
