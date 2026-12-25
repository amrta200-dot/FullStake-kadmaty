import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { AvatarComponent } from '../../components/avatar/avatar.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { AuthService } from '../../services/auth.service';
import { ROLE_LABELS } from '../../shared/constants';

@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet, RouterLink, SidebarComponent, AvatarComponent],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.css',
})
export class DashboardLayoutComponent {
  protected readonly auth = inject(AuthService);
  protected readonly roleLabels = ROLE_LABELS;
}
