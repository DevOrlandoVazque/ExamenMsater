import type { TimeZoneDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TimeZoneService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  getList = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<TimeZoneDto>>({
      method: 'GET',
      url: '/api/app/time-zone',
    },
    { apiName: this.apiName,...config });
}