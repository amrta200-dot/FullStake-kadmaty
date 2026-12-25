import { Injectable, signal } from '@angular/core';

export interface RegistrationDraft {
  first: string;
  last: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
  country: string;
  city: string;
  otherCity: string;
  category: string;
  job: string;
  bio: string;
  years: number | null;
  skills: string;
  service: string;
  delivery: string;
  extra: string;
  portfolio: string;
}

export interface Challenge {
  email: string;
  purpose: 'register' | 'reset';
  code: string;
  expires: number;
  resendAt: number;
}

export const emptyDraft = (): RegistrationDraft => ({
  first: '', last: '', email: '', phone: '', password: '', confirm: '',
  country: '', city: '', otherCity: '', category: '', job: '', bio: '',
  years: null, skills: '', service: '', delivery: '', extra: '', portfolio: '',
});

/**
 * State shared by the sign-up and password-reset screens.
 * BACKEND TODO: the code is created in the browser for the preview only.
 * A real backend must create, email and check it.
 */
@Injectable({ providedIn: 'root' })
export class AuthFlowService {
  readonly role = signal<'customer' | 'provider'>('customer');
  readonly step = signal(0);
  readonly challenge = signal<Challenge | null>(null);
  readonly success = signal<'register' | 'reset'>('register');
  draft = emptyDraft();
  photo: File | null = null;

  startRegistration(asProvider = false): void {
    this.role.set(asProvider ? 'provider' : 'customer');
    this.step.set(0);
  }

  begin(purpose: Challenge['purpose'], email: string): void {
    const now = Date.now();
    const code = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));
    this.challenge.set({ email, purpose, code, expires: now + 300_000, resendAt: now + 30_000 });
  }

  isExpired(): boolean {
    const challenge = this.challenge();
    return !challenge || Date.now() >= challenge.expires;
  }

  reset(): void {
    this.draft = emptyDraft();
    this.photo = null;
    this.step.set(0);
    this.challenge.set(null);
  }
}
