import type { CreateUpdateProductoDto, ProductoDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { ClaveProductoLookupDto } from '../../catalogos-autoridad/claves-producto/models';
import type { ClaveSubProductoLookupDto } from '../../catalogos-autoridad/claves-sub-producto/models';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateProductoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ProductoDto>({
      method: 'POST',
      url: '/api/app/producto',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/producto/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ProductoDto>({
      method: 'GET',
      url: `/api/app/producto/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ProductoDto>>({
      method: 'GET',
      url: '/api/app/producto',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ClaveProductoLookupDto>>({
      method: 'GET',
      url: '/api/app/producto/lookup',
    },
    { apiName: this.apiName,...config });
  

  getSubProductos = (claveProductoId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ClaveSubProductoLookupDto>>({
      method: 'GET',
      url: `/api/app/producto/sub-productos/${claveProductoId}`,
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateProductoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ProductoDto>({
      method: 'PUT',
      url: `/api/app/producto/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}