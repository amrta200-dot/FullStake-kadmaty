import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AuthSuccessComponent } from './auth-success.component';

describe('AuthSuccessComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthSuccessComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(AuthSuccessComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
