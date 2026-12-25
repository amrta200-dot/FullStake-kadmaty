import { Component, computed, inject } from '@angular/core';

import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ProjectListComponent } from '../../../components/project-list/project-list.component';
import { AuthService } from '../../../services/auth.service';
import { ProjectsService } from '../../../services/projects.service';

@Component({
  selector: 'app-active-services',
  imports: [PageTitleComponent, ProjectListComponent],
  templateUrl: './active-services.component.html',
  styleUrl: './active-services.component.css',
})
export class ActiveServicesComponent {
  private readonly auth = inject(AuthService);
  private readonly service = inject(ProjectsService);
  protected readonly projects = computed(() =>
    this.service.wonBy(this.auth.user()?.id ?? '').filter((p) => p.status === 'active' || p.status === 'selected'),
  );
}
