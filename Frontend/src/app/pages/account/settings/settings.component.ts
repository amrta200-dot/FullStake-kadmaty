import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { AuthService } from '../../../services/auth.service';
import { ToastService } from '../../../services/toast.service';
import { UsersService } from '../../../services/users.service';

@Component({
  selector: 'app-settings',
  imports: [ReactiveFormsModule, PageTitleComponent],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css',
})
export class SettingsComponent {
  private readonly users = inject(UsersService);
  private readonly toast = inject(ToastService);
  private readonly user = inject(AuthService).user();

  protected readonly notices = new FormControl(this.user?.notices ?? true, { nonNullable: true });

  protected save(): void {
    if (!this.user) return;
    this.users.update(this.user.id, { notices: this.notices.value }).subscribe(() => this.toast.show('تم حفظ التفضيلات.'));
  }
}
