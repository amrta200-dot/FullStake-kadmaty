import { Injectable, computed, inject } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

import { Permission, Person } from '../models/market.models';
import { MockDbService } from './mock/mock-db.service';

/** People and accounts. BACKEND TODO: load and save through ApiService. */
@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly db = inject(MockDbService);
  readonly people = computed(() => this.db.data().people);

  byId(id: string | undefined): Person | undefined {
    return this.people().find((p) => p.id === id);
  }

  nameOf(id: string | undefined): string {
    return this.byId(id)?.name ?? '';
  }

  update(id: string, changes: Partial<Person>): Observable<void> {
    this.db.update((m) => ({ people: m.people.map((p) => (p.id === id ? { ...p, ...changes } : p)) }));
    return of(undefined);
  }

  addAdmin(name: string, email: string, permissions: Permission[]): Observable<void> {
    const id = email.trim().toLowerCase();
    if (!name.trim() || this.byId(id)) {
      return throwError(() => new Error('أدخل اسمًا وبريدًا غير مستخدم في هذه المعاينة.'));
    }
    this.db.update((m) => ({ people: [...m.people, { id, name: name.trim(), role: 'admin', permissions }] }));
    return of(undefined);
  }
}
