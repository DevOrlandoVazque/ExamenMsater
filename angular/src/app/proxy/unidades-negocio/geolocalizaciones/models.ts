import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdateGeolocalizacionDto {
  geolocalizacionLatitud: string;
  geolocalizacionLongitud: string;
  descripcion?: string | null;
}

export interface GeolocalizacionDto extends AuditedEntityDto<string> {
  geolocalizacionLatitud?: string;
  geolocalizacionLongitud?: string;
  descripcion?: string | null;
}
