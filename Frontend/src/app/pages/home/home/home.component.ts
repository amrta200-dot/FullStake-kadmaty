import { Component, DOCUMENT, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { ProviderCardComponent } from '../../../components/provider-card/provider-card.component';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { AuthFlowService } from '../../../services/auth-flow.service';
import { AuthService } from '../../../services/auth.service';
import { CatalogService } from '../../../services/catalog.service';
import { ReviewsService } from '../../../services/reviews.service';
import { UsersService } from '../../../services/users.service';

const STEPS = [
  { number: '٠١', title: 'حدّد ما تحتاجه', text: 'ابحث عن خدمة معيّنة أو اكتب تفاصيل مشروعك والميزانية المتوقعة.' },
  { number: '٠٢', title: 'اختر الشخص المناسب', text: 'اطّلع على الخبرة والأعمال، وقارن بين العروض قبل الاختيار.' },
  { number: '٠٣', title: 'تابع العمل في مكان واحد', text: 'اتفق على التفاصيل وتابع التقدّم من خلال المشاريع والرسائل.' },
];

const BENEFITS = [
  'ملفات تعرض خبرات ومهارات كل مقدم خدمة',
  'عروض قابلة للمقارنة بالسعر والمدة والتفاصيل',
  'رسائل وملفات مرتبطة بالعمل في مكان واحد',
];

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, RouterLink, ArNumberPipe, ProviderCardComponent, EmptyStateComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  /** Route data: id of a section to scroll to. */
  readonly section = input<string>();

  private readonly auth = inject(AuthService);
  private readonly flow = inject(AuthFlowService);
  private readonly router = inject(Router);
  protected readonly catalog = inject(CatalogService);
  protected readonly users = inject(UsersService);
  private readonly reviews = inject(ReviewsService);

  protected readonly steps = STEPS;
  protected readonly benefits = BENEFITS;
  protected readonly search = new FormControl('', { nonNullable: true });
  protected readonly imageMissing = signal(false);
  protected readonly featured = computed(() => this.catalog.publishedProviders().slice(0, 3));
  protected readonly testimonials = computed(() => this.reviews.reviews().slice(0, 2));

  constructor() {
    const document = inject(DOCUMENT);
    afterNextRender(() => {
      const section = this.section();
      if (section) setTimeout(() => document.getElementById(section)?.scrollIntoView());
    });
  }

  protected submitSearch(): void {
    const q = this.search.value.trim();
    this.router.navigate(['/services'], { queryParams: q ? { q } : {} });
  }

  protected publish(): void {
    if (this.auth.hasRole('customer')) this.router.navigate(['/customer/publish']);
    else if (this.auth.user()) this.router.navigate(['/forbidden']);
    else this.router.navigate(['/auth/login'], { queryParams: { returnUrl: '/customer/publish' } });
  }

  protected findWork(): void {
    if (this.auth.hasRole('provider')) this.router.navigate(['/provider/browse']);
    else if (this.auth.user()) this.router.navigate(['/projects']);
    else {
      this.flow.startRegistration(true);
      this.router.navigate(['/auth/register']);
    }
  }
}
