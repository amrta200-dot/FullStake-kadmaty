import { Component, computed, inject } from '@angular/core';

import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ProjectListComponent } from '../../../components/project-list/project-list.component';
import { AuthService } from '../../../services/auth.service';
import { ProjectsService } from '../../../services/projects.service';

@Component({
  selector: 'app-my-projects',
  imports: [PageTitleComponent, ProjectListComponent],
  templateUrl: './my-projects.component.html',
  styleUrl: './my-projects.component.css',
})
export class MyProjectsComponent {
  private readonly auth = inject(AuthService);
  private readonly service = inject(ProjectsService);
  protected readonly projects = computed(() => this.service.ownedBy(this.auth.user()?.id ?? ''));
}
