import type { ClaveSubProductoDto, CreateUpdateClaveSubProductoDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { ClaveProductoLookupDto } from '../claves-producto/models';
import type { ClaveUnidadMedidaLookupDto } from '../unidades-medida/models';

@Injectable({
  providedIn: 'root',
})
export class ClaveSubProductoService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateClaveSubProductoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveSubProductoDto>({
      method: 'POST',
      url: '/api/app/clave-sub-producto',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/clave-sub-producto/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveSubProductoDto>({
      method: 'GET',
      url: `/api/app/clave-sub-producto/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getClaveProductoLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ClaveProductoLookupDto>>({
      method: 'GET',
      url: '/api/app/clave-sub-producto/clave-producto-lookup',
    },
    { apiName: this.apiName,...config });
  

  getClaveUnidadMedidaLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ClaveUnidadMedidaLookupDto>>({
      method: 'GET',
      url: '/api/app/clave-sub-producto/clave-unidad-medida-lookup',
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ClaveSubProductoDto>>({
      method: 'GET',
      url: '/api/app/clave-sub-producto',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateClaveSubProductoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveSubProductoDto>({
      method: 'PUT',
      url: `/api/app/clave-sub-producto/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}