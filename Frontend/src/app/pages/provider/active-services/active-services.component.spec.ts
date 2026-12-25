import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ActiveServicesComponent } from './active-services.component';

describe('ActiveServicesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActiveServicesComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(ActiveServicesComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
