import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthHeadingComponent } from '../../../components/auth-heading/auth-heading.component';
import { PasswordInputComponent } from '../../../components/password-input/password-input.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { AuthFlowService } from '../../../services/auth-flow.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, AuthHeadingComponent, PasswordInputComponent, ArabicValidationDirective],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  /** Query parameters. */
  readonly returnUrl = input<string>();
  readonly demo = input<string>();

  private readonly auth = inject(AuthService);
  private readonly flow = inject(AuthFlowService);
  private readonly router = inject(Router);

  protected readonly error = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group({
    email: this.auth.rememberedEmail(),
    password: '',
    remember: !!this.auth.rememberedEmail(),
  });

  constructor() {
    this.form.valueChanges.subscribe(() => this.error.set(''));
    // Fill the form when a demo account is picked in the help dialog.
    effect(() => {
      const email = this.demo();
      if (email) untracked(() => this.form.patchValue({ email, password: this.auth.demoPasswordFor(email) }));
    });
  }

  protected submit(): void {
    const { email, password, remember } = this.form.getRawValue();
    this.auth.login(email, password, remember).subscribe({
      next: () => this.router.navigateByUrl(this.returnUrl() || '/dashboard'),
      error: (error: Error) => this.error.set(error.message),
    });
  }

  protected register(): void {
    this.flow.startRegistration();
    this.router.navigate(['/auth/register']);
  }
}
