import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ProviderCardComponent } from '../../../components/provider-card/provider-card.component';
import { AuthService } from '../../../services/auth.service';
import { CatalogService } from '../../../services/catalog.service';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink, EmptyStateComponent, PageTitleComponent, ProviderCardComponent],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css',
})
export class FavoritesComponent {
  private readonly auth = inject(AuthService);
  private readonly catalog = inject(CatalogService);
  protected readonly providers = computed(() => this.catalog.favoritesOf(this.auth.user()?.id ?? ''));
}
