import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PlatformSettingsComponent } from './platform-settings.component';

describe('PlatformSettingsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlatformSettingsComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(PlatformSettingsComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
