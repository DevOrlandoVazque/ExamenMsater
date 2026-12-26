import type { ClaveInstalacionDto, ClaveInstalacionLookupDto, CreateUpdateClaveInstalacionDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { TipoClaveInstalacionEnum } from '../tipo-clave-instalacion-enum.enum';

@Injectable({
  providedIn: 'root',
})
export class ClaveInstalacionService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateClaveInstalacionDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveInstalacionDto>({
      method: 'POST',
      url: '/api/app/clave-instalacion',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/clave-instalacion/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveInstalacionDto>({
      method: 'GET',
      url: `/api/app/clave-instalacion/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ClaveInstalacionDto>>({
      method: 'GET',
      url: '/api/app/clave-instalacion',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getLookupByTipoClave = (tipoClave: TipoClaveInstalacionEnum, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ClaveInstalacionLookupDto>>({
      method: 'GET',
      url: '/api/app/clave-instalacion/lookup-by-tipo-clave',
      params: { tipoClave },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateClaveInstalacionDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClaveInstalacionDto>({
      method: 'PUT',
      url: `/api/app/clave-instalacion/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}