import type { AlarmaDto, ApagarAlarmaDto, CreateUpdateAlarmaDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AlarmaService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  apagar = (id: string, input: ApagarAlarmaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: `/api/app/alarma/${id}/apagar`,
      body: input,
    },
    { apiName: this.apiName,...config });
  

  create = (input: CreateUpdateAlarmaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AlarmaDto>({
      method: 'POST',
      url: '/api/app/alarma',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/alarma/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AlarmaDto>({
      method: 'GET',
      url: `/api/app/alarma/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<AlarmaDto>>({
      method: 'GET',
      url: '/api/app/alarma',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateAlarmaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, AlarmaDto>({
      method: 'PUT',
      url: `/api/app/alarma/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}