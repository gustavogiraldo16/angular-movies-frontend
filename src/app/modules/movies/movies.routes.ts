import { Routes } from '@angular/router';

export const MOVIES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/movie-list/movie-list.component').then(c => c.MovieListComponent)
  }
];
