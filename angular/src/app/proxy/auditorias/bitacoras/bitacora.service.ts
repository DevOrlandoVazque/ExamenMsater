import type { BitacoraDto, CreateUpdateBitacoraDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BitacoraService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateBitacoraDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, BitacoraDto>({
      method: 'POST',
      url: '/api/app/bitacora',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/bitacora/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, BitacoraDto>({
      method: 'GET',
      url: `/api/app/bitacora/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<BitacoraDto>>({
      method: 'GET',
      url: '/api/app/bitacora',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateBitacoraDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, BitacoraDto>({
      method: 'PUT',
      url: `/api/app/bitacora/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}