import { authGuard, permissionGuard } from '@abp/ng.core';
import { Routes } from '@angular/router';
import { createRoutes, eTenantManagementComponents } from '@abp/ng.tenant-management';
import {
  tenantEntityPropContributor,
  tenantCreateFormContributor,
} from './tenant-management/extensions/tenant-management.extensions';

export const APP_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/home.component').then(c => c.HomeComponent),
  },
  {
    path: 'account',
    loadChildren: () => import('@abp/ng.account').then(c => c.createRoutes()),
  },
  {
    path: 'identity',
    loadChildren: () => import('@abp/ng.identity').then(c => c.createRoutes()),
  },
  // {
  //   path: 'tenant-management',
  //   loadChildren: () => import('@abp/ng.tenant-management').then(c => c.createRoutes()),
  // },
  {
    path: 'tenant-management',
    loadChildren: () =>
      import('@abp/ng.tenant-management').then(c =>
        c.createRoutes({
          entityPropContributors: {
            [eTenantManagementComponents.Tenants]: [tenantEntityPropContributor],
          },

          createFormPropContributors: {
            [eTenantManagementComponents.Tenants]: [tenantCreateFormContributor],
          },
        }),
      ),
  },
  {
    path: 'setting-management',
    loadChildren: () => import('@abp/ng.setting-management').then(c => c.createRoutes()),
  },
  {
    path: 'books',
    loadComponent: () => import('./book/book.component').then(c => c.BookComponent),
    canActivate: [authGuard, permissionGuard],
  },
  {
    path: 'authors',
    loadComponent: () => import('./author/author.component').then(c => c.AuthorComponent),
    canActivate: [authGuard, permissionGuard],
  },
  {
    path: 'clave-unidad-medidas',
    loadComponent: () =>
      import('./clave-unidad-medida/clave-unidad-medida').then(c => c.ClaveUnidadMedida),
    canActivate: [authGuard, permissionGuard],
  },
  {
    path: 'clave-sub-productos',
    loadComponent: () =>
      import('./clave-sub-producto/clave-sub-producto').then(c => c.ClaveSubProducto),
    canActivate: [authGuard, permissionGuard],
  },
  {
    path: 'clave-productos',
    loadComponent: () => import('./clave-producto/clave-producto').then(c => c.ClaveProducto),
    canActivate: [authGuard, permissionGuard],
  },
  {
    path: 'clave-permisos',
    loadComponent: () => import('./clave-permiso/clave-permiso').then(c => c.ClavePermiso),
    canActivate: [authGuard, permissionGuard],
  },
  {
    path: 'clave-instalaciones',
    loadComponent: () =>
      import('./clave-instalacion/clave-instalacion').then(c => c.ClaveInstalacion),
    canActivate: [authGuard, permissionGuard],
  },
  {
    path: 'configuracion-unidad-negocio',
    loadComponent: () =>
      import('./configuracion-unidad-negocio/configuracion-unidad-negocio').then(
        c => c.ConfiguracionUnidadNegocio,
      ),
    canActivate: [authGuard, permissionGuard],
  },
  {
    path: 'operaciones',
    canActivate: [authGuard],
    children: [
      {
        path: 'recepciones',
        loadComponent: () =>
          import('./operaciones/recepciones/recepciones').then(c => c.Recepciones),
        canActivate: [permissionGuard],
      },
      {
        path: 'entregas',
        loadComponent: () => import('./operaciones/entregas/entregas').then(c => c.Entregas),
        canActivate: [permissionGuard],
      },
      {
        path: 'existencias',
        loadComponent: () =>
          import('./operaciones/existencias/existencias').then(c => c.Existencias),
        canActivate: [permissionGuard],
      },
      {
        path: 'calidad-productos',
        loadComponent: () =>
          import('./operaciones/calidad-productos/calidad-productos').then(c => c.CalidadProductos),
        canActivate: [permissionGuard],
      },
    ],
  },
  {
    path: 'registro-auditorias',
    canActivate: [authGuard],
    children: [
      {
        path: 'bitacoras',
        loadComponent: () =>
          import('./registro-auditorias/bitacoras/bitacoras').then(c => c.Bitacoras),
        canActivate: [permissionGuard],
      },
      // {
      //   path: 'alarmas',
      //   loadComponent: () => import('./registro-auditoria/alarmas/alarmas').then(c => c.Alarmas),
      //   canActivate: [permissionGuard],
      // },
      // {
      //   path: 'auditoria',
      //   loadComponent: () =>
      //     import('./registro-auditoria/auditoria/auditoria').then(c => c.Auditoria),
      //   canActivate: [permissionGuard],
      // },
      // {
      //   path: 'seguridad',
      //   loadComponent: () =>
      //     import('./registro-auditoria/seguridad/seguridad').then(c => c.Seguridad),
      //   canActivate: [permissionGuard],
      // },
    ],
  },
];
