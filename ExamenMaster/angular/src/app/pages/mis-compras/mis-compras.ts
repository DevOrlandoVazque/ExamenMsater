import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ClienteArticuloDto, ClienteService } from '../../services/cliente';

@Component({
  selector: 'app-mis-compras',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './mis-compras.html',
})
export class MisCompras implements OnInit {
  private clienteService = inject(ClienteService);

  compras = signal<ClienteArticuloDto[]>([]);

  ngOnInit(): void {
    const clienteId = Number(sessionStorage.getItem('clienteId'));

    this.clienteService.get(clienteId).subscribe((response) => {
      this.compras.set(response.articulos);
    });
  }
}
