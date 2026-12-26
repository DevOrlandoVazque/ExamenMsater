import type { CreateUpdateDuctoDto, DuctoDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { ProductoInfraestructuraLookupDto } from '../models';
import type { ProductoLookupDto } from '../../productos/models';

@Injectable({
  providedIn: 'root',
})
export class DuctoService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateDuctoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, DuctoDto>({
      method: 'POST',
      url: '/api/app/ducto',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/ducto/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, DuctoDto>({
      method: 'GET',
      url: `/api/app/ducto/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<DuctoDto>>({
      method: 'GET',
      url: '/api/app/ducto',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getProductoInfraestructuraLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ProductoInfraestructuraLookupDto>>({
      method: 'GET',
      url: '/api/app/ducto/producto-infraestructura-lookup',
    },
    { apiName: this.apiName,...config });
  

  getProductoLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ProductoLookupDto>>({
      method: 'GET',
      url: '/api/app/ducto/producto-lookup',
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateDuctoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, DuctoDto>({
      method: 'PUT',
      url: `/api/app/ducto/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}