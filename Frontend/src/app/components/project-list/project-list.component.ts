import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Project } from '../../models/market.models';
import { ArDatePipe } from '../../pipes/ar-date.pipe';
import { ArNumberPipe } from '../../pipes/ar-number.pipe';
import { CatalogService } from '../../services/catalog.service';
import { STATUS_LABELS } from '../../shared/constants';
import { EmptyStateComponent } from '../empty-state/empty-state.component';

@Component({
  selector: 'app-project-list',
  imports: [RouterLink, ArDatePipe, ArNumberPipe, EmptyStateComponent],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css',
})
export class ProjectListComponent {
  readonly projects = input.required<Project[]>();

  protected readonly catalog = inject(CatalogService);
  protected readonly statusLabels = STATUS_LABELS;
}
