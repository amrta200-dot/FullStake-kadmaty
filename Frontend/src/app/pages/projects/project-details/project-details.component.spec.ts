import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectDetailsComponent } from './project-details.component';

describe('ProjectDetailsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailsComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(ProjectDetailsComponent);
    fixture.componentRef.setInput('id', 'living');
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
