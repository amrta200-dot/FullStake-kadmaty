import { Component, computed, input } from '@angular/core';

/** First letter of a name on a coloured tile. */
@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.css',
})
export class AvatarComponent {
  readonly name = input('');
  readonly index = input(0);
  protected readonly letter = computed(() => this.name().trim().slice(0, 1) || 'خ');
}
