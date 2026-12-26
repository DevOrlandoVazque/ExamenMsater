import type { AuditedEntityDto } from '@abp/ng.core';

export interface CalidadProductoDto extends AuditedEntityDto<string> {
  infraestructuraId?: string;
  infraestructura?: string;
  fechaAnalisis?: string;
}

export interface CreateUpdateCalidadProductoDto {
  infraestructuraId?: string;
  fechaAnalisis?: string;
}
