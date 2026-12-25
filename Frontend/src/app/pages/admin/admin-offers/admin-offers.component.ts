import { Component, computed, inject, signal } from '@angular/core';

import { AdminTitleComponent } from '../../../components/admin-title/admin-title.component';
import { DataTableComponent } from '../../../components/data-table/data-table.component';
import { ListSearchComponent } from '../../../components/list-search/list-search.component';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { OffersService } from '../../../services/offers.service';
import { ProjectsService } from '../../../services/projects.service';
import { ToastService } from '../../../services/toast.service';
import { UsersService } from '../../../services/users.service';
import { matchesSearch } from '../../../shared/utils';

@Component({
  selector: 'app-admin-offers',
  imports: [AdminTitleComponent, ArNumberPipe, DataTableComponent, ListSearchComponent],
  templateUrl: './admin-offers.component.html',
  styleUrl: './admin-offers.component.css',
})
export class AdminOffersComponent {
  private readonly offers = inject(OffersService);
  private readonly projects = inject(ProjectsService);
  private readonly users = inject(UsersService);
  private readonly toast = inject(ToastService);

  protected readonly search = signal('');
  protected readonly rows = computed(() =>
    this.offers
      .offers()
      .map((offer) => ({
        offer,
        project: this.projects.byId(offer.project),
        providerName: this.users.nameOf(offer.provider),
      }))
      .filter((row) => matchesSearch(this.search(), row.project?.title, row.providerName)),
  );

  protected remove(id: string): void {
    this.offers.remove(id).subscribe(() => this.toast.show('تمت إزالة العرض.'));
  }
}
