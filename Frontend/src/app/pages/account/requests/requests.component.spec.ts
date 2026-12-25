import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RequestsComponent } from './requests.component';

describe('RequestsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestsComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(RequestsComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
