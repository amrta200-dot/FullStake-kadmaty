import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

import { Permission, Person, Provider, Role } from '../models/market.models';
import { newId } from '../shared/utils';
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from './mock/mock-data';
import { MockDbService } from './mock/mock-db.service';
import { TokenStorageService } from './token-storage.service';

export interface NewAccount {
  email: string;
  password: string;
  name: string;
  role: 'customer' | 'provider';
  city: string;
  bio: string;
  provider?: Omit<Provider, 'id' | 'price' | 'active'>;
}

const REMEMBERED_EMAIL = 'khadamaty-email';

/**
 * Session and account logic.
 * BACKEND TODO: replace the demo bodies of login, register and resetPassword with
 * ApiService calls, then save the returned JWT with `tokens.save(token)`.
 * The interceptor attaches it to later requests.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly db = inject(MockDbService);
  private readonly tokens = inject(TokenStorageService);

  /** Demo passwords, kept in memory only. */
  private readonly passwords = new Map(DEMO_ACCOUNTS.map((a) => [a.id, DEMO_PASSWORD]));
  private readonly userId = signal<string | null>(null);

  readonly user = computed<Person | null>(
    () => this.db.data().people.find((p) => p.id === this.userId() && !p.paused) ?? null,
  );
  readonly isAdmin = computed(() => ['admin', 'owner'].includes(this.user()?.role ?? ''));
  /** First part of the dashboard URL for the signed-in user. */
  readonly homePath = computed(() => `/${this.user()?.role ?? 'auth'}`);

  readonly demoAccounts = DEMO_ACCOUNTS;

  hasRole(...roles: Role[]): boolean {
    const user = this.user();
    return !!user && roles.includes(user.role);
  }

  /** UI check only. The backend must check permissions on every request. */
  can(permission?: Permission | 'owner'): boolean {
    const user = this.user();
    if (!user) return false;
    if (user.role === 'owner') return true;
    if (user.role !== 'admin') return false;
    if (!permission) return true;
    return permission !== 'owner' && !!user.permissions?.includes(permission);
  }

  login(email: string, password: string, remember: boolean): Observable<Person> {
    const id = email.trim().toLowerCase();
    const person = this.db.data().people.find((p) => p.id === id);
    // Admins created in the preview use the demo password.
    const expected = this.passwords.get(id) ?? (person?.role === 'admin' ? DEMO_PASSWORD : undefined);

    if (person?.paused) return this.fail('هذا الحساب موقوف في المعاينة.');
    if (!person || expected !== password) {
      return this.fail('البريد الإلكتروني أو كلمة المرور غير صحيحة. يمكنك أيضًا تجربة الحساب من المساعدة.');
    }

    this.rememberEmail(remember ? id : '');
    this.userId.set(id);
    return of(person);
  }

  logout(): void {
    this.userId.set(null);
    this.tokens.clear();
  }

  emailExists(email: string): boolean {
    return this.passwords.has(email.trim().toLowerCase());
  }

  demoPasswordFor(email: string): string {
    return this.passwords.get(email) ?? DEMO_PASSWORD;
  }

  register(account: NewAccount): Observable<void> {
    const id = account.email.trim().toLowerCase();
    this.passwords.set(id, account.password);
    this.db.update((m) => ({
      people: [...m.people, { id: id || newId(), name: account.name, role: account.role, city: account.city, bio: account.bio }],
      providers: account.provider ? [...m.providers, { ...account.provider, id, price: 0, active: true }] : m.providers,
    }));
    return of(undefined);
  }

  resetPassword(email: string, password: string): Observable<void> {
    if (!this.emailExists(email)) {
      return this.fail('لا يوجد حساب بهذا البريد في المعاينة. استخدم الحساب التجريبي أو أنشئ حسابًا أولًا.');
    }
    this.passwords.set(email, password);
    return of(undefined);
  }

  rememberedEmail(): string {
    try {
      return sessionStorage.getItem(REMEMBERED_EMAIL) ?? '';
    } catch {
      return '';
    }
  }

  private rememberEmail(email: string): void {
    try {
      if (email) sessionStorage.setItem(REMEMBERED_EMAIL, email);
      else sessionStorage.removeItem(REMEMBERED_EMAIL);
    } catch {
      /* storage may be unavailable */
    }
  }

  private fail(message: string): Observable<never> {
    return throwError(() => new Error(message));
  }
}
