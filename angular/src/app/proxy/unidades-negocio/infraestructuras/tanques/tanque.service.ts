import type { CreateUpdateTanqueDto, TanqueDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { ClaveInstalacionLookupDto } from '../../../catalogos-autoridad/claves-instalacion/models';
import type { TipoClaveInstalacionEnum } from '../../../catalogos-autoridad/tipo-clave-instalacion-enum.enum';
import type { ProductoInfraestructuraLookupDto } from '../models';
import type { ProductoLookupDto } from '../../productos/models';

@Injectable({
  providedIn: 'root',
})
export class TanqueService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateTanqueDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TanqueDto>({
      method: 'POST',
      url: '/api/app/tanque',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/tanque/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TanqueDto>({
      method: 'GET',
      url: `/api/app/tanque/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<TanqueDto>>({
      method: 'GET',
      url: '/api/app/tanque',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getLookupByTipoClave = (tipoClave: TipoClaveInstalacionEnum, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ClaveInstalacionLookupDto>>({
      method: 'GET',
      url: '/api/app/tanque/lookup-by-tipo-clave',
      params: { tipoClave },
    },
    { apiName: this.apiName,...config });
  

  getProductoInfraestructuraLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ProductoInfraestructuraLookupDto>>({
      method: 'GET',
      url: '/api/app/tanque/producto-infraestructura-lookup',
    },
    { apiName: this.apiName,...config });
  

  getProductoLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ProductoLookupDto>>({
      method: 'GET',
      url: '/api/app/tanque/producto-lookup',
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateTanqueDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TanqueDto>({
      method: 'PUT',
      url: `/api/app/tanque/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}