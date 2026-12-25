import { Component, computed, inject } from '@angular/core';

import { AvatarComponent } from '../../../components/avatar/avatar.component';
import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { RequestState } from '../../../models/market.models';
import { AuthService } from '../../../services/auth.service';
import { MessagesService } from '../../../services/messages.service';
import { RequestsService } from '../../../services/requests.service';
import { ToastService } from '../../../services/toast.service';
import { UsersService } from '../../../services/users.service';
import { REQUEST_LABELS } from '../../../shared/constants';

/** Direct requests: sent by a customer, received by a provider. */
@Component({
  selector: 'app-requests',
  imports: [AvatarComponent, EmptyStateComponent, PageTitleComponent],
  templateUrl: './requests.component.html',
  styleUrl: './requests.component.css',
})
export class RequestsComponent {
  private readonly auth = inject(AuthService);
  private readonly service = inject(RequestsService);
  private readonly users = inject(UsersService);
  private readonly toast = inject(ToastService);
  protected readonly messages = inject(MessagesService);
  protected readonly labels = REQUEST_LABELS;

  protected readonly isProvider = computed(() => this.auth.user()?.role === 'provider');
  protected readonly rows = computed(() => {
    const userId = this.auth.user()?.id ?? '';
    const requests = this.isProvider() ? this.service.receivedBy(userId) : this.service.sentBy(userId);
    return requests.map((request) => ({
      request,
      other: this.users.byId(this.isProvider() ? request.from : request.to),
    }));
  });

  protected respond(id: string, state: RequestState): void {
    this.service.respond(id, state).subscribe(() => this.toast.show(`الطلب ${REQUEST_LABELS[state]}.`));
  }
}
