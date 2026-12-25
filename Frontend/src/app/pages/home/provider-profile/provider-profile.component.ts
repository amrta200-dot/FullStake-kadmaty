import { Component, ElementRef, computed, inject, input, viewChild } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AvatarComponent } from '../../../components/avatar/avatar.component';
import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { AuthService } from '../../../services/auth.service';
import { CatalogService } from '../../../services/catalog.service';
import { MessagesService } from '../../../services/messages.service';
import { RequestsService } from '../../../services/requests.service';
import { ReviewsService } from '../../../services/reviews.service';
import { ToastService } from '../../../services/toast.service';
import { UsersService } from '../../../services/users.service';

@Component({
  selector: 'app-provider-profile',
  imports: [ReactiveFormsModule, RouterLink, ArNumberPipe, AvatarComponent, EmptyStateComponent, ArabicValidationDirective],
  templateUrl: './provider-profile.component.html',
  styleUrl: './provider-profile.component.css',
})
export class ProviderProfileComponent {
  /** Route parameter. */
  readonly id = input.required<string>();

  private readonly router = inject(Router);
  private readonly users = inject(UsersService);
  private readonly messages = inject(MessagesService);
  private readonly requests = inject(RequestsService);
  private readonly toast = inject(ToastService);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly auth = inject(AuthService);
  protected readonly catalog = inject(CatalogService);
  private readonly reviewsService = inject(ReviewsService);

  protected readonly provider = computed(() => this.catalog.publishedProviders().find((p) => p.id === this.id()));
  protected readonly person = computed(() => this.users.byId(this.id()));
  protected readonly reviews = computed(() => this.reviewsService.forProvider(this.id()));
  protected readonly isFavorite = computed(() => this.catalog.isFavorite(this.auth.user()?.id, this.id()));
  protected readonly requestText = new FormControl('', { nonNullable: true });

  protected message(): void {
    if (this.needsLogin()) return;
    this.messages.startChat(this.id());
  }

  protected openRequest(): void {
    if (this.needsLogin()) return;
    this.dialog()?.nativeElement.showModal();
  }

  protected closeRequest(): void {
    this.dialog()?.nativeElement.close();
  }

  protected sendRequest(): void {
    const user = this.auth.user();
    const text = this.requestText.value.trim();
    if (!user || user.role !== 'customer' || !text) return;
    this.requests.create(user.id, this.id(), text).subscribe(() => {
      this.requestText.reset();
      this.closeRequest();
      this.toast.show('تم إرسال طلب الخدمة.');
      this.router.navigate(['/customer/requests']);
    });
  }

  protected toggleFavorite(): void {
    const user = this.auth.user();
    if (this.needsLogin() || !user) return;
    this.catalog
      .toggleFavorite(user.id, this.id())
      .subscribe((saved) => this.toast.show(saved ? 'تم الحفظ في المفضلة.' : 'تمت الإزالة من المفضلة.'));
  }

  /** Sends visitors to the login page and brings them back afterwards. */
  private needsLogin(): boolean {
    if (this.auth.user()) return false;
    this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
    return true;
  }
}
