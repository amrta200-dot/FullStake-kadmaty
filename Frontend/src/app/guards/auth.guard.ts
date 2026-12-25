import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';

import { Permission, Role } from '../models/market.models';
import { AuthService } from '../services/auth.service';

/*
 * These guards only control what the UI shows.
 * The backend must still authenticate and authorise every request.
 */

/** Requires a session with one of the given roles. */
export const roleGuard = (...roles: Role[]): CanActivateFn => (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.user()) return router.createUrlTree(['/session-required'], { queryParams: { returnUrl: state.url } });
  return auth.hasRole(...roles) || router.createUrlTree(['/forbidden']);
};

/** For admin pages: checks the permission named in the route data. */
export const permissionGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const permission = route.data['permission'] as Permission | 'owner' | undefined;
  return auth.can(permission) || inject(Router).createUrlTree(['/forbidden']);
};

/** Lets a route match only when someone is signed in. */
export const signedInMatch: CanMatchFn = () => !!inject(AuthService).user();
