import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { AdminTitleComponent } from '../../../components/admin-title/admin-title.component';
import { DataTableComponent } from '../../../components/data-table/data-table.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { Category } from '../../../models/market.models';
import { CatalogService } from '../../../services/catalog.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-categories',
  imports: [ReactiveFormsModule, AdminTitleComponent, DataTableComponent, ArabicValidationDirective],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent {
  protected readonly catalog = inject(CatalogService);
  private readonly toast = inject(ToastService);

  /** The category being edited, or null when adding a new one. */
  protected readonly editing = signal<Category | null>(null);
  protected readonly error = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group({ name: '', jobs: '' });

  protected edit(category: Category | null): void {
    this.editing.set(category);
    this.error.set('');
    this.form.reset({ name: category?.name ?? '', jobs: category?.jobs.join('، ') ?? '' });
  }

  protected save(): void {
    const { name, jobs } = this.form.getRawValue();
    const list = jobs.split(/[,،]/).map((job) => job.trim()).filter(Boolean);
    if (!name.trim() || !list.length) return this.error.set('أدخل اسم القسم وتخصصًا واحدًا على الأقل.');

    this.catalog.saveCategory(this.editing()?.id ?? null, name.trim(), list).subscribe({
      next: () => {
        this.edit(null);
        this.toast.show('تم حفظ القسم والتخصصات.');
      },
      error: (error: Error) => this.error.set(error.message),
    });
  }
}
