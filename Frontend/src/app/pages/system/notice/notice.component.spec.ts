import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NoticeComponent } from './notice.component';

describe('NoticeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoticeComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(NoticeComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
