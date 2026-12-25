import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AttachmentListComponent } from './attachment-list.component';

describe('AttachmentListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttachmentListComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(AttachmentListComponent);
    fixture.componentRef.setInput('attachments', [{ name: 'file.pdf', url: 'blob:test', image: false }]);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
