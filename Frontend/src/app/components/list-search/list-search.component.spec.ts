import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ListSearchComponent } from './list-search.component';

describe('ListSearchComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSearchComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(ListSearchComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
