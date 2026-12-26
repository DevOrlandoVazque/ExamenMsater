import type { CreateUpdateRecepcionDto, RecepcionDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { InfraestructuraLookupDto } from '../../unidades-negocio/infraestructuras/models';

@Injectable({
  providedIn: 'root',
})
export class RecepcionService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateRecepcionDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RecepcionDto>({
      method: 'POST',
      url: '/api/app/recepcion',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/recepcion/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RecepcionDto>({
      method: 'GET',
      url: `/api/app/recepcion/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getInfraestructuraLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<InfraestructuraLookupDto>>({
      method: 'GET',
      url: '/api/app/recepcion/infraestructura-lookup',
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<RecepcionDto>>({
      method: 'GET',
      url: '/api/app/recepcion',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateRecepcionDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, RecepcionDto>({
      method: 'PUT',
      url: `/api/app/recepcion/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}