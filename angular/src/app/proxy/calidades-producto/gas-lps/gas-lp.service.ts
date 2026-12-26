import type { CalidadGasLPDto, CreateUpdateCalidadGasLPDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { InfraestructuraLookupDto } from '../../unidades-negocio/infraestructuras/models';

@Injectable({
  providedIn: 'root',
})
export class GasLPService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateCalidadGasLPDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadGasLPDto>({
      method: 'POST',
      url: '/api/app/gas-lP',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/gas-lP/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadGasLPDto>({
      method: 'GET',
      url: `/api/app/gas-lP/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getInfraestructuraLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<InfraestructuraLookupDto>>({
      method: 'GET',
      url: '/api/app/gas-lP/infraestructura-lookup',
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<CalidadGasLPDto>>({
      method: 'GET',
      url: '/api/app/gas-lP',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateCalidadGasLPDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadGasLPDto>({
      method: 'PUT',
      url: `/api/app/gas-lP/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}