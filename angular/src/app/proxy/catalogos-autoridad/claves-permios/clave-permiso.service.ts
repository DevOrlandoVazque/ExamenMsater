import type { ClavePermisoDto, ClavePermisoLookupDto, CreateUpdateClavePermisoDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { TipoComplementoEnum } from '../../common/tipo-complemento-enum.enum';

@Injectable({
  providedIn: 'root',
})
export class ClavePermisoService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdateClavePermisoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClavePermisoDto>({
      method: 'POST',
      url: '/api/app/clave-permiso',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/clave-permiso/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClavePermisoDto>({
      method: 'GET',
      url: `/api/app/clave-permiso/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<ClavePermisoDto>>({
      method: 'GET',
      url: '/api/app/clave-permiso',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getLookupByComplemento = (tipoComplemento: TipoComplementoEnum, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ClavePermisoLookupDto>>({
      method: 'GET',
      url: '/api/app/clave-permiso/lookup-by-complemento',
      params: { tipoComplemento },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateClavePermisoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ClavePermisoDto>({
      method: 'PUT',
      url: `/api/app/clave-permiso/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}