import type { AuditedEntityDto, EntityDto } from '@abp/ng.core';

export interface ClaveProductoDto extends AuditedEntityDto<string> {
  clave?: string;
  descripcion?: string;
}

export interface CreateUpdateClaveProductoDto {
  clave: string;
  descripcion: string;
}

export interface ClaveProductoLookupDto extends EntityDto<string> {
  clave?: string;
  descripcion?: string;
  displayName?: string;
}
