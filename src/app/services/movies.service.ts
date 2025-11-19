import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie';

export type CreateMovieDto = Pick<Movie, 'title' | 'synopsis' | 'year' | 'cover'>;
export type UpdateMovieDto = CreateMovieDto;

@Injectable({ providedIn: 'root' })
export class MoviesService {

    private api = 'http://localhost:8000/api/movies';

    constructor(private http: HttpClient) { }

    // Listar todas las películas
    index(): Observable<Movie[]> {
        return this.http.get<Movie[]>(this.api);
    }

    // Mostrar una película
    getMovie(id: number): Observable<Movie> {
        return this.http.get<Movie>(`${this.api}/${id}`);
    }

    // Crear película
    create(movie: Movie): Observable<Movie> {
        return this.http.post<Movie>(this.api, movie);
    }

    // Actualizar
    update(id: number, movie: Movie): Observable<Movie> {
        return this.http.put<Movie>(`${this.api}/${id}`, movie);
    }

    // Eliminar
    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.api}/${id}`);
    }
}