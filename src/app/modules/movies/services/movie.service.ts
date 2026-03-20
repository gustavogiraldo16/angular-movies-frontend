import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Movie, MovieCreate } from '../../../shared/models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private http = inject(HttpClient);
  private readonly API_URL = `${environment.apiUrl}/movies`;

  // Signal para almacenar la lista de películas globalmente si es necesario
  movies = signal<Movie[]>([]);

  // Obtener todas las películas
  getAll(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.API_URL).pipe(
      tap(movies => this.movies.set(movies))
    );
  }

  // Obtener una película por ID
  getById(id: string): Observable<Movie> {
    return this.http.get<Movie>(`${this.API_URL}/${id}`);
  }

  // Crear una nueva película
  create(movie: MovieCreate): Observable<Movie> {
    return this.http.post<Movie>(this.API_URL, movie).pipe(
      tap(newMovie => {
        this.movies.update(prev => [...prev, newMovie]);
      })
    );
  }

  // Actualizar parcialmente (PATCH) una película
  update(id: string, movie: Partial<MovieCreate>): Observable<Movie> {
    return this.http.patch<Movie>(`${this.API_URL}/${id}`, movie).pipe(
      tap(updatedMovie => {
        this.movies.update(prev =>
          prev.map(m => m.id === id ? updatedMovie : m)
        );
      })
    );
  }

  // Eliminar una película
  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.API_URL}/${id}`).pipe(
      tap(() => {
        this.movies.update(prev => prev.filter(m => m.id !== id));
      })
    );
  }
}
