import type { CreateUpdateEntregaDto, EntregaDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { InfraestructuraLookupDto } from '../../unidades-negocio/infraestructuras/models';

@Injectable({
  providedIn: 'root',
})
export class EntregaService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateEntregaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EntregaDto>({
      method: 'POST',
      url: '/api/app/entrega',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/entrega/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EntregaDto>({
      method: 'GET',
      url: `/api/app/entrega/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getInfraestructuraLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<InfraestructuraLookupDto>>({
      method: 'GET',
      url: '/api/app/entrega/infraestructura-lookup',
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<EntregaDto>>({
      method: 'GET',
      url: '/api/app/entrega',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateEntregaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EntregaDto>({
      method: 'PUT',
      url: `/api/app/entrega/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}