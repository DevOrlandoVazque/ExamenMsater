import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoComplementoEnum {
  Almacenamiento = 0,
  Distribucion = 1,
  Expendio = 2,
  Transporte = 3,
  Comercializacion = 4,
  Extraccion = 5,
  Refinacion = 6,
  CDLRGN = 7,
}

export const tipoComplementoEnumOptions = mapEnumToOptions(TipoComplementoEnum);
