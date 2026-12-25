import { Component, DestroyRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthHeadingComponent } from '../../../components/auth-heading/auth-heading.component';
import { PasswordInputComponent } from '../../../components/password-input/password-input.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { AuthFlowService } from '../../../services/auth-flow.service';
import { AuthService } from '../../../services/auth.service';
import { CAREERS, COUNTRIES, DELIVERY_OPTIONS, OTHER_CITY, OTHER_COUNTRY } from '../../../shared/registration.data';
import { latinDigits } from '../../../shared/utils';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, AuthHeadingComponent, PasswordInputComponent, ArabicValidationDirective],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  protected readonly flow = inject(AuthFlowService);
  private readonly title = viewChild.required(AuthHeadingComponent);

  protected readonly careers = CAREERS;
  protected readonly categoryNames = Object.keys(CAREERS);
  protected readonly countries = COUNTRIES;
  protected readonly countryNames = [...Object.keys(COUNTRIES), OTHER_COUNTRY];
  protected readonly deliveryOptions = DELIVERY_OPTIONS;
  protected readonly otherCountry = OTHER_COUNTRY;
  protected readonly otherCity = OTHER_CITY;

  protected readonly error = signal('');
  protected readonly photo = signal<File | null>(this.flow.photo);
  protected readonly total = computed(() => (this.flow.role() === 'provider' ? 4 : 3));
  protected readonly steps = computed(() =>
    ['نوع الحساب', 'البيانات الشخصية', 'الموقع والصورة', 'الملف المهني'].slice(0, this.total()),
  );

  private readonly fb = inject(FormBuilder).nonNullable;
  // Start from the saved draft so going back from verification keeps the answers.
  private readonly draft = this.flow.draft;
  protected readonly form = this.fb.group({
    first: this.draft.first,
    last: this.draft.last,
    email: this.draft.email,
    phone: this.draft.phone,
    password: this.draft.password,
    confirm: this.draft.confirm,
    country: this.draft.country,
    city: this.draft.city,
    otherCity: this.draft.otherCity,
    category: this.draft.category,
    job: this.draft.job,
    bio: this.draft.bio,
    years: this.fb.control<number | null>(this.draft.years),
    skills: this.draft.skills,
    service: this.draft.service,
    delivery: this.draft.delivery,
    extra: this.draft.extra,
    portfolio: this.draft.portfolio,
  });

  constructor() {
    this.form.valueChanges.subscribe(() => this.error.set(''));
    inject(DestroyRef).onDestroy(() => this.saveDraft());
  }

  protected countryChanged(): void {
    this.form.patchValue({ city: '', otherCity: '' });
  }

  protected categoryChanged(): void {
    this.form.patchValue({ job: '', extra: '' });
  }

  protected choosePhoto(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    const isImage = !!file?.type.startsWith('image/');
    this.photo.set(isImage ? file! : null);
    this.flow.photo = this.photo();
    this.error.set(file && !isImage ? 'يرجى اختيار ملف صورة.' : '');
  }

  protected goToStep(step: number): void {
    this.error.set('');
    this.flow.step.set(step);
    afterNextRender(() => this.title().focus(), { injector: this.injector });
  }

  protected submit(): void {
    const problem = this.validateStep();
    if (problem) {
      this.error.set(problem);
      return;
    }
    if (this.flow.step() < this.total() - 1) {
      this.goToStep(this.flow.step() + 1);
      return;
    }
    this.saveDraft();
    this.flow.begin('register', this.form.controls.email.value.trim().toLowerCase());
    this.router.navigate(['/auth/verify']);
  }

  /** Checks that the browser cannot do on its own. */
  private validateStep(): string {
    const step = this.flow.step();
    if (step === 1) {
      const { first, last, phone, password, confirm, email } = this.form.getRawValue();
      const digits = latinDigits(phone).length;
      if (!first.trim() || !last.trim()) return 'أدخل اسمك الأول واسم العائلة.';
      if (digits < 7 || digits > 15 || /[^\d٠-٩۰-۹+()\s-]/.test(phone)) return 'أدخل رقم هاتف صحيحًا، ويمكنك إضافة رمز الدولة.';
      if (password !== confirm) return 'كلمتا المرور غير متطابقتين.';
      if (this.auth.emailExists(email)) {
        return 'هذا البريد مرتبط بحساب تجريبي بالفعل. يمكنك تسجيل الدخول أو استعادة كلمة المرور.';
      }
    }
    if (step === 2 && this.flow.role() === 'provider' && !this.photo()) return 'أرفق صورة شخصية لإكمال ملف مقدم الخدمة.';
    return '';
  }

  private saveDraft(): void {
    // After a finished sign-up the service is already reset; do not fill it again.
    if (this.form.controls.email.value) this.flow.draft = this.form.getRawValue();
  }
}
