import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { ArabicValidationDirective } from '../../../directives/arabic-validation.directive';
import { AuthService } from '../../../services/auth.service';
import { CatalogService } from '../../../services/catalog.service';
import { ToastService } from '../../../services/toast.service';
import { UsersService } from '../../../services/users.service';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, RouterLink, PageTitleComponent, ArabicValidationDirective],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  private readonly users = inject(UsersService);
  private readonly toast = inject(ToastService);
  protected readonly catalog = inject(CatalogService);

  private readonly user = inject(AuthService).user();
  /** Only providers have this second part of the profile. */
  protected readonly provider = this.catalog.providerById(this.user?.id);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: this.user?.name ?? '',
    city: this.user?.city ?? '',
    bio: this.user?.bio ?? '',
    title: this.provider?.title ?? '',
    category: this.provider?.category ?? '',
    skills: this.provider?.skills ?? '',
    price: this.provider?.price ?? 0,
  });

  protected save(): void {
    const { name, city, bio, title, category, skills, price } = this.form.getRawValue();
    if (!this.user || !name.trim()) return;
    this.users.update(this.user.id, { name: name.trim(), city: city.trim(), bio: bio.trim() }).subscribe();
    if (this.provider) {
      this.catalog
        .updateProvider(this.provider.id, { title: title.trim(), category, skills: skills.trim(), price: Number(price) })
        .subscribe();
    }
    this.toast.show('تم حفظ الملف الشخصي.');
  }
}
