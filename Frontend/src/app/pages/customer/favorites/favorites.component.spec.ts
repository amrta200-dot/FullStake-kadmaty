import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FavoritesComponent } from './favorites.component';

describe('FavoritesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoritesComponent],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(FavoritesComponent);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
