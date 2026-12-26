import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../environments/environment';

export interface LoginResponse {
  token: string;
  expiration: string;
  rol: string;
  cliente: {
    id: number;
    nombre: string;
    apellidos: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  login(correoElectronico: string, password: string) {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { correoElectronico, password })
      .pipe(
        tap((response) => {
          sessionStorage.setItem('token', response.token);
          sessionStorage.setItem('rol', response.rol);
          sessionStorage.setItem('clienteId', response.cliente.id.toString());
          sessionStorage.setItem('nombre', response.cliente.nombre);
          sessionStorage.setItem('expiration', response.expiration);
        }),
      );
  }

  get token(): string | null {
    const expiration = sessionStorage.getItem('expiration');

    if (!expiration || Date.parse(expiration) <= Date.now()) {
      return null;
    }

    return sessionStorage.getItem('token');
  }

  get rol(): string | null {
    return sessionStorage.getItem('rol');
  }

  get isAuthenticated(): boolean {
    return !!this.token;
  }

  logout(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('rol');
    sessionStorage.removeItem('clienteId');
    sessionStorage.removeItem('nombre');
    sessionStorage.removeItem('expiration');
  }
}
