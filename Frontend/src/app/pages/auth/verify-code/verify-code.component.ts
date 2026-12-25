import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { AuthHeadingComponent } from '../../../components/auth-heading/auth-heading.component';
import { CodeInputComponent, emptyCode } from '../../../components/code-input/code-input.component';
import { AuthFlowService } from '../../../services/auth-flow.service';
import { AuthService, NewAccount } from '../../../services/auth.service';
import { CAREERS, OTHER_CITY, OTHER_COUNTRY } from '../../../shared/registration.data';

@Component({
  selector: 'app-verify-code',
  imports: [AuthHeadingComponent, CodeInputComponent],
  templateUrl: './verify-code.component.html',
  styleUrl: './verify-code.component.css',
})
export class VerifyCodeComponent implements OnInit {
  protected readonly flow = inject(AuthFlowService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly digits = signal(emptyCode());
  protected readonly error = signal('');
  private readonly now = signal(Date.now());

  protected readonly expired = computed(() => this.now() >= (this.flow.challenge()?.expires ?? 0));
  protected readonly wait = computed(() =>
    Math.max(0, Math.ceil(((this.flow.challenge()?.resendAt ?? 0) - this.now()) / 1000)),
  );

  constructor() {
    const timer = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  ngOnInit(): void {
    // Opened directly without asking for a code first.
    if (!this.flow.challenge()) this.router.navigate(['/auth/login'], { replaceUrl: true });
  }

  protected setDigits(digits: string[]): void {
    this.digits.set(digits);
    this.error.set('');
  }

  protected resend(): void {
    const challenge = this.flow.challenge();
    if (!challenge) return;
    this.flow.begin(challenge.purpose, challenge.email);
    this.now.set(Date.now());
    this.setDigits(emptyCode());
  }

  protected back(): void {
    if (this.flow.challenge()?.purpose === 'register') {
      this.flow.step.set(1);
      this.router.navigate(['/auth/register']);
    } else {
      this.router.navigate(['/auth/forgot-password']);
    }
  }

  protected submit(): void {
    const challenge = this.flow.challenge();
    const code = this.digits().join('');
    if (!challenge || this.flow.isExpired()) return this.error.set('انتهت صلاحية الرمز. اطلب رمزًا جديدًا للمتابعة.');
    if (code.length !== 6) return this.error.set('أدخل الأرقام الستة للرمز.');
    if (code !== challenge.code) return this.error.set('الرمز غير صحيح. تحقّق من الأرقام وحاول مجددًا.');

    if (challenge.purpose === 'reset') {
      this.router.navigate(['/auth/reset-password']);
      return;
    }
    this.auth.register(this.buildAccount(challenge.email)).subscribe(() => {
      this.flow.reset();
      this.flow.success.set('register');
      this.router.navigate(['/auth/success']);
    });
  }

  private buildAccount(email: string): NewAccount {
    const draft = this.flow.draft;
    const role = this.flow.role();
    const city = draft.city === OTHER_CITY ? draft.otherCity : draft.city;
    const country = draft.country === OTHER_COUNTRY ? draft.otherCity : draft.country;
    return {
      email,
      password: draft.password,
      name: `${draft.first.trim()} ${draft.last.trim()}`,
      role,
      city: [city, country].filter(Boolean).join('، '),
      bio: draft.bio,
      provider:
        role === 'provider'
          ? {
              title: draft.job,
              category: CAREERS[draft.category]?.categoryId ?? '',
              experience: Number(draft.years),
              skills: draft.skills,
              works: draft.portfolio ? [draft.portfolio] : [],
            }
          : undefined,
    };
  }
}
