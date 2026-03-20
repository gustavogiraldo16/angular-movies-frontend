export interface Movie {
  id: string; // BINARY(16) convertido a string/UUID
  title: string;
  year: number;
  director: string;
  duration: number;
  poster?: string;
  rate?: number;
  genre: string[]; // Manejado como JSON en el backend
}

export type MovieCreate = Omit<Movie, 'id'>;
