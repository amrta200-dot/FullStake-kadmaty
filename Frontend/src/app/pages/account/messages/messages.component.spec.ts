import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MessagesComponent } from './messages.component';

describe('MessagesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessagesComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(MessagesComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
