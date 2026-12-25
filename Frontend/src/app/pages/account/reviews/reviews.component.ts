import { Component, computed, inject } from '@angular/core';

import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { AuthService } from '../../../services/auth.service';
import { ReviewsService } from '../../../services/reviews.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-reviews',
  imports: [ArNumberPipe, EmptyStateComponent, PageTitleComponent],
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.css',
})
export class ReviewsComponent {
  private readonly auth = inject(AuthService);
  private readonly service = inject(ReviewsService);
  private readonly toast = inject(ToastService);

  protected readonly isProvider = computed(() => this.auth.user()?.role === 'provider');
  protected readonly reviews = computed(() => {
    const userId = this.auth.user()?.id ?? '';
    return this.isProvider() ? this.service.forProvider(userId) : this.service.writtenBy(userId);
  });

  protected report(id: string): void {
    this.service.setReported(id, true).subscribe(() => this.toast.show('أُرسل البلاغ إلى الإدارة.'));
  }
}
