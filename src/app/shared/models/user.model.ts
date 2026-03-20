export interface User {
  id?: string;
  username: string;
  password?: string; // Añadimos esta línea
}

export interface AuthResponse {
  message: string;
  user?: User;
}
