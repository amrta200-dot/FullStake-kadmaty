import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

/**
 * Shows one message for failed requests. The error is still passed on.
 * It relies only on HTTP status codes; read your backend's error body here
 * once its format is known.
 */
export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const toast = inject(ToastService);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && auth.user()) {
        auth.logout();
        router.navigate(['/auth/login']);
        toast.show('انتهت الجلسة. سجّل الدخول من جديد.');
      } else if (error.status === 403) {
        toast.show('لا تملك صلاحية تنفيذ هذا الإجراء.');
      } else if (error.status === 0) {
        toast.show('تعذّر الاتصال بالخادم. تحقّق من اتصالك وحاول مجددًا.');
      } else if (error.status >= 500) {
        toast.show('حدث خطأ في الخادم. حاول مرة أخرى لاحقًا.');
      }
      return throwError(() => error);
    }),
  );
};
