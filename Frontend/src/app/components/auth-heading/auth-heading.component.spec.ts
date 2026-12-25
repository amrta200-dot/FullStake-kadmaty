import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AuthHeadingComponent } from './auth-heading.component';

describe('AuthHeadingComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthHeadingComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(AuthHeadingComponent);
    fixture.componentRef.setInput('badge', 'x');
    fixture.componentRef.setInput('icon', 'fa-lock');
    fixture.componentRef.setInput('heading', 'x');
    fixture.componentRef.setInput('description', 'x');
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
