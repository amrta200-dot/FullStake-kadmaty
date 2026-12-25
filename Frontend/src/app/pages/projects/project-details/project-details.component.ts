import { Component, computed, inject, input, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AttachmentListComponent } from '../../../components/attachment-list/attachment-list.component';
import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { OfferListComponent } from '../../../components/offer-list/offer-list.component';
import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { Offer, ProjectStatus } from '../../../models/market.models';
import { ArDatePipe } from '../../../pipes/ar-date.pipe';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { AuthService } from '../../../services/auth.service';
import { MessagesService } from '../../../services/messages.service';
import { OffersService } from '../../../services/offers.service';
import { ProjectsService } from '../../../services/projects.service';
import { ReviewsService } from '../../../services/reviews.service';
import { ToastService } from '../../../services/toast.service';
import { UsersService } from '../../../services/users.service';
import { STATUS_LABELS } from '../../../shared/constants';

@Component({
  selector: 'app-project-details',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    ArDatePipe,
    ArNumberPipe,
    AttachmentListComponent,
    ConfirmDialogComponent,
    EmptyStateComponent,
    OfferListComponent,
    PageTitleComponent,
    ArabicValidationDirective,
  ],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.css',
})
export class ProjectDetailsComponent {
  /** Route parameter. */
  readonly id = input.required<string>();

  protected readonly auth = inject(AuthService);
  private readonly projects = inject(ProjectsService);
  private readonly offers = inject(OffersService);
  private readonly reviews = inject(ReviewsService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder).nonNullable;
  protected readonly users = inject(UsersService);
  protected readonly messages = inject(MessagesService);
  protected readonly statusLabels = STATUS_LABELS;

  protected readonly error = signal('');
  protected readonly project = computed(() => {
    const project = this.projects.byId(this.id());
    return project && this.projects.canView(project) ? project : undefined;
  });
  protected readonly isOwner = computed(() => this.auth.user()?.id === this.project()?.owner);
  protected readonly isProvider = computed(() => this.auth.user()?.role === 'provider');
  protected readonly proposals = computed(() => this.offers.forProject(this.id()));
  protected readonly myOffers = computed(() => this.proposals().filter((o) => o.provider === this.auth.user()?.id));
  protected readonly chosen = computed(() => this.proposals().find((o) => o.id === this.project()?.accepted));
  protected readonly canReview = computed(
    () =>
      this.project()?.status === 'completed' &&
      !!this.chosen() &&
      !this.reviews.reviews().some((r) => r.project === this.id() && r.from === this.auth.user()?.id),
  );

  protected readonly offerForm = this.fb.group({
    amount: null as number | null,
    days: null as number | null,
    text: '',
    details: '',
  });
  protected readonly reviewForm = this.fb.group({ stars: '5', text: '' });
  protected readonly starOptions = [5, 4, 3, 2, 1];

  private readonly dialog = viewChild(ConfirmDialogComponent);

  protected askComplete(): void {
    this.dialog()?.open('تأكيد اكتمال المشروع؟', () => this.changeStatus('completed'));
  }

  protected askCancel(): void {
    this.dialog()?.open('هل تريد إلغاء هذا المشروع؟', () => this.changeStatus('cancelled'));
  }

  protected askAccept(offer: Offer): void {
    this.dialog()?.open('هل تريد اختيار هذا العرض للتنفيذ؟', () => this.changeStatus('selected', offer));
  }

  protected canCancel(status: ProjectStatus): boolean {
    return ['open', 'selected', 'active'].includes(status);
  }

  protected changeStatus(status: ProjectStatus, offer?: Offer): void {
    this.projects
      .changeStatus(this.id(), status, offer?.id)
      .subscribe(() => this.toast.show(`حالة المشروع: ${STATUS_LABELS[status]}.`));
  }

  protected submitOffer(): void {
    const user = this.auth.user();
    const { amount, days, text, details } = this.offerForm.getRawValue();
    if (!user) return;
    if (!text.trim() || !details.trim()) return this.error.set('أكمل الرسالة وتفاصيل العرض.');
    this.offers
      .submit({ project: this.id(), provider: user.id, amount: Number(amount), days: Number(days), text: text.trim(), details: details.trim() })
      .subscribe(() => {
        this.error.set('');
        this.offerForm.reset();
        this.toast.show('تم إرسال العرض إلى صاحب المشروع.');
      });
  }

  protected submitReview(): void {
    const user = this.auth.user();
    const chosen = this.chosen();
    const { stars, text } = this.reviewForm.getRawValue();
    if (!user || !chosen) return;
    if (!text.trim()) return this.error.set('اكتب تعليقًا قصيرًا حول تجربتك.');
    this.reviews
      .add({ from: user.id, to: chosen.provider, project: this.id(), stars: Number(stars), text: text.trim() })
      .subscribe(() => {
        this.error.set('');
        this.toast.show('تم نشر التقييم.');
      });
  }
}
