import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AdminServicesComponent } from './admin-services.component';

describe('AdminServicesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminServicesComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(AdminServicesComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
