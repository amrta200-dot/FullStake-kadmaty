import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AdminTitleComponent } from './admin-title.component';

describe('AdminTitleComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminTitleComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(AdminTitleComponent);
    fixture.componentRef.setInput('heading', 'المستخدمون');
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
