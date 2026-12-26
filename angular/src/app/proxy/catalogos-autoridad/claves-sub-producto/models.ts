import type { AuditedEntityDto, EntityDto } from '@abp/ng.core';

export interface ClaveSubProductoDto extends AuditedEntityDto<string> {
  claveProductoId?: string;
  claveUnidadMedidaId?: string;
  clave?: string;
  descripcion?: string;
  claveProducto?: string;
  claveUnidadMedida?: string;
}

export interface CreateUpdateClaveSubProductoDto {
  claveProductoId: string;
  claveUnidadMedidaId: string;
  clave: string;
  descripcion: string;
}

export interface ClaveSubProductoLookupDto extends EntityDto<string> {
  clave?: string;
  descripcion?: string;
  claveUnidadMedidaId?: string;
  claveUnidadMedida?: string;
  descripcionClaveUnidadMedida?: string;
  displayName?: string;
  displayNameUnidadMedida?: string;
}
