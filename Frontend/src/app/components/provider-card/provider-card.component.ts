import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Provider } from '../../models/market.models';
import { ArNumberPipe } from '../../pipes/ar-number.pipe';
import { ReviewsService } from '../../services/reviews.service';
import { UsersService } from '../../services/users.service';
import { AvatarComponent } from '../avatar/avatar.component';

@Component({
  selector: 'app-provider-card',
  imports: [RouterLink, ArNumberPipe, AvatarComponent],
  templateUrl: './provider-card.component.html',
  styleUrl: './provider-card.component.css',
})
export class ProviderCardComponent {
  readonly provider = input.required<Provider>();
  readonly index = input(0);

  private readonly users = inject(UsersService);
  private readonly reviews = inject(ReviewsService);

  protected readonly person = computed(() => this.users.byId(this.provider().id));
  protected readonly rating = computed(() => this.reviews.ratingOf(this.provider().id));
}
