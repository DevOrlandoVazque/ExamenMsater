import type { AuditedEntityDto, EntityDto } from '@abp/ng.core';
import type { TipoClaveInstalacionEnum } from '../tipo-clave-instalacion-enum.enum';

export interface ClaveInstalacionDto extends AuditedEntityDto<string> {
  prefijo?: string;
  descripcion?: string;
  tipoClave?: TipoClaveInstalacionEnum;
}

export interface ClaveInstalacionLookupDto extends EntityDto<string> {
  prefijo?: string;
  descripcion?: string;
  displayName?: string;
}

export interface CreateUpdateClaveInstalacionDto {
  prefijo: string;
  descripcion: string;
  tipoClave: TipoClaveInstalacionEnum;
}
