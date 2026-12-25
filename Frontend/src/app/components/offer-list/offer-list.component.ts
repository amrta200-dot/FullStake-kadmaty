import { Component, computed, inject, input, output, signal } from '@angular/core';

import { Offer } from '../../models/market.models';
import { ArNumberPipe } from '../../pipes/ar-number.pipe';
import { ProjectsService } from '../../services/projects.service';
import { ReviewsService } from '../../services/reviews.service';
import { UsersService } from '../../services/users.service';
import { AvatarComponent } from '../avatar/avatar.component';
import { EmptyStateComponent } from '../empty-state/empty-state.component';

@Component({
  selector: 'app-offer-list',
  imports: [ArNumberPipe, AvatarComponent, EmptyStateComponent],
  templateUrl: './offer-list.component.html',
  styleUrl: './offer-list.component.css',
})
export class OfferListComponent {
  readonly offers = input.required<Offer[]>();
  /** Show the "choose offer" button (project owner). */
  readonly canAccept = input(false);
  /** Show the "message provider" button. */
  readonly canContact = input(false);
  readonly accept = output<Offer>();
  readonly contact = output<string>();

  protected readonly users = inject(UsersService);
  protected readonly projects = inject(ProjectsService);
  protected readonly reviews = inject(ReviewsService);
  protected readonly order = signal('');

  protected readonly sorted = computed(() => {
    const order = this.order();
    return [...this.offers()].sort((a, b) =>
      order === 'price' ? a.amount - b.amount : order === 'days' ? a.days - b.days : 0,
    );
  });

  protected changeOrder(event: Event): void {
    this.order.set((event.target as HTMLSelectElement).value);
  }
}
