import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CreateProjectComponent } from './create-project.component';

describe('CreateProjectComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateProjectComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(CreateProjectComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
