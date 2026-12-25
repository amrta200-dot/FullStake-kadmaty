import { Component, ElementRef, signal, viewChild } from '@angular/core';

/** Use: confirmDialog.open('question?', () => doIt()) */
@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
})
export class ConfirmDialogComponent {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly question = signal('');
  private action: () => void = () => {};

  open(question: string, action: () => void): void {
    this.question.set(question);
    this.action = action;
    this.dialog().nativeElement.showModal();
  }

  protected confirm(): void {
    this.action();
    this.close();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }
}
