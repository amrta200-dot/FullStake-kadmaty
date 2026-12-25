import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AdminOffersComponent } from './admin-offers.component';

describe('AdminOffersComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminOffersComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(AdminOffersComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
