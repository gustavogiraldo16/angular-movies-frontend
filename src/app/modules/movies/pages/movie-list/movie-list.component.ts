import { Component, OnInit, inject, signal } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../../../shared/models/movie.model';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.scss'
})
export class MovieListComponent implements OnInit {
  private movieService = inject(MovieService);

  // Usamos el signal del servicio para que la UI sea reactiva a cambios (delete/create)
  movies = this.movieService.movies;
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    this.movieService.getAll().subscribe({
      next: () => this.isLoading.set(false),
      error: () => this.isLoading.set(false)
    });
  }

  onDelete(id: string): void {
    if (confirm('¿Estás seguro de eliminar esta película?')) {
      this.movieService.delete(id).subscribe();
    }
  }
}
