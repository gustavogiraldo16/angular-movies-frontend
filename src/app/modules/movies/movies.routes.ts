import { Routes } from '@angular/router';
import { MovieFormComponent } from './pages/movie-form/movie-form.component';

export const MOVIES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/movie-list/movie-list.component').then(c => c.MovieListComponent)
  },
  { path: 'new', component: MovieFormComponent },
  { path: 'edit/:id', component: MovieFormComponent }
];
