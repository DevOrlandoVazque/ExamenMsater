import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { ArticuloDto, ArticuloService } from '../../services/articulo';
import { Tienda, TiendaService } from './../../services/tienda';

@Component({
  selector: 'app-articulos',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './articulos.html',
})
export class Articulos implements OnInit {
  private articuloService = inject(ArticuloService);
  private tiendaService = inject(TiendaService);

  articulos = signal<ArticuloDto[]>([]);
  tiendas = signal<Tienda[]>([]);
  mostrarFormulario = signal(false);

  articulo: ArticuloDto = {
    id: 0,
    codigo: '',
    descripcion: '',
    precio: 0,
    imagen: '',
    tiendas: [],
  };

  ngOnInit(): void {
    this.consultar();

    this.tiendaService.getList().subscribe((response) => {
      this.tiendas.set(response);
    });
  }

  consultar(): void {
    this.articuloService.getList().subscribe((response) => {
      this.articulos.set(response);
    });
  }

  nuevo(): void {
    this.articulo = {
      id: 0,
      codigo: '',
      descripcion: '',
      precio: 0,
      imagen: '',
      tiendas: [],
    };

    this.mostrarFormulario.set(true);
  }

  editar(articulo: ArticuloDto): void {
    this.articulo = {
      ...articulo,
      tiendas: articulo.tiendas.map((x) => ({ ...x })),
    };

    this.mostrarFormulario.set(true);
  }

  agregarTienda(): void {
    this.articulo.tiendas.push({
      tiendaId: 0,
      stock: 0,
    });
  }

  quitarTienda(index: number): void {
    this.articulo.tiendas.splice(index, 1);
  }

  guardar(): void {
    const ids = this.articulo.tiendas.map((x) => x.tiendaId);

    if (ids.length === 0 || ids.includes(0)) {
      alert('Selecciona al menos una tienda válida.');
      return;
    }

    if (new Set(ids).size !== ids.length) {
      alert('No puedes seleccionar la misma tienda dos veces.');
      return;
    }

    const peticion =
      this.articulo.id === 0
        ? this.articuloService.create(this.articulo)
        : this.articuloService.update(this.articulo.id, this.articulo);

    peticion.subscribe({
      next: () => {
        this.mostrarFormulario.set(false);
        this.consultar();
      },
      error: () => alert('No fue posible guardar el artículo.'),
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Deseas eliminar el artículo?')) {
      this.articuloService.delete(id).subscribe({
        next: () => this.consultar(),
        error: () => alert('No fue posible eliminar el artículo.'),
      });
    }
  }
}
