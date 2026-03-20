import { Injectable, signal, inject, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, AuthResponse } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly API_URL = `${environment.apiUrl}/auth`;

  // Estado persistente con Signals
  #currentUser = signal<User | null>(null);

  // Selectores computados (ReadOnly)
  currentUser = computed(() => this.#currentUser());
  isAuthenticated = computed(() => !!this.#currentUser());

  register(userData: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/register`, userData);
  }

  login(userData: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, userData).pipe(
      tap(() => {
        // En una app real, se podría llamar a un endpoint "/me" para obtener datos del user
        // Por ahora, simulamos el seteo del estado tras login exitoso
        this.#currentUser.set({ username: userData.username });
      })
    );
  }

  logout(): void {
    this.http.post(`${this.API_URL}/logout`, {}).subscribe({
      next: () => {
        this.#currentUser.set(null);
        this.router.navigate(['/auth/login']);
      },
      error: () => this.#currentUser.set(null)
    });
  }
}
