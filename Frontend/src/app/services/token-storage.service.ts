import { Injectable } from '@angular/core';

const KEY = 'khadamaty-token';

/** Keeps the JWT for the current browser tab. */
@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  get(): string | null {
    try {
      return sessionStorage.getItem(KEY);
    } catch {
      return null;
    }
  }

  save(token: string): void {
    try {
      sessionStorage.setItem(KEY, token);
    } catch {
      /* storage may be unavailable */
    }
  }

  clear(): void {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* storage may be unavailable */
    }
  }
}
