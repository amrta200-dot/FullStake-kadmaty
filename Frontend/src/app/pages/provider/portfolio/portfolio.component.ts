import { Component, computed, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { AuthService } from '../../../services/auth.service';
import { CatalogService } from '../../../services/catalog.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-portfolio',
  imports: [ReactiveFormsModule, PageTitleComponent, ArabicValidationDirective],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {
  private readonly auth = inject(AuthService);
  private readonly catalog = inject(CatalogService);
  private readonly toast = inject(ToastService);

  protected readonly profile = computed(() => this.catalog.providerById(this.auth.user()?.id));
  protected readonly work = new FormControl('', { nonNullable: true });

  protected add(): void {
    const profile = this.profile();
    const title = this.work.value.trim();
    if (!profile || !title) return;
    this.catalog.updateProvider(profile.id, { works: [...profile.works, title] }).subscribe(() => {
      this.work.reset();
      this.toast.show('تمت إضافة العمل.');
    });
  }

  protected remove(index: number): void {
    const profile = this.profile();
    if (!profile) return;
    this.catalog
      .updateProvider(profile.id, { works: profile.works.filter((_, i) => i !== index) })
      .subscribe(() => this.toast.show('تمت إزالة العمل.'));
  }
}
