import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthHeadingComponent } from '../../../components/auth-heading/auth-heading.component';
import { PasswordInputComponent } from '../../../components/password-input/password-input.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { AuthFlowService } from '../../../services/auth-flow.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, RouterLink, AuthHeadingComponent, PasswordInputComponent, ArabicValidationDirective],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css',
})
export class ResetPasswordComponent implements OnInit {
  private readonly flow = inject(AuthFlowService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly error = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group({ password: '', confirm: '' });

  constructor() {
    this.form.valueChanges.subscribe(() => this.error.set(''));
  }

  ngOnInit(): void {
    if (this.flow.challenge()?.purpose !== 'reset') this.router.navigate(['/auth/forgot-password'], { replaceUrl: true });
  }

  protected submit(): void {
    const { password, confirm } = this.form.getRawValue();
    const challenge = this.flow.challenge();
    if (password !== confirm) return this.error.set('كلمتا المرور غير متطابقتين.');
    if (!challenge || this.flow.isExpired()) {
      return this.error.set('انتهت صلاحية التحقق. ابدأ طلب استعادة كلمة المرور من جديد.');
    }
    this.auth.resetPassword(challenge.email, password).subscribe({
      next: () => {
        this.flow.challenge.set(null);
        this.flow.success.set('reset');
        this.router.navigate(['/auth/success']);
      },
      error: (error: Error) => this.error.set(error.message),
    });
  }
}
