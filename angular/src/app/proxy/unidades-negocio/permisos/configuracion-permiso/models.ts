import type { TipoReporteEnum } from '../../../common/tipo-reporte-enum.enum';
import type { SubComplementoEnum } from '../../../common/sub-complemento-enum.enum';
import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdatePermisoConfiguracionDto {
  tipoReporte?: TipoReporteEnum;
  subComplementos?: SubComplementoEnum[];
}

export interface PermisoConfiguracionDto extends AuditedEntityDto<string> {
  tipoReporte?: TipoReporteEnum;
  subComplementos?: SubComplementoEnum[];
}
