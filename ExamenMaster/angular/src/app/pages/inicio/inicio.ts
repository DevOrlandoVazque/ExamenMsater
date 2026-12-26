import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/auth.service';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './inicio.html',
})
export class Inicio {
  auth = inject(AuthService);
  carrito = inject(CarritoService);
  private router = inject(Router);

  nombre = sessionStorage.getItem('nombre');

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
