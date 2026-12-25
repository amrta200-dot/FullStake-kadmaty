import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { AdminTitleComponent } from '../../../components/admin-title/admin-title.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { SettingsService } from '../../../services/settings.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-platform-settings',
  imports: [ReactiveFormsModule, AdminTitleComponent, ArabicValidationDirective],
  templateUrl: './platform-settings.component.html',
  styleUrl: './platform-settings.component.css',
})
export class PlatformSettingsComponent {
  private readonly service = inject(SettingsService);
  private readonly toast = inject(ToastService);

  protected readonly error = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group({ ...this.service.settings() });

  protected save(): void {
    const value = this.form.getRawValue();
    if (!value.name.trim()) return this.error.set('اسم المنصة مطلوب.');
    this.service.save({ ...value, name: value.name.trim() }).subscribe(() => {
      this.error.set('');
      this.toast.show('تم حفظ إعدادات المنصة.');
    });
  }
}
