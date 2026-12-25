import { Component, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

/** Required password field with a show/hide button. */
@Component({
  selector: 'app-password-input',
  imports: [ReactiveFormsModule],
  templateUrl: './password-input.component.html',
  styleUrl: './password-input.component.css',
})
export class PasswordInputComponent {
  readonly control = input.required<FormControl<string>>();
  readonly label = input.required<string>();
  readonly autocomplete = input('new-password');
  readonly placeholder = input('');
  readonly minLength = input<number | null>(null);
  readonly lockIcon = input(false);

  protected readonly visible = signal(false);
}
