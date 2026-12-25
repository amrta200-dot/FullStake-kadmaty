import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { AuthService } from '../../../services/auth.service';
import { CatalogService } from '../../../services/catalog.service';
import { ProjectsService } from '../../../services/projects.service';
import { SettingsService } from '../../../services/settings.service';
import { ToastService } from '../../../services/toast.service';
import { CURRENCIES } from '../../../shared/constants';
import { toAttachments } from '../../../shared/utils';

@Component({
  selector: 'app-create-project',
  imports: [ReactiveFormsModule, EmptyStateComponent, PageTitleComponent, ArabicValidationDirective],
  templateUrl: './create-project.component.html',
  styleUrl: './create-project.component.css',
})
export class CreateProjectComponent {
  private readonly auth = inject(AuthService);
  private readonly projects = inject(ProjectsService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  protected readonly catalog = inject(CatalogService);
  protected readonly settings = inject(SettingsService).settings;
  protected readonly currencies = CURRENCIES;

  protected readonly error = signal('');
  private files: File[] = [];

  protected readonly form = inject(FormBuilder).nonNullable.group({
    title: '',
    text: '',
    category: '',
    specialty: '',
    amount: null as number | null,
    currency: CURRENCIES[0],
    days: null as number | null,
    location: '',
  });

  protected jobs(): string[] {
    return this.catalog.categories().find((c) => c.id === this.form.controls.category.value)?.jobs ?? [];
  }

  protected chooseFiles(event: Event): void {
    this.files = Array.from((event.target as HTMLInputElement).files ?? []);
  }

  protected submit(): void {
    const user = this.auth.user();
    const value = this.form.getRawValue();
    if (!user) return;
    if (!value.title.trim() || !value.text.trim() || !value.location.trim()) {
      return this.error.set('أكمل العنوان والوصف والموقع قبل النشر.');
    }
    const project = {
      ...value,
      title: value.title.trim(),
      text: value.text.trim(),
      location: value.location.trim(),
      amount: Number(value.amount),
      days: Number(value.days),
      attachments: toAttachments(this.files),
    };
    this.projects.publish(user.id, project).subscribe((id) => {
      this.toast.show('تم نشر المشروع وفتحه لاستقبال العروض.');
      this.router.navigate(['/projects', id]);
    });
  }
}
