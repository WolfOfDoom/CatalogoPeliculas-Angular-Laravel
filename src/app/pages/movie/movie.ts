// src/app/pages/movie/movie.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movie.html'
})
export class MovieComponent implements OnInit {
  movie: Movie | null = null;
  loading = true;
  error = '';

  fallbackCover = 'assets/placeholder-poster.svg';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: MoviesService
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);
    if (Number.isNaN(id)) {
      this.router.navigate(['/movies']);
      return;
    }

    this.svc.getMovie(id).subscribe({
      next: (m) => {
        this.movie = m;
        this.loading = false;
      },
      error: (e) => {
        console.error(e);
        this.error = 'No se pudo cargar la película.';
        this.loading = false;
      }
    });
  }

  normalizeCover(url?: string | null): string {
    if (!url) return this.fallbackCover;
    try {
      const u = new URL(url);
      if (u.protocol === 'http:' || u.protocol === 'https:') return url;
      return this.fallbackCover;
    } catch {
      return this.fallbackCover;
    }
  }

  onImgError(ev: Event): void {
    (ev.target as HTMLImageElement).src = this.fallbackCover;
  }

  onDelete(): void {
    if (!this.movie) return;

    const ok = confirm(`¿Deseas eliminar la película "${this.movie.title}"?`);
    if (!ok) return;

    this.svc.delete(this.movie.id).subscribe({
      next: () => this.router.navigate(['/movies']),
      error: (e) => {
        console.error(e);
        this.error = 'No se pudo eliminar la película.';
      }
    });
  }
}
