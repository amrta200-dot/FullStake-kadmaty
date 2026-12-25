import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { createDemoMarket } from '../../../services/mock/mock-data';
import { ProviderProfileComponent } from './provider-profile.component';

describe('ProviderProfileComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProviderProfileComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(ProviderProfileComponent);
    fixture.componentRef.setInput('id', createDemoMarket().providers[0].id);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
