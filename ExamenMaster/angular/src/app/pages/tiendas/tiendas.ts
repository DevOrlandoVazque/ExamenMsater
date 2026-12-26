import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tienda, TiendaService } from '../../services/tienda';

@Component({
  selector: 'app-tiendas',
  imports: [FormsModule],
  templateUrl: './tiendas.html',
})
export class Tiendas implements OnInit {
  private tiendaService = inject(TiendaService);

  tiendas = signal<Tienda[]>([]);
  mostrarFormulario = signal(false);

  tienda: Tienda = {
    id: 0,
    sucursal: '',
    direccion: '',
  };

  ngOnInit(): void {
    this.consultar();
  }

  consultar(): void {
    this.tiendaService.getList().subscribe((response) => {
      this.tiendas.set(response);
    });
  }

  nuevo(): void {
    this.tienda = {
      id: 0,
      sucursal: '',
      direccion: '',
    };

    this.mostrarFormulario.set(true);
  }

  editar(tienda: Tienda): void {
    this.tienda = { ...tienda };
    this.mostrarFormulario.set(true);
  }

  guardar(): void {
    const peticion =
      this.tienda.id === 0
        ? this.tiendaService.create(this.tienda)
        : this.tiendaService.update(this.tienda.id, this.tienda);

    peticion.subscribe({
      next: () => {
        this.mostrarFormulario.set(false);
        this.consultar();
      },
      error: () => alert('No fue posible guardar la tienda.'),
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Deseas eliminar esta tienda?')) {
      this.tiendaService.delete(id).subscribe({
        next: () => this.consultar(),
        error: () => alert('No fue posible eliminar la tienda.'),
      });
    }
  }
}
