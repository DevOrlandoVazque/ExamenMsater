import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Inicio } from './pages/inicio/inicio';
import { Tiendas } from './pages/tiendas/tiendas';
import { Articulos } from './pages/articulos/articulos';
import { authGuard } from '../core/auth.guard';
import { Clientes } from './pages/clientes/clientes';
import { Catalogo } from './pages/catalogo/catalogo';
import { Carrito } from './pages/carrito/carrito';
import { MisCompras } from './pages/mis-compras/mis-compras';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'registro',
    component: Registro,
  },
  {
    path: 'inicio',
    component: Inicio,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      {
        path: 'tiendas',
        component: Tiendas,
      },
      {
        path: 'articulos',
        component: Articulos,
      },
      {
        path: 'clientes',
        component: Clientes,
      },
      {
        path: 'catalogo',
        component: Catalogo,
      },
      {
        path: 'carrito',
        component: Carrito,
      },
      {
        path: 'mis-compras',
        component: MisCompras,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
