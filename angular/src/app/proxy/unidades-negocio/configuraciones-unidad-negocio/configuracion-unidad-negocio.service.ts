import type { ConfiguracionUnidadNegocioDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConfiguracionUnidadNegocioService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  get = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ConfiguracionUnidadNegocioDto>({
      method: 'GET',
      url: '/api/app/configuracion-unidad-negocio',
    },
    { apiName: this.apiName,...config });
}