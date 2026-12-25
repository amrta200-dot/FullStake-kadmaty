import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { DataTableComponent } from './data-table.component';

describe('DataTableComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTableComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(DataTableComponent);
    fixture.componentRef.setInput('caption', 'جدول');
    fixture.componentRef.setInput('headers', ['الاسم']);
    fixture.componentRef.setInput('rowCount', 0);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
