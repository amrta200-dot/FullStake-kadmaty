import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { StatsGridComponent } from './stats-grid.component';

describe('StatsGridComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsGridComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(StatsGridComponent);
    fixture.componentRef.setInput('items', [{ label: 'مشاريعي', value: 1 }]);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
