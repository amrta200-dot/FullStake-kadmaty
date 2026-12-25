import { Component, ElementRef, input, viewChild } from '@angular/core';

/** Badge, big title and description above each account form. */
@Component({
  selector: 'app-auth-heading',
  templateUrl: './auth-heading.component.html',
  styleUrl: './auth-heading.component.css',
})
export class AuthHeadingComponent {
  readonly badge = input.required<string>();
  readonly icon = input.required<string>();
  readonly heading = input.required<string>();
  readonly description = input.required<string>();

  private readonly title = viewChild.required<ElementRef<HTMLHeadingElement>>('title');

  focus(): void {
    this.title().nativeElement.focus();
  }
}
