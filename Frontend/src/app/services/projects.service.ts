import { Injectable, computed, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Project, ProjectStatus } from '../models/market.models';
import { newId } from '../shared/utils';
import { AuthService } from './auth.service';
import { MockDbService } from './mock/mock-db.service';

export type NewProject = Omit<Project, 'id' | 'owner' | 'at' | 'status' | 'accepted'>;

/** Customer projects. BACKEND TODO: load and save through ApiService. */
@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly db = inject(MockDbService);
  private readonly auth = inject(AuthService);

  readonly projects = computed(() => this.db.data().projects);
  readonly openProjects = computed(() => this.projects().filter((p) => p.status === 'open'));

  byId(id: string | undefined): Project | undefined {
    return this.projects().find((p) => p.id === id);
  }

  ownedBy(userId: string): Project[] {
    return this.projects().filter((p) => p.owner === userId);
  }

  /** Projects where this provider's offer was chosen. */
  wonBy(providerId: string): Project[] {
    const mine = this.db.data().offers.filter((o) => o.provider === providerId);
    return this.projects().filter((p) => mine.some((o) => o.id === p.accepted));
  }

  /** Open projects are public; others are visible to the people involved and admins. */
  canView(project: Project): boolean {
    const user = this.auth.user();
    return (
      project.status === 'open' ||
      user?.id === project.owner ||
      this.db.data().offers.some((o) => o.project === project.id && o.provider === user?.id) ||
      this.auth.isAdmin()
    );
  }

  publish(owner: string, project: NewProject): Observable<string> {
    const id = newId();
    this.db.update((m) => ({ projects: [{ ...project, id, owner, at: Date.now(), status: 'open' }, ...m.projects] }));
    return of(id);
  }

  changeStatus(id: string, status: ProjectStatus, acceptedOffer?: string): Observable<void> {
    this.db.update((m) => ({
      projects: m.projects.map((p) => (p.id === id ? { ...p, status, accepted: acceptedOffer ?? p.accepted } : p)),
    }));
    return of(undefined);
  }
}
