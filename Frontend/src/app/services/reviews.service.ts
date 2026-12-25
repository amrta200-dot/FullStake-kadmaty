import { Injectable, computed, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Review } from '../models/market.models';
import { average, newId } from '../shared/utils';
import { MockDbService } from './mock/mock-db.service';

/** Ratings and reports. BACKEND TODO: use ApiService. */
@Injectable({ providedIn: 'root' })
export class ReviewsService {
  private readonly db = inject(MockDbService);
  readonly reviews = computed(() => this.db.data().reviews);

  forProvider(providerId: string): Review[] {
    return this.reviews().filter((r) => r.to === providerId);
  }

  writtenBy(userId: string): Review[] {
    return this.reviews().filter((r) => r.from === userId);
  }

  ratingOf(providerId: string): number | null {
    return average(this.forProvider(providerId).map((r) => r.stars));
  }

  add(review: Omit<Review, 'id'>): Observable<void> {
    this.db.update((m) => ({ reviews: [{ ...review, id: newId() }, ...m.reviews] }));
    return of(undefined);
  }

  setReported(id: string, reported: boolean): Observable<void> {
    this.db.update((m) => ({ reviews: m.reviews.map((r) => (r.id === id ? { ...r, reported } : r)) }));
    return of(undefined);
  }

  remove(id: string): Observable<void> {
    this.db.update((m) => ({ reviews: m.reviews.filter((r) => r.id !== id) }));
    return of(undefined);
  }
}
