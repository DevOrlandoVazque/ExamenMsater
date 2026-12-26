import type { AuditedEntityDto, EntityDto } from '@abp/ng.core';

export interface ClaveUnidadMedidaDto extends AuditedEntityDto<string> {
  clave?: string;
  descripcion?: string;
  abreviatura?: string;
}

export interface CreateUpdateClaveUnidadMedidaDto {
  clave: string;
  abreviatura: string;
  descripcion: string;
}

export interface ClaveUnidadMedidaLookupDto extends EntityDto<string> {
  clave?: string;
  abreviatura?: string;
  descripcion?: string;
}
