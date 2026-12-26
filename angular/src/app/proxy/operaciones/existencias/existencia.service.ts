import type { CreateUpdateExistenciaDto, ExistenciaDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { TanqueLookupDto } from '../../unidades-negocio/infraestructuras/tanques/models';

@Injectable({
  providedIn: 'root',
})
export class ExistenciaService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateExistenciaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ExistenciaDto>({
      method: 'POST',
      url: '/api/app/existencia',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/existencia/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ExistenciaDto>({
      method: 'GET',
      url: `/api/app/existencia/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ExistenciaDto>>({
      method: 'GET',
      url: '/api/app/existencia',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getTanquesLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<TanqueLookupDto>>({
      method: 'GET',
      url: '/api/app/existencia/tanques-lookup',
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateExistenciaDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ExistenciaDto>({
      method: 'PUT',
      url: `/api/app/existencia/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}