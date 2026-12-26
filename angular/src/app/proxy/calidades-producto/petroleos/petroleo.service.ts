import type { CalidadPetroleoDto, CreateUpdateCalidadPetroleoDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { InfraestructuraLookupDto } from '../../unidades-negocio/infraestructuras/models';

@Injectable({
  providedIn: 'root',
})
export class PetroleoService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateCalidadPetroleoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadPetroleoDto>({
      method: 'POST',
      url: '/api/app/petroleo',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/petroleo/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadPetroleoDto>({
      method: 'GET',
      url: `/api/app/petroleo/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getInfraestructuraLookup = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<InfraestructuraLookupDto>>({
      method: 'GET',
      url: '/api/app/petroleo/infraestructura-lookup',
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<CalidadPetroleoDto>>({
      method: 'GET',
      url: '/api/app/petroleo',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateCalidadPetroleoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CalidadPetroleoDto>({
      method: 'PUT',
      url: `/api/app/petroleo/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}