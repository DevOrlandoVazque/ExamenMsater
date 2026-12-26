import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ArticuloDto, ArticuloService } from '../../services/articulo';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-catalogo',
  imports: [CurrencyPipe],
  templateUrl: './catalogo.html',
})
export class Catalogo implements OnInit {
  private articuloService = inject(ArticuloService);

  carrito = inject(CarritoService);
  articulos = signal<ArticuloDto[]>([]);

  ngOnInit(): void {
    this.articuloService.getList().subscribe((response) => {
      this.articulos.set(response);
    });
  }
}
