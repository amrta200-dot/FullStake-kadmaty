import { Component, inject } from '@angular/core';

import { AdminTitleComponent } from '../../../components/admin-title/admin-title.component';
import { DataTableComponent } from '../../../components/data-table/data-table.component';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { ReviewsService } from '../../../services/reviews.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-reports',
  imports: [AdminTitleComponent, ArNumberPipe, DataTableComponent],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css',
})
export class ReportsComponent {
  protected readonly reviews = inject(ReviewsService);
  private readonly toast = inject(ToastService);

  protected closeReport(id: string): void {
    this.reviews.setReported(id, false).subscribe(() => this.toast.show('تم إغلاق البلاغ.'));
  }

  protected remove(id: string): void {
    this.reviews.remove(id).subscribe(() => this.toast.show('تمت إزالة التقييم.'));
  }
}
