import { Component, OnInit, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './movie-form.component.html',
  styleUrl: './movie-form.component.scss'
})
export class MovieFormComponent implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private movieService = inject(MovieService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEditMode = signal(false);
  movieId = signal<string | null>(null);

  movieForm = this.fb.group({
    title: ['', [Validators.required]],
    year: [new Date().getFullYear(), [Validators.required, Validators.min(1888)]],
    director: ['', [Validators.required]],
    duration: [0, [Validators.required, Validators.min(1)]],
    poster: ['', [Validators.pattern('https?://.+')]],
    rate: [0, [Validators.min(0), Validators.max(10)]],
    genre: [''] // En una app real, podrías usar un FormArray para los géneros
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.movieId.set(id);
      this.loadMovieData(id);
    }
  }

  loadMovieData(id: string): void {
    this.movieService.getById(id).subscribe(movie => {
      this.movieForm.patchValue({
        ...movie,
        genre: movie.genre.join(', ') // Convertimos array a string para el input
      });
    });
  }

  onSubmit(): void {
    if (this.movieForm.invalid) return;

    const rawValue = this.movieForm.getRawValue();
    const movieData = {
      ...rawValue,
      genre: rawValue.genre.split(',').map(g => g.trim()).filter(g => g !== '')
    };

    if (this.isEditMode()) {
      this.movieService.update(this.movieId()!, movieData).subscribe(() => this.navigateBack());
    } else {
      this.movieService.create(movieData).subscribe(() => this.navigateBack());
    }
  }

  private navigateBack(): void {
    this.router.navigate(['/movies']);
  }
}
