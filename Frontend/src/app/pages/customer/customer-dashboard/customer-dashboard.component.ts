import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProjectListComponent } from '../../../components/project-list/project-list.component';
import { Stat, StatsGridComponent } from '../../../components/stats-grid/stats-grid.component';
import { AuthService } from '../../../services/auth.service';
import { MessagesService } from '../../../services/messages.service';
import { OffersService } from '../../../services/offers.service';
import { ProjectsService } from '../../../services/projects.service';
import { RequestsService } from '../../../services/requests.service';

@Component({
  selector: 'app-customer-dashboard',
  imports: [RouterLink, ProjectListComponent, StatsGridComponent],
  templateUrl: './customer-dashboard.component.html',
  styleUrl: './customer-dashboard.component.css',
})
export class CustomerDashboardComponent {
  protected readonly auth = inject(AuthService);
  private readonly projects = inject(ProjectsService);
  private readonly offers = inject(OffersService);
  private readonly requests = inject(RequestsService);
  private readonly messages = inject(MessagesService);

  private readonly userId = computed(() => this.auth.user()?.id ?? '');
  private readonly ownProjects = computed(() => this.projects.ownedBy(this.userId()));
  protected readonly latest = computed(() => this.ownProjects().slice(0, 3));
  protected readonly stats = computed<Stat[]>(() => [
    { label: 'مشاريعي', value: this.ownProjects().length },
    { label: 'عروض مستلمة', value: this.offers.receivedBy(this.userId()).length },
    { label: 'طلبات الخدمة', value: this.requests.sentBy(this.userId()).length },
    { label: 'رسائل غير مقروءة', value: this.messages.unreadTotal() },
  ]);
}
