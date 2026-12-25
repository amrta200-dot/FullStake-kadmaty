import { DestroyRef, Directive, ElementRef, OnInit, inject } from '@angular/core';

type FormControlElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/**
 * Keeps the browser's validation bubbles, with Arabic messages.
 * Use on a form together with `ngNativeValidate`.
 */
@Directive({ selector: 'form[appArabicValidation]' })
export class ArabicValidationDirective implements OnInit {
  private readonly form = inject<ElementRef<HTMLFormElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    // `invalid` does not bubble, so listen during the capture phase.
    const onInvalid = (event: Event) => this.setMessage(event.target as FormControlElement);
    const clear = (event: Event) => (event.target as FormControlElement).setCustomValidity?.('');

    this.form.addEventListener('invalid', onInvalid, true);
    this.form.addEventListener('input', clear);
    this.form.addEventListener('change', clear);
    this.destroyRef.onDestroy(() => {
      this.form.removeEventListener('invalid', onInvalid, true);
      this.form.removeEventListener('input', clear);
      this.form.removeEventListener('change', clear);
    });
  }

  private setMessage(field: FormControlElement): void {
    const { validity } = field;
    if (validity.valueMissing) field.setCustomValidity('يرجى إكمال هذا الحقل.');
    else if (validity.typeMismatch) field.setCustomValidity('يرجى إدخال قيمة صحيحة.');
    else if (validity.tooShort) field.setCustomValidity(`استخدم ${(field as HTMLInputElement).minLength} أحرف على الأقل.`);
    else if (validity.rangeUnderflow || validity.rangeOverflow) field.setCustomValidity('أدخل رقمًا ضمن النطاق المطلوب.');
  }
}
