import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-registro',
  styleUrl: './registro.scss',
  templateUrl: './registro.html',
})
export class Registro {
  private http = inject(HttpClient);
  private router = inject(Router);

  cliente = {
    nombre: '',
    apellidos: '',
    direccion: '',
    correoElectronico: '',
    password: '',
  };

  error = signal('');

  registrar(): void {
    this.error.set('');

    this.http.post(`${environment.apiUrl}/clientes`, this.cliente).subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => {
        this.error.set('No fue posible registrar el cliente.');
      },
    });
  }
}
