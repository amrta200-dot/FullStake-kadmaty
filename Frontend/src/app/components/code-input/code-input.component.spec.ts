import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CodeInputComponent } from './code-input.component';

describe('CodeInputComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeInputComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(CodeInputComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
