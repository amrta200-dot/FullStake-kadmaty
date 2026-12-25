import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AuthHeroComponent } from './auth-hero.component';

describe('AuthHeroComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthHeroComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(AuthHeroComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
