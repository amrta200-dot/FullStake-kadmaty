import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { LoadingBarComponent } from './loading-bar.component';

describe('LoadingBarComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadingBarComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(LoadingBarComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
