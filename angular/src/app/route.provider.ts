import { RoutesService, eLayoutType } from '@abp/ng.core';
import { inject, provideAppInitializer } from '@angular/core';
export const APP_ROUTE_PROVIDER = [
  provideAppInitializer(() => {
    configureRoutes();
  }),
];
function configureRoutes() {
  const routes = inject(RoutesService);
  routes.add([
    {
      path: '/',
      name: '::Menu:Home',
      iconClass: 'fas fa-home',
      order: 1,
      layout: eLayoutType.application,
    },
    {
      path: '/books',
      name: '::Menu:Books',
      iconClass: 'fas fa-book',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.Books',
    },
    {
      path: '/authors',
      name: '::Menu:Authors',
      iconClass: 'fas fa-user-edit',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.Authors',
    },
    {
      path: '/catalogos-autoridad',
      name: '::Menu:CatalogosAutoridad',
      iconClass: 'fas fa-folder-open',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.CatalogosAutoridad',
    },
    {
      path: '/clave-unidad-medidas',
      name: '::Menu:ClaveUnidadMedidas',
      parentName: '::Menu:CatalogosAutoridad',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.CatalogosAutoridad.ClavesUnidadMedida',
    },
    {
      path: '/clave-sub-productos',
      name: '::Menu:ClaveSubProductos',
      parentName: '::Menu:CatalogosAutoridad',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.CatalogosAutoridad.ClavesSubProducto',
    },
    {
      path: '/clave-productos',
      name: '::Menu:ClaveProductos',
      parentName: '::Menu:CatalogosAutoridad',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.CatalogosAutoridad.ClavesProducto',
    },
    {
      path: '/clave-permisos',
      name: '::Menu:ClavePermiso',
      parentName: '::Menu:CatalogosAutoridad',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.CatalogosAutoridad.ClavePermiso',
    },
    {
      path: '/clave-instalaciones',
      name: '::Menu:ClaveInstalacion',
      parentName: '::Menu:CatalogosAutoridad',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.CatalogosAutoridad.ClaveInstalacion',
    },
    {
      path: '/configuracion-unidad-negocio',
      name: '::Menu:ConfiguracionUnidadNegocio',
      iconClass: 'fas fa-folder-open',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.ConfiguracionUnidadNegocio',
    },

    {
      path: '/operaciones',
      name: '::Menu:Operaciones',
      iconClass: 'fas fa-exchange-alt',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.Operaciones',
    },
    {
      path: '/operaciones/recepciones',
      name: '::Menu:Recepciones',
      parentName: '::Menu:Operaciones',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.Operaciones.Recepciones',
    },
    {
      path: '/operaciones/entregas',
      name: '::Menu:Entregas',
      parentName: '::Menu:Operaciones',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.Operaciones.Entregas',
    },
    {
      path: '/operaciones/existencias',
      name: '::Menu:Existencias',
      parentName: '::Menu:Operaciones',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.Operaciones.Existencias',
    },
    {
      path: '/operaciones/calidad-productos',
      name: '::Menu:CalidadProductos',
      parentName: '::Menu:Operaciones',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.Operaciones.CalidadProducto',
    },
    {
      path: '/registro-auditorias',
      name: '::Menu:RegistroAuditoria',
      iconClass: 'fas fa-clipboard-list',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.RegistroAuditoria',
    },
    {
      path: '/registro-auditorias/bitacoras',
      name: '::Menu:Bitacoras',
      parentName: '::Menu:RegistroAuditoria',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.RegistroAuditoria.Bitacoras',
    },
    {
      path: '/registro-auditorias/alarmas',
      name: '::Menu:Alarmas',
      parentName: '::Menu:RegistroAuditoria',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.RegistroAuditoria.Alarmas',
    },
    {
      path: '/registro-auditorias/auditoria',
      name: '::Menu:Auditoria',
      parentName: '::Menu:RegistroAuditoria',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.RegistroAuditoria.Auditoria',
    },
    {
      path: '/registro-auditorias/seguridad',
      name: '::Menu:Seguridad',
      parentName: '::Menu:RegistroAuditoria',
      layout: eLayoutType.application,
      requiredPolicy: 'VoluPoint.RegistroAuditoria.Seguridad',
    },
  ]);
}
