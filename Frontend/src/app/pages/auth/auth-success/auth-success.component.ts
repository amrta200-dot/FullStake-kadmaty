import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthHeadingComponent } from '../../../components/auth-heading/auth-heading.component';
import { AuthFlowService } from '../../../services/auth-flow.service';

@Component({
  selector: 'app-auth-success',
  imports: [RouterLink, AuthHeadingComponent],
  templateUrl: './auth-success.component.html',
  styleUrl: './auth-success.component.css',
})
export class AuthSuccessComponent {
  private readonly flow = inject(AuthFlowService);
  protected readonly registered = computed(() => this.flow.success() === 'register');
}
