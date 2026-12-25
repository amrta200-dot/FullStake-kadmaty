import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';

const NOTICES = {
  session: { message: 'لا توجد جلسة نشطة أو انتهت الجلسة. سجّل الدخول للوصول إلى حسابك.', button: 'تسجيل الدخول', link: '/auth/login' },
  forbidden: { message: 'لا تملك صلاحية الوصول إلى هذه المساحة.', button: 'لوحة حسابي', link: '/dashboard' },
  'not-found': { message: 'الصفحة المطلوبة غير موجودة.', button: 'الرئيسية', link: '/home' },
};

/** "Please sign in", "not allowed" and "not found" screens. */
@Component({
  selector: 'app-notice',
  imports: [RouterLink, EmptyStateComponent],
  templateUrl: './notice.component.html',
  styleUrl: './notice.component.css',
})
export class NoticeComponent {
  readonly kind = input<keyof typeof NOTICES>('not-found');
  /** Query parameter: where to go after signing in. */
  readonly returnUrl = input<string>();

  protected readonly notice = computed(() => NOTICES[this.kind()]);
  protected readonly query = computed(() => (this.returnUrl() ? { returnUrl: this.returnUrl() } : {}));
}
