import type { ClaveProductoDto, CreateUpdateClaveProductoDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ClaveProductoService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateClaveProductoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveProductoDto>({
      method: 'POST',
      url: '/api/app/clave-producto',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/clave-producto/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveProductoDto>({
      method: 'GET',
      url: `/api/app/clave-producto/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ClaveProductoDto>>({
      method: 'GET',
      url: '/api/app/clave-producto',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateClaveProductoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveProductoDto>({
      method: 'PUT',
      url: `/api/app/clave-producto/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}