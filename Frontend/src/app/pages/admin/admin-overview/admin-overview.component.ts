import { Component, computed, inject } from '@angular/core';

import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { Stat, StatsGridComponent } from '../../../components/stats-grid/stats-grid.component';
import { ProjectStatus } from '../../../models/market.models';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { AuthService } from '../../../services/auth.service';
import { OffersService } from '../../../services/offers.service';
import { ProjectsService } from '../../../services/projects.service';
import { ReviewsService } from '../../../services/reviews.service';
import { UsersService } from '../../../services/users.service';
import { STATUS_LABELS } from '../../../shared/constants';

@Component({
  selector: 'app-admin-overview',
  imports: [ArNumberPipe, PageTitleComponent, StatsGridComponent],
  templateUrl: './admin-overview.component.html',
  styleUrl: './admin-overview.component.css',
})
export class AdminOverviewComponent {
  private readonly users = inject(UsersService);
  private readonly offers = inject(OffersService);
  private readonly reviews = inject(ReviewsService);
  protected readonly auth = inject(AuthService);
  protected readonly projects = inject(ProjectsService);
  protected readonly statusLabels = STATUS_LABELS;

  protected readonly stats = computed<Stat[]>(() => [
    { label: 'الحسابات', value: this.users.people().length },
    { label: 'المشاريع المفتوحة', value: this.projects.openProjects().length },
    { label: 'العروض المقدّمة', value: this.offers.offers().length },
    this.auth.user()?.role === 'owner'
      ? { label: 'المديرون', value: this.users.people().filter((p) => p.role === 'admin').length }
      : { label: 'البلاغات المعلّقة', value: this.reviews.reviews().filter((r) => r.reported).length },
  ]);

  protected readonly statusRows = computed(() => {
    const all = this.projects.projects();
    return (Object.keys(STATUS_LABELS) as ProjectStatus[]).map((status) => {
      const count = all.filter((p) => p.status === status).length;
      return { status, count, percent: (100 * count) / Math.max(1, all.length) };
    });
  });

  protected readonly latest = computed(() => this.projects.projects().slice(0, 4));
}
