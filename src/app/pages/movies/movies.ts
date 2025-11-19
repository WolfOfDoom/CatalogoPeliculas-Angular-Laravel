import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './movies.html',  // ← el archivo debe llamarse movies.html
})
export class MoviesComponent implements OnInit {
  movies: Movie[] = [];
  loading = true;
  error = '';

  fallbackCover = 'https://m.media-amazon.com/images/M/MV5BYTFmNTFlOTAtNzEyNi00MWU2LTg3MGEtYjA2NWY3MDliNjlkXkEyXkFqcGc@._V1_.jpg';

  normalizeCover(src?: string | null): string {
    if (!src) return this.fallbackCover;
    try {
      const u = new URL(src);
      return (u.protocol === 'http:' || u.protocol === 'https:') ? src : this.fallbackCover;
    } catch {
      return this.fallbackCover;
    }
  }

  onImgError(ev: Event): void {
    const img = ev.target as HTMLImageElement;
    img.src = this.fallbackCover;
  }


  constructor(private moviesSvc: MoviesService) { }

  ngOnInit(): void {
    this.moviesSvc.index().subscribe({
      next: (list: Movie[]) => { this.movies = list; }, // ← tipado, adiós TS7006
      error: (err) => { console.error(err); this.error = 'No se pudo cargar el catálogo.'; },
      complete: () => { this.loading = false; }
    });
  }
}
