import type { ClaveUnidadMedidaDto, CreateUpdateClaveUnidadMedidaDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ClaveUnidadMedidaService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateClaveUnidadMedidaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveUnidadMedidaDto>({
      method: 'POST',
      url: '/api/app/clave-unidad-medida',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/clave-unidad-medida/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveUnidadMedidaDto>({
      method: 'GET',
      url: `/api/app/clave-unidad-medida/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ClaveUnidadMedidaDto>>({
      method: 'GET',
      url: '/api/app/clave-unidad-medida',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateClaveUnidadMedidaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveUnidadMedidaDto>({
      method: 'PUT',
      url: `/api/app/clave-unidad-medida/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}