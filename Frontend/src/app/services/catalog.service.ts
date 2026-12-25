import { Injectable, computed, inject } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

import { Category, Provider } from '../models/market.models';
import { DEFAULT_CATEGORY_ICON } from '../shared/constants';
import { newId } from '../shared/utils';
import { MockDbService } from './mock/mock-db.service';

/** Categories, provider profiles and favourites. BACKEND TODO: use ApiService. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly db = inject(MockDbService);

  readonly categories = computed(() => this.db.data().categories);
  readonly providers = computed(() => this.db.data().providers);
  /** Profiles visitors can see: published and not paused. */
  readonly publishedProviders = computed(() =>
    this.providers().filter((p) => p.active && this.db.data().people.some((u) => u.id === p.id && !u.paused)),
  );

  categoryName(id: string): string {
    return this.categories().find((c) => c.id === id)?.name ?? '';
  }

  providerById(id: string | undefined): Provider | undefined {
    return this.providers().find((p) => p.id === id);
  }

  updateProvider(id: string, changes: Partial<Provider>): Observable<void> {
    this.db.update((m) => ({ providers: m.providers.map((p) => (p.id === id ? { ...p, ...changes } : p)) }));
    return of(undefined);
  }

  saveCategory(id: string | null, name: string, jobs: string[]): Observable<void> {
    if (this.categories().some((c) => c.name === name && c.id !== id)) {
      return throwError(() => new Error('قسم بهذا الاسم موجود بالفعل.'));
    }
    const existing = this.categories().find((c) => c.id === id);
    const category: Category = {
      id: existing?.id ?? newId(),
      icon: existing?.icon ?? DEFAULT_CATEGORY_ICON,
      name,
      jobs: [...new Set(jobs)],
    };
    this.db.update((m) => ({
      categories: existing ? m.categories.map((c) => (c.id === category.id ? category : c)) : [...m.categories, category],
    }));
    return of(undefined);
  }

  isFavorite(userId: string | undefined, providerId: string): boolean {
    return !!userId && !!this.db.data().favorites[userId]?.includes(providerId);
  }

  favoritesOf(userId: string): Provider[] {
    return this.providers().filter((p) => p.active && this.isFavorite(userId, p.id));
  }

  /** Returns true when the provider is now a favourite. */
  toggleFavorite(userId: string, providerId: string): Observable<boolean> {
    const saved = this.db.data().favorites[userId] ?? [];
    const has = saved.includes(providerId);
    const next = has ? saved.filter((id) => id !== providerId) : [...saved, providerId];
    this.db.update((m) => ({ favorites: { ...m.favorites, [userId]: next } }));
    return of(!has);
  }
}
