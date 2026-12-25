import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthHeadingComponent } from '../../../components/auth-heading/auth-heading.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { AuthFlowService } from '../../../services/auth-flow.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink, AuthHeadingComponent, ArabicValidationDirective],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {
  private readonly flow = inject(AuthFlowService);
  private readonly router = inject(Router);

  protected readonly email = new FormControl(inject(AuthService).rememberedEmail(), { nonNullable: true });

  protected submit(): void {
    this.flow.begin('reset', this.email.value.trim().toLowerCase());
    this.router.navigate(['/auth/verify']);
  }
}
