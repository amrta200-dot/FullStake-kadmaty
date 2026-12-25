import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { AdminTitleComponent } from '../../../components/admin-title/admin-title.component';
import { DataTableComponent } from '../../../components/data-table/data-table.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { Permission, Person } from '../../../models/market.models';
import { ToastService } from '../../../services/toast.service';
import { UsersService } from '../../../services/users.service';
import { ALL_PERMISSIONS, PERMISSION_LABELS } from '../../../shared/constants';

/** Owner only: admin accounts and their permissions. */
@Component({
  selector: 'app-admins',
  imports: [ReactiveFormsModule, AdminTitleComponent, DataTableComponent, ArabicValidationDirective],
  templateUrl: './admins.component.html',
  styleUrl: './admins.component.css',
})
export class AdminsComponent {
  private readonly users = inject(UsersService);
  private readonly toast = inject(ToastService);
  protected readonly permissions = ALL_PERMISSIONS;
  protected readonly labels = PERMISSION_LABELS;

  protected readonly admins = computed(() => this.users.people().filter((p) => p.role === 'admin'));
  protected readonly editing = signal<Person | null>(null);
  protected readonly selected = signal<Permission[]>([]);
  protected readonly error = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group({ name: '', email: '' });

  protected describe(admin: Person): string {
    return admin.permissions?.map((p) => PERMISSION_LABELS[p]).join('، ') || 'لا توجد صلاحيات إضافية';
  }

  protected edit(admin: Person | null): void {
    this.editing.set(admin);
    this.selected.set([...(admin?.permissions ?? [])]);
    this.error.set('');
    this.form.reset();
  }

  protected toggle(permission: Permission): void {
    this.selected.update((list) =>
      list.includes(permission) ? list.filter((p) => p !== permission) : [...list, permission],
    );
  }

  protected save(): void {
    const admin = this.editing();
    const { name, email } = this.form.getRawValue();
    const request = admin
      ? this.users.update(admin.id, { permissions: this.selected() })
      : this.users.addAdmin(name, email, this.selected());

    request.subscribe({
      next: () => {
        this.edit(null);
        this.toast.show(admin ? 'تم تحديث صلاحيات المدير.' : 'تم إنشاء مدير تجريبي.');
      },
      error: (error: Error) => this.error.set(error.message),
    });
  }
}
