import { Routes } from '@angular/router';
import { MoviesComponent } from './pages/movies/movies';
import { MovieComponent } from './pages/movie/movie';
import { MovieNewComponent } from './pages/movie-new/movie-new';
import { MovieEditComponent } from './pages/movie-edit/movie-edit';
import { HomeComponent } from './pages/home/home';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'movies', component: MoviesComponent },
    { path: 'movies/new', component: MovieNewComponent },
    { path: 'movies/:id/edit', component: MovieEditComponent },
    { path: 'movies/:id', component: MovieComponent },
    { path: '**', redirectTo: '' }
];