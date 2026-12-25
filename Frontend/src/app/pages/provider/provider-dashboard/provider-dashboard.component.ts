import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProjectListComponent } from '../../../components/project-list/project-list.component';
import { Stat, StatsGridComponent } from '../../../components/stats-grid/stats-grid.component';
import { AuthService } from '../../../services/auth.service';
import { OffersService } from '../../../services/offers.service';
import { ProjectsService } from '../../../services/projects.service';
import { ReviewsService } from '../../../services/reviews.service';

const rating = new Intl.NumberFormat('ar-SA');

@Component({
  selector: 'app-provider-dashboard',
  imports: [RouterLink, ProjectListComponent, StatsGridComponent],
  templateUrl: './provider-dashboard.component.html',
  styleUrl: './provider-dashboard.component.css',
})
export class ProviderDashboardComponent {
  protected readonly auth = inject(AuthService);
  private readonly projects = inject(ProjectsService);
  private readonly offers = inject(OffersService);
  private readonly reviews = inject(ReviewsService);

  private readonly userId = computed(() => this.auth.user()?.id ?? '');
  protected readonly latest = computed(() => this.projects.openProjects().slice(0, 3));
  protected readonly stats = computed<Stat[]>(() => {
    const won = this.projects.wonBy(this.userId());
    const average = this.reviews.ratingOf(this.userId());
    return [
      { label: 'عروض مقدّمة', value: this.offers.byProvider(this.userId()).length },
      { label: 'عروض مختارة', value: won.length },
      { label: 'قيد التنفيذ', value: won.filter((p) => p.status === 'active').length },
      { label: 'مشاريع مكتملة', value: won.filter((p) => p.status === 'completed').length },
      { label: 'متوسط التقييم', value: average === null ? '—' : `${rating.format(average)} / ٥` },
    ];
  });
}
