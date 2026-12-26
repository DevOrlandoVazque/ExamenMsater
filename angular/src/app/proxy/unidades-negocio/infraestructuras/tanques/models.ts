import type { CreateUpdateInfraestructuraDto, InfraestructuraDto } from '../models';
import type { EstadoTanqueEnum } from '../../../infraestructuras/tanques/estado-tanque-enum.enum';
import type { TipoTanqueEnum } from '../../../infraestructuras/tanques/tipo-tanque-enum.enum';
import type { EntityDto } from '@abp/ng.core';

export interface CreateUpdateTanqueDto extends CreateUpdateInfraestructuraDto {
  vigenciaCalibracionTanque?: string;
  capacidadTotalTanque?: number;
  capacidadOperativaTanque?: number;
  capacidadUtilTanque?: number;
  capacidadFondajeTanque?: number | null;
  volumenMinimoOperacion?: number;
  estadoTanque?: EstadoTanqueEnum;
  tipoTanque?: TipoTanqueEnum;
}

export interface TanqueDto extends InfraestructuraDto {
  vigenciaCalibracionTanque?: string;
  capacidadTotalTanque?: number;
  capacidadOperativaTanque?: number;
  capacidadUtilTanque?: number;
  capacidadFondajeTanque?: number | null;
  volumenMinimoOperacion?: number;
  estadoTanque?: EstadoTanqueEnum;
  tipoTanque?: TipoTanqueEnum;
}

export interface TanqueLookupDto extends EntityDto<string> {
  nombreInterno?: string;
  claveIdentificacion?: string;
  displayName?: string;
  unidadMedida?: string;
}
