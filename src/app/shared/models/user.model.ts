export interface User {
  id?: string;
  username: string;
}

export interface AuthResponse {
  message: string;
  user?: User; // Opcional, dependiendo de si tu backend devuelve el objeto user
}
