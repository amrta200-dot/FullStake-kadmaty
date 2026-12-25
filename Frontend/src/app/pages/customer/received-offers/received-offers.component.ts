import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { OfferListComponent } from '../../../components/offer-list/offer-list.component';
import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { AuthService } from '../../../services/auth.service';
import { OffersService } from '../../../services/offers.service';
import { ProjectsService } from '../../../services/projects.service';

@Component({
  selector: 'app-received-offers',
  imports: [RouterLink, OfferListComponent, PageTitleComponent],
  templateUrl: './received-offers.component.html',
  styleUrl: './received-offers.component.css',
})
export class ReceivedOffersComponent {
  private readonly auth = inject(AuthService);
  private readonly offersService = inject(OffersService);
  private readonly projectsService = inject(ProjectsService);

  private readonly userId = computed(() => this.auth.user()?.id ?? '');
  protected readonly offers = computed(() => this.offersService.receivedBy(this.userId()));
  protected readonly projects = computed(() =>
    this.projectsService.ownedBy(this.userId()).filter((p) => this.offers().some((o) => o.project === p.id)),
  );
}
