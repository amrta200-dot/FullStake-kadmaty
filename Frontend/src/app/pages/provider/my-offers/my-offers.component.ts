import { Component, computed, inject } from '@angular/core';

import { OfferListComponent } from '../../../components/offer-list/offer-list.component';
import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { AuthService } from '../../../services/auth.service';
import { OffersService } from '../../../services/offers.service';

@Component({
  selector: 'app-my-offers',
  imports: [OfferListComponent, PageTitleComponent],
  templateUrl: './my-offers.component.html',
  styleUrl: './my-offers.component.css',
})
export class MyOffersComponent {
  private readonly auth = inject(AuthService);
  private readonly service = inject(OffersService);
  protected readonly offers = computed(() => this.service.byProvider(this.auth.user()?.id ?? ''));
}
