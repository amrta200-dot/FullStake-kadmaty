import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ProjectListComponent } from '../../../components/project-list/project-list.component';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { CatalogService } from '../../../services/catalog.service';
import { ProjectsService } from '../../../services/projects.service';
import { matchesSearch } from '../../../shared/utils';

/** Open projects with filters. Used publicly and in the provider dashboard. */
@Component({
  selector: 'app-projects',
  imports: [ReactiveFormsModule, ArNumberPipe, PageTitleComponent, ProjectListComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  private readonly projects = inject(ProjectsService);
  protected readonly catalog = inject(CatalogService);

  protected readonly filters = inject(FormBuilder).nonNullable.group({
    q: '',
    category: '',
    amount: null as number | null,
    days: null as number | null,
    location: '',
  });

  private readonly values = toSignal(this.filters.valueChanges, { initialValue: this.filters.getRawValue() });

  protected readonly results = computed(() => {
    const { q = '', category, amount, days, location = '' } = this.values();
    return this.projects.openProjects().filter(
      (p) =>
        (!category || p.category === category) &&
        (!days || p.days <= days) &&
        // Budgets are only comparable within one currency.
        (!amount || (p.currency === 'ر.س' && p.amount >= amount)) &&
        matchesSearch(location, p.location) &&
        matchesSearch(q, p.title, p.text, p.specialty),
    );
  });

  protected clear(): void {
    this.filters.reset();
  }
}
