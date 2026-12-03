import { EMPTY } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { MovieService } from '../../services/movie.service';
import { MovieDetailsComponent } from './movie-details.component';

describe('MovieDetailsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieDetailsComponent],
      providers: [
        { provide: ActivatedRoute, useValue: { params: EMPTY } },
        { provide: MovieService, useValue: {} },
      ],
    }).compileComponents();
  });

  it('loads a YouTube player only after its preview is activated', () => {
    const fixture = TestBed.createComponent(MovieDetailsComponent);
    const component = fixture.componentInstance;
    component.loading = false;
    component.movie = {
      title: 'Test Movie',
      original_title: 'Test Movie',
      original_language: 'en',
      release_date: '2025-01-01',
      genre_ids: [],
    };
    component.filteredVideos = [{ key: 'clip123', name: 'Test clip' }];
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('iframe')).toBeNull();
    expect(fixture.nativeElement.querySelector('.video-preview')).toBeTruthy();

    fixture.nativeElement.querySelector('.video-preview').click();
    fixture.detectChanges();

    const iframe = fixture.nativeElement.querySelector('iframe');
    expect(iframe).toBeTruthy();
    expect(iframe.getAttribute('loading')).toBe('lazy');
  });
});
