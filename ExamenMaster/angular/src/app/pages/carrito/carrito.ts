import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  imports: [CurrencyPipe],
  templateUrl: './carrito.html',
})
export class Carrito {
  carrito = inject(CarritoService);

  comprando = signal(false);

  comprar(): void {
    if (this.carrito.items().length === 0 || this.comprando()) {
      return;
    }

    this.comprando.set(true);

    this.carrito.comprar().subscribe({
      next: (response) => {
        alert(response.message);

        this.carrito.limpiar();
        this.comprando.set(false);
      },
      error: (error) => {
        alert(error.error?.message || 'No fue posible realizar la compra.');

        this.comprando.set(false);
      },
    });
  }
}
