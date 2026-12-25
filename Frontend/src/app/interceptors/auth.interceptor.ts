import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { environment } from '../../environments/environment';
import { TokenStorageService } from '../services/token-storage.service';

/** Adds the JWT to requests that go to our own API. */
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(TokenStorageService).get();
  if (!token || !request.url.startsWith(`${environment.apiUrl}/`)) return next(request);
  return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
