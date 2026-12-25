import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PageTitleComponent } from './page-title.component';

describe('PageTitleComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageTitleComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(PageTitleComponent);
    fixture.componentRef.setInput('heading', 'عنوان');
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
