import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface ArticuloTiendaDto {
  tiendaId: number;
  sucursal?: string;
  stock: number;
  fecha?: string;
}

export interface ArticuloDto {
  id: number;
  codigo: string;
  descripcion: string;
  precio: number;
  imagen: string;
  stock?: number;
  tiendas: ArticuloTiendaDto[];
}

@Injectable({
  providedIn: 'root',
})
export class ArticuloService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/articulos`;

  getList() {
    return this.http.get<ArticuloDto[]>(this.url);
  }

  create(articulo: ArticuloDto) {
    return this.http.post<ArticuloDto>(this.url, articulo);
  }

  update(id: number, articulo: ArticuloDto) {
    return this.http.put<ArticuloDto>(`${this.url}/${id}`, articulo);
  }

  delete(id: number) {
    return this.http.delete<boolean>(`${this.url}/${id}`);
  }
}
