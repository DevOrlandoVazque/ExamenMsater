import type { AuditedEntityDto, EntityDto } from '@abp/ng.core';
import type { TipoComplementoEnum } from '../../common/tipo-complemento-enum.enum';

export interface ClavePermisoDto extends AuditedEntityDto<string> {
  clave?: string;
  descripcion?: string;
  nomenclatura?: string;
  restriccion?: string;
  tipoComplemento?: TipoComplementoEnum;
}

export interface ClavePermisoLookupDto extends EntityDto<string> {
  clave?: string;
  descripcion?: string;
  nomenclatura?: string;
  displayName?: string;
}

export interface CreateUpdateClavePermisoDto {
  clave: string;
  descripcion: string;
  nomenclatura?: string;
  restriccion?: string;
  tipoComplemento?: TipoComplementoEnum;
}
