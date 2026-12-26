import type { TipoCaracterEnum } from '../../common/tipo-caracter-enum.enum';
import type { TipoComplementoEnum } from '../../common/tipo-complemento-enum.enum';
import type { ClaveReporteEnum } from '../../common/clave-reporte-enum.enum';
import type { CreateUpdatePermisoConfiguracionDto, PermisoConfiguracionDto } from './configuracion-permiso/models';
import type { AuditedEntityDto } from '@abp/ng.core';
import type { ClavePermisoDto } from '../../catalogos-autoridad/claves-permios/models';

export interface CreateUpdatePermisoDto {
  clavePermisoId?: string | null;
  numPermiso?: string | null;
  numContratoOAsignacion?: string | null;
  instalacionAlmacenGasNatural?: string | null;
  claveInstalacion?: string | null;
  descripcionInstalacion?: string | null;
  tipoCaracter?: TipoCaracterEnum;
  fechaInicio?: string;
  fechaFin?: string;
  horaCorte?: string;
  activo?: boolean;
  tanque?: boolean;
  ducto?: boolean;
  pozo?: boolean;
  dispensario?: boolean;
  complemento?: TipoComplementoEnum;
  claveReporte?: ClaveReporteEnum;
  configuraciones?: CreateUpdatePermisoConfiguracionDto[];
}

export interface PermisoDto extends AuditedEntityDto<string> {
  clavePermisoId?: string | null;
  clavePermiso?: ClavePermisoDto | null;
  numPermiso?: string | null;
  numContratoOAsignacion?: string | null;
  instalacionAlmacenGasNatural?: string | null;
  claveInstalacion?: string | null;
  descripcionInstalacion?: string | null;
  tipoCaracter?: TipoCaracterEnum;
  fechaInicio?: string;
  fechaFin?: string;
  horaCorte?: string;
  activo?: boolean;
  tanque?: boolean;
  ducto?: boolean;
  pozo?: boolean;
  dispensario?: boolean;
  complemento?: TipoComplementoEnum;
  claveReporte?: ClaveReporteEnum;
  configuraciones?: PermisoConfiguracionDto[];
}
