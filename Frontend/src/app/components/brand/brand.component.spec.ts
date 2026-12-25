import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BrandComponent } from './brand.component';

describe('BrandComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(BrandComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
