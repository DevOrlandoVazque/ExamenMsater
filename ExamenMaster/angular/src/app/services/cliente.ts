import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface ClienteArticuloDto {
  articuloId: number;
  codigo: string;
  descripcion: string;
  tiendaId: number;
  sucursal: string;
  fecha: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
}

export interface ClienteInput {
  nombre: string;
  apellidos: string;
  direccion: string;
  correoElectronico: string;
}

export interface ClienteDto extends ClienteInput {
  id: number;
  articulos: ClienteArticuloDto[];
}

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/clientes`;

  getList() {
    return this.http.get<ClienteDto[]>(this.url);
  }

  get(id: number) {
    return this.http.get<ClienteDto>(`${this.url}/${id}`);
  }

  create(cliente: ClienteInput & { password: string }) {
    return this.http.post<ClienteDto>(this.url, cliente);
  }

  update(id: number, cliente: ClienteInput) {
    return this.http.put<ClienteDto>(`${this.url}/${id}`, cliente);
  }

  delete(id: number) {
    return this.http.delete<boolean>(`${this.url}/${id}`);
  }
}
