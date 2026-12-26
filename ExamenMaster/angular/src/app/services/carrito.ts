import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { ArticuloDto, ArticuloTiendaDto } from './articulo';

export interface CarritoItem {
  articuloId: number;
  tiendaId: number;
  descripcion: string;
  sucursal: string;
  precio: number;
  cantidad: number;
  stock: number;
}

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  private http = inject(HttpClient);

  items = signal<CarritoItem[]>([]);

  total = computed(() =>
    this.items().reduce((total, item) => total + item.precio * item.cantidad, 0),
  );

  cantidad = computed(() => this.items().reduce((total, item) => total + item.cantidad, 0));

  agregar(articulo: ArticuloDto, tienda: ArticuloTiendaDto): void {
    const items = [...this.items()];

    const existente = items.find(
      (x) => x.articuloId === articulo.id && x.tiendaId === tienda.tiendaId,
    );

    if (tienda.stock <= 0 || (existente && existente.cantidad >= tienda.stock)) {
      alert('No hay existencias suficientes.');
      return;
    }

    if (existente) {
      existente.cantidad++;
    } else {
      items.push({
        articuloId: articulo.id,
        tiendaId: tienda.tiendaId,
        descripcion: articulo.descripcion,
        sucursal: tienda.sucursal || '',
        precio: articulo.precio,
        cantidad: 1,
        stock: tienda.stock,
      });
    }

    this.items.set(items);
  }

  eliminar(index: number): void {
    this.items.update((items) => items.filter((_, i) => i !== index));
  }

  limpiar(): void {
    this.items.set([]);
  }

  comprar() {
    return this.http.post<{ message: string; total: number }>(
      `${environment.apiUrl}/carrito/comprar`,
      {
        articulos: this.items().map((x) => ({
          articuloId: x.articuloId,
          tiendaId: x.tiendaId,
          cantidad: x.cantidad,
        })),
      },
    );
  }
}
