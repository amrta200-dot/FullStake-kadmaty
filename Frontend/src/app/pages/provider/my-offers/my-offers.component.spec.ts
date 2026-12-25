import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MyOffersComponent } from './my-offers.component';

describe('MyOffersComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyOffersComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(MyOffersComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
