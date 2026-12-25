import { Injectable, computed, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Attachment, Thread } from '../models/market.models';
import { newId } from '../shared/utils';
import { AuthService } from './auth.service';
import { MockDbService } from './mock/mock-db.service';
import { ToastService } from './toast.service';

/**
 * Conversations between a customer and a provider.
 * BACKEND TODO: use ApiService (and your real-time channel if the backend has one).
 */
@Injectable({ providedIn: 'root' })
export class MessagesService {
  private readonly db = inject(MockDbService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  /** Threads of the signed-in user. */
  readonly myThreads = computed(() => {
    const userId = this.auth.user()?.id;
    return userId ? this.db.data().threads.filter((t) => t.members.includes(userId)) : [];
  });

  readonly unreadTotal = computed(() => this.myThreads().reduce((sum, t) => sum + this.unreadCount(t), 0));

  unreadCount(thread: Thread): number {
    const userId = this.auth.user()?.id ?? '';
    return thread.messages.filter((m) => m.from !== userId && m.at > (thread.seen[userId] ?? 0)).length;
  }

  /** Opens the conversation with this person, creating it if needed. */
  startChat(peerId: string): void {
    const user = this.auth.user();
    if (!user || !this.auth.hasRole('customer', 'provider') || user.id === peerId) return;

    const peer = this.db.data().people.find(
      (p) => p.id === peerId && p.role !== user.role && ['customer', 'provider'].includes(p.role) && !p.paused,
    );
    if (!peer) {
      this.toast.show('هذا الحساب غير متاح للمراسلة.');
      return;
    }

    let thread = this.myThreads().find((t) => t.members.includes(peerId));
    if (!thread) {
      thread = { id: newId(), members: [user.id, peerId], messages: [], seen: {} };
      const created = thread;
      this.db.update((m) => ({ threads: [...m.threads, created] }));
    }
    this.router.navigate([this.auth.homePath(), 'messages', thread.id]);
  }

  send(threadId: string, text: string, attachment?: Attachment): void {
    const user = this.auth.user();
    if (!user) return;
    const message = { id: newId(), from: user.id, text, at: Date.now(), attachment };
    this.db.update((m) => ({
      threads: m.threads.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, message] } : t)),
    }));
  }

  markSeen(threadId: string): void {
    const userId = this.auth.user()?.id;
    const thread = this.myThreads().find((t) => t.id === threadId);
    const last = thread?.messages.at(-1)?.at ?? 0;
    if (!userId || !thread || (thread.seen[userId] ?? 0) >= last) return;
    this.db.update((m) => ({
      threads: m.threads.map((t) => (t.id === threadId ? { ...t, seen: { ...t.seen, [userId]: last } } : t)),
    }));
  }
}
