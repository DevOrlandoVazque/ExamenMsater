import type { CalidadGasNaturalDto, CreateUpdateCalidadGasNaturalDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { InfraestructuraLookupDto } from '../../unidades-negocio/infraestructuras/models';

@Injectable({
  providedIn: 'root',
})
export class GasNaturalService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateCalidadGasNaturalDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadGasNaturalDto>({
      method: 'POST',
      url: '/api/app/gas-natural',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/gas-natural/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadGasNaturalDto>({
      method: 'GET',
      url: `/api/app/gas-natural/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getInfraestructuraLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<InfraestructuraLookupDto>>({
      method: 'GET',
      url: '/api/app/gas-natural/infraestructura-lookup',
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<CalidadGasNaturalDto>>({
      method: 'GET',
      url: '/api/app/gas-natural',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateCalidadGasNaturalDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadGasNaturalDto>({
      method: 'PUT',
      url: `/api/app/gas-natural/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}