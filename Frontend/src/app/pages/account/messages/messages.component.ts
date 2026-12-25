import { Component, ElementRef, afterRenderEffect, computed, effect, inject, input, signal, untracked, viewChild } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AttachmentListComponent } from '../../../components/attachment-list/attachment-list.component';
import { AvatarComponent } from '../../../components/avatar/avatar.component';
import { EmptyStateComponent } from '../../../components/empty-state/empty-state.component';
import { PageTitleComponent } from '../../../components/page-title/page-title.component';
import { Thread } from '../../../models/market.models';
import { ArDatePipe } from '../../../pipes/ar-date.pipe';
import { ArNumberPipe } from '../../../pipes/ar-number.pipe';
import { AuthService } from '../../../services/auth.service';
import { MessagesService } from '../../../services/messages.service';
import { UsersService } from '../../../services/users.service';
import { toAttachments } from '../../../shared/utils';

@Component({
  selector: 'app-messages',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    ArDatePipe,
    ArNumberPipe,
    AttachmentListComponent,
    AvatarComponent,
    EmptyStateComponent,
    PageTitleComponent,
  ],
  templateUrl: './messages.component.html',
  styleUrl: './messages.component.css',
})
export class MessagesComponent {
  /** Route parameter; empty on the list page. */
  readonly threadId = input<string>();

  protected readonly auth = inject(AuthService);
  protected readonly messages = inject(MessagesService);
  private readonly users = inject(UsersService);
  private readonly log = viewChild<ElementRef<HTMLDivElement>>('log');

  protected readonly text = new FormControl('', { nonNullable: true });
  protected readonly file = signal<File | null>(null);
  protected readonly thread = computed(() => this.messages.myThreads().find((t) => t.id === this.threadId()));
  protected readonly other = computed(() => {
    const thread = this.thread();
    return thread ? this.peerOf(thread) : undefined;
  });

  constructor() {
    // Clear the draft when switching conversation.
    effect(() => {
      this.threadId();
      untracked(() => {
        this.text.reset();
        this.file.set(null);
      });
    });
    // Mark messages as read and scroll to the newest one.
    afterRenderEffect(() => {
      const thread = this.thread();
      const log = this.log()?.nativeElement;
      if (!thread) return;
      if (log) log.scrollTop = log.scrollHeight;
      untracked(() => this.messages.markSeen(thread.id));
    });
  }

  protected peerOf(thread: Thread) {
    return this.users.byId(thread.members.find((id) => id !== this.auth.user()?.id));
  }

  protected chooseFile(event: Event): void {
    this.file.set((event.target as HTMLInputElement).files?.[0] ?? null);
  }

  protected send(fileInput: HTMLInputElement): void {
    const thread = this.thread();
    const text = this.text.value.trim();
    const file = this.file();
    const attachment = file ? toAttachments([file])[0] : undefined;
    if (!thread || (!text && !attachment)) return;
    this.messages.send(thread.id, text, attachment);
    this.text.reset();
    this.file.set(null);
    fileInput.value = '';
  }
}
