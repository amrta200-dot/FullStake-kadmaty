import { Component, signal } from '@angular/core';

/** Picture panel beside the account forms (large screens only). */
@Component({
  selector: 'app-auth-hero',
  templateUrl: './auth-hero.component.html',
  styleUrl: './auth-hero.component.css',
})
export class AuthHeroComponent {
  protected readonly imageMissing = signal(false);
}
