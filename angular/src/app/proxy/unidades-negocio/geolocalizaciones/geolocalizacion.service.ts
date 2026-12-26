import type { CreateUpdateGeolocalizacionDto, GeolocalizacionDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GeolocalizacionService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateGeolocalizacionDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, GeolocalizacionDto>({
      method: 'POST',
      url: '/api/app/geolocalizacion',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/geolocalizacion/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, GeolocalizacionDto>({
      method: 'GET',
      url: `/api/app/geolocalizacion/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<GeolocalizacionDto>>({
      method: 'GET',
      url: '/api/app/geolocalizacion',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateGeolocalizacionDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, GeolocalizacionDto>({
      method: 'PUT',
      url: `/api/app/geolocalizacion/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}