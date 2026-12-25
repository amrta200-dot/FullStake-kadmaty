import { Component, computed, inject, input } from '@angular/core';

import { AuthService } from '../../services/auth.service';
import { PageTitleComponent } from '../page-title/page-title.component';

/** Heading shared by every admin and owner page. */
@Component({
  selector: 'app-admin-title',
  imports: [PageTitleComponent],
  templateUrl: './admin-title.component.html',
  styleUrl: './admin-title.component.css',
})
export class AdminTitleComponent {
  readonly heading = input.required<string>();

  private readonly auth = inject(AuthService);
  protected readonly badge = computed(() =>
    this.auth.user()?.role === 'owner' ? 'مركز تحكم المالك' : 'مساحة إدارة المنصة',
  );
}
