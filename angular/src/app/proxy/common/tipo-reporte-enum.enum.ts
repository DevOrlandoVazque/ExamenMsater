import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoReporteEnum {
  Diario = 0,
  Mensual = 1,
}

export const tipoReporteEnumOptions = mapEnumToOptions(TipoReporteEnum);
