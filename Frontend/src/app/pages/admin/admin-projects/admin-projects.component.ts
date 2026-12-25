import { Component, computed, inject, signal } from '@angular/core';

import { AdminTitleComponent } from '../../../components/admin-title/admin-title.component';
import { DataTableComponent } from '../../../components/data-table/data-table.component';
import { ListSearchComponent } from '../../../components/list-search/list-search.component';
import { ArDatePipe } from '../../../pipes/ar-date.pipe';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { ProjectsService } from '../../../services/projects.service';
import { ToastService } from '../../../services/toast.service';
import { STATUS_LABELS } from '../../../shared/constants';
import { matchesSearch } from '../../../shared/utils';

@Component({
  selector: 'app-admin-projects',
  imports: [AdminTitleComponent, ArDatePipe, ArNumberPipe, DataTableComponent, ListSearchComponent],
  templateUrl: './admin-projects.component.html',
  styleUrl: './admin-projects.component.css',
})
export class AdminProjectsComponent {
  private readonly projects = inject(ProjectsService);
  private readonly toast = inject(ToastService);
  protected readonly statusLabels = STATUS_LABELS;

  protected readonly search = signal('');
  protected readonly rows = computed(() =>
    this.projects.projects().filter((p) => matchesSearch(this.search(), p.title, p.location)),
  );

  protected cancel(id: string): void {
    this.projects.changeStatus(id, 'cancelled').subscribe(() => this.toast.show('تم إلغاء المشروع إداريًا.'));
  }
}
