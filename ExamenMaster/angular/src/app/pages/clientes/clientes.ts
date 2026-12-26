import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ClienteDto, ClienteService } from '../../services/cliente';

@Component({
  selector: 'app-clientes',
  imports: [FormsModule, CurrencyPipe, DatePipe],
  templateUrl: './clientes.html',
})
export class Clientes implements OnInit {
  private clienteService = inject(ClienteService);

  clientes = signal<ClienteDto[]>([]);
  mostrarFormulario = signal(false);
  clienteSeleccionado = signal<ClienteDto | null>(null);

  cliente = {
    id: 0,
    nombre: '',
    apellidos: '',
    direccion: '',
    correoElectronico: '',
    password: '',
  };

  ngOnInit(): void {
    this.consultar();
  }

  consultar(): void {
    this.clienteService.getList().subscribe((response) => {
      this.clientes.set(response);
    });
  }

  nuevo(): void {
    this.cliente = {
      id: 0,
      nombre: '',
      apellidos: '',
      direccion: '',
      correoElectronico: '',
      password: '',
    };

    this.mostrarFormulario.set(true);
  }

  editar(cliente: ClienteDto): void {
    this.cliente = {
      id: cliente.id,
      nombre: cliente.nombre,
      apellidos: cliente.apellidos,
      direccion: cliente.direccion,
      correoElectronico: cliente.correoElectronico,
      password: '',
    };

    this.mostrarFormulario.set(true);
  }

  guardar(): void {
    const input = {
      nombre: this.cliente.nombre,
      apellidos: this.cliente.apellidos,
      direccion: this.cliente.direccion,
      correoElectronico: this.cliente.correoElectronico,
    };

    const peticion =
      this.cliente.id === 0
        ? this.clienteService.create({
            ...input,
            password: this.cliente.password,
          })
        : this.clienteService.update(this.cliente.id, input);

    peticion.subscribe({
      next: () => {
        this.mostrarFormulario.set(false);
        this.consultar();
      },
      error: () => alert('No fue posible guardar el cliente.'),
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Deseas eliminar el cliente?')) {
      this.clienteService.delete(id).subscribe({
        next: () => this.consultar(),
        error: () => alert('No fue posible eliminar el cliente.'),
      });
    }
  }

  verCompras(id: number): void {
    this.clienteService.get(id).subscribe((response) => {
      this.clienteSeleccionado.set(response);
    });
  }
}
