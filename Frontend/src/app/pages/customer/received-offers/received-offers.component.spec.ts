import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ReceivedOffersComponent } from './received-offers.component';

describe('ReceivedOffersComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReceivedOffersComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(ReceivedOffersComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
