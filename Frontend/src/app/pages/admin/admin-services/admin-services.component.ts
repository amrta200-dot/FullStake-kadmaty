import { Component, computed, inject, signal } from '@angular/core';

import { AdminTitleComponent } from '../../../components/admin-title/admin-title.component';
import { DataTableComponent } from '../../../components/data-table/data-table.component';
import { ListSearchComponent } from '../../../components/list-search/list-search.component';
import { Provider } from '../../../models/market.models';
import { CatalogService } from '../../../services/catalog.service';
import { ToastService } from '../../../services/toast.service';
import { matchesSearch } from '../../../shared/utils';

@Component({
  selector: 'app-admin-services',
  imports: [AdminTitleComponent, DataTableComponent, ListSearchComponent],
  templateUrl: './admin-services.component.html',
  styleUrl: './admin-services.component.css',
})
export class AdminServicesComponent {
  protected readonly catalog = inject(CatalogService);
  private readonly toast = inject(ToastService);

  protected readonly search = signal('');
  protected readonly rows = computed(() =>
    this.catalog.providers().filter((p) => matchesSearch(this.search(), p.title)),
  );

  protected toggle(provider: Provider): void {
    this.catalog
      .updateProvider(provider.id, { active: !provider.active })
      .subscribe(() => this.toast.show(provider.active ? 'تم إخفاء الخدمة.' : 'تم نشر الخدمة.'));
  }
}
