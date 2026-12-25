import { Component, ElementRef, input, model, viewChildren } from '@angular/core';

import { latinDigits } from '../../shared/utils';

export const emptyCode = (): string[] => Array<string>(6).fill('');

/** Six boxes for the verification code. */
@Component({
  selector: 'app-code-input',
  templateUrl: './code-input.component.html',
  styleUrl: './code-input.component.css',
})
export class CodeInputComponent {
  readonly digits = model<string[]>(emptyCode());
  readonly invalid = input(false);
  private readonly boxes = viewChildren<ElementRef<HTMLInputElement>>('box');

  protected write(index: number, text: string): void {
    const value = latinDigits(text);
    const start = value.length === 6 ? 0 : index;
    const next = [...this.digits()];
    if (!value) next[index] = '';
    else value.slice(0, 6 - start).split('').forEach((digit, i) => (next[start + i] = digit));
    this.digits.set(next);
    // Keep the box in step even when the typed character was not a digit.
    this.boxes()[index].nativeElement.value = next[index];
    if (value) this.focus(Math.min(5, start + value.length));
  }

  protected onPaste(index: number, event: ClipboardEvent): void {
    event.preventDefault();
    this.write(index, event.clipboardData?.getData('text') ?? '');
  }

  protected onKey(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.digits()[index] && index > 0) this.focus(index - 1);
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      this.focus(index - 1);
    }
    if (event.key === 'ArrowRight' && index < 5) {
      event.preventDefault();
      this.focus(index + 1);
    }
  }

  private focus(index: number): void {
    this.boxes()[index]?.nativeElement.focus();
  }
}
