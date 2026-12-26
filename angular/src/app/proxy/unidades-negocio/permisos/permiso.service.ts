import type { CreateUpdatePermisoDto, PermisoDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto, PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { ClavePermisoLookupDto } from '../../catalogos-autoridad/claves-permios/models';
import type { TipoComplementoEnum } from '../../common/tipo-complemento-enum.enum';

@Injectable({
  providedIn: 'root',
})
export class PermisoService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  create = (input: CreateUpdatePermisoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PermisoDto>({
      method: 'POST',
      url: '/api/app/permiso',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/permiso/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PermisoDto>({
      method: 'GET',
      url: `/api/app/permiso/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<PermisoDto>>({
      method: 'GET',
      url: '/api/app/permiso',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getLookupByComplemento = (tipoComplemento: TipoComplementoEnum, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<ClavePermisoLookupDto>>({
      method: 'GET',
      url: '/api/app/permiso/lookup-by-complemento',
      params: { tipoComplemento },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdatePermisoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PermisoDto>({
      method: 'PUT',
      url: `/api/app/permiso/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}