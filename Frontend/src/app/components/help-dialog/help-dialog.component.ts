import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';

import { Person } from '../../models/market.models';
import { AuthService } from '../../services/auth.service';
import { ROLE_LABELS } from '../../shared/constants';

/** Explains the preview and lets you pick a demo account. */
@Component({
  selector: 'app-help-dialog',
  templateUrl: './help-dialog.component.html',
  styleUrl: './help-dialog.component.css',
})
export class HelpDialogComponent {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly router = inject(Router);
  protected readonly accounts = inject(AuthService).demoAccounts;
  protected readonly roleLabels = ROLE_LABELS;

  open(): void {
    this.dialog().nativeElement.showModal();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }

  protected useAccount(person: Person): void {
    this.close();
    // The login page reads `demo` and fills the form.
    this.router.navigate(['/auth/login'], { queryParams: { demo: person.id } });
  }
}
