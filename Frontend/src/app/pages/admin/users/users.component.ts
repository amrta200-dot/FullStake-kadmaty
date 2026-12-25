import { Component, computed, inject, input, linkedSignal } from '@angular/core';

import { AdminTitleComponent } from '../../../components/admin-title/admin-title.component';
import { AvatarComponent } from '../../../components/avatar/avatar.component';
import { DataTableComponent } from '../../../components/data-table/data-table.component';
import { ListSearchComponent } from '../../../components/list-search/list-search.component';
import { Person } from '../../../models/market.models';
import { AuthService } from '../../../services/auth.service';
import { ToastService } from '../../../services/toast.service';
import { UsersService } from '../../../services/users.service';
import { ROLE_LABELS } from '../../../shared/constants';
import { matchesSearch } from '../../../shared/utils';

const TITLES = { all: 'المستخدمون', customer: 'العملاء', provider: 'مقدمو الخدمات' };

/** All accounts, or only customers / providers (set by route data). */
@Component({
  selector: 'app-users',
  imports: [AdminTitleComponent, AvatarComponent, DataTableComponent, ListSearchComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  readonly only = input<'customer' | 'provider'>();

  private readonly users = inject(UsersService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  protected readonly roleLabels = ROLE_LABELS;

  protected readonly title = computed(() => TITLES[this.only() ?? 'all']);
  /** Starts empty again when switching between the three lists. */
  protected readonly search = linkedSignal({ source: this.only, computation: () => '' });
  protected readonly rows = computed(() =>
    this.users.people().filter((p) => (!this.only() || p.role === this.only()) && matchesSearch(this.search(), p.name, p.id)),
  );

  /** Nobody can pause themselves or the owner; only the owner can pause admins. */
  protected canEdit(person: Person): boolean {
    const me = this.auth.user();
    return (
      !!me && person.id !== me.id && person.role !== 'owner' && (me.role === 'owner' || person.role !== 'admin')
    );
  }

  protected togglePause(person: Person): void {
    this.users
      .update(person.id, { paused: !person.paused })
      .subscribe(() => this.toast.show(person.paused ? 'أُعيد تفعيل الحساب.' : 'تم إيقاف الحساب.'));
  }
}
