import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { VerifyCodeComponent } from './verify-code.component';

describe('VerifyCodeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerifyCodeComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(VerifyCodeComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
