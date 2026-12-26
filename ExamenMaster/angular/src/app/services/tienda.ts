import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Tienda {
  id: number;
  sucursal: string;
  direccion: string;
}

@Injectable({
  providedIn: 'root',
})
export class TiendaService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/tiendas`;

  getList() {
    return this.http.get<Tienda[]>(this.url);
  }

  get(id: number) {
    return this.http.get<Tienda>(`${this.url}/${id}`);
  }

  create(tienda: Tienda) {
    return this.http.post<Tienda>(this.url, tienda);
  }

  update(id: number, tienda: Tienda) {
    return this.http.put<Tienda>(`${this.url}/${id}`, tienda);
  }

  delete(id: number) {
    return this.http.delete<boolean>(`${this.url}/${id}`);
  }
}
