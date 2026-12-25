import { Component, computed, effect, inject, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { ProviderCardComponent } from '../../../components/provider-card/provider-card.component';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { CatalogService } from '../../../services/catalog.service';
import { UsersService } from '../../../services/users.service';
import { matchesSearch } from '../../../shared/utils';

@Component({
  selector: 'app-services',
  imports: [ReactiveFormsModule, RouterLink, ArNumberPipe, ProviderCardComponent, EmptyStateComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  /** Route parameter and query parameter. */
  readonly category = input<string>();
  readonly q = input<string>();

  private readonly router = inject(Router);
  private readonly users = inject(UsersService);
  protected readonly catalog = inject(CatalogService);
  protected readonly search = new FormControl('', { nonNullable: true });

  protected readonly results = computed(() =>
    this.catalog.publishedProviders().filter(
      (p) =>
        (!this.category() || p.category === this.category()) &&
        matchesSearch(this.q() ?? '', p.title, p.skills, this.users.nameOf(p.id), this.catalog.categoryName(p.category)),
    ),
  );

  constructor() {
    effect(() => this.search.setValue(this.q() ?? ''));
  }

  /** Link to a category that keeps the current search. */
  protected link(id?: string): unknown[] {
    return id ? ['/services', id] : ['/services'];
  }

  protected query(): { q?: string } {
    return this.q() ? { q: this.q() } : {};
  }

  protected submit(): void {
    const q = this.search.value.trim();
    this.router.navigate(this.link(this.category()), { queryParams: q ? { q } : {} });
  }
}
