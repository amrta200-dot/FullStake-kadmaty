import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { createDemoMarket } from '../../services/mock/mock-data';
import { OfferListComponent } from './offer-list.component';

describe('OfferListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferListComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(OfferListComponent);
    fixture.componentRef.setInput('offers', createDemoMarket().offers);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
