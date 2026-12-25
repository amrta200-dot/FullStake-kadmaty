import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { createDemoMarket } from '../../services/mock/mock-data';
import { ProjectListComponent } from './project-list.component';

describe('ProjectListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectListComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(ProjectListComponent);
    fixture.componentRef.setInput('projects', createDemoMarket().projects);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
