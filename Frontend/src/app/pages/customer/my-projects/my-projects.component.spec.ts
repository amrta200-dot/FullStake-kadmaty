import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MyProjectsComponent } from './my-projects.component';

describe('MyProjectsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyProjectsComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(MyProjectsComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
