import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { createDemoMarket } from '../../services/mock/mock-data';
import { ProviderCardComponent } from './provider-card.component';

describe('ProviderCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProviderCardComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(ProviderCardComponent);
    fixture.componentRef.setInput('provider', createDemoMarket().providers[0]);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
