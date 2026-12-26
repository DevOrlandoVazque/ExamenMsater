import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth.service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  correoElectronico = '';
  password = '';

  error = signal('');
  cargando = signal(false);

  login(): void {
    this.error.set('');
    this.cargando.set(true);

    this.auth.login(this.correoElectronico, this.password).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/inicio']);
      },
      error: () => {
        this.error.set('No fue posible iniciar sesión.');
        this.cargando.set(false);
      },
    });
  }
}
