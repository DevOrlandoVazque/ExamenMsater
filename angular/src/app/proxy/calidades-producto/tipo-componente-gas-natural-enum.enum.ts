import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoComponenteGasNaturalEnum {
  GNC01 = 0,
  GNC02 = 1,
  GNC03 = 2,
  GNC04 = 3,
  GNC05 = 4,
  GNC06 = 5,
  GNC07 = 6,
  GNC08 = 7,
  GNC09 = 8,
  GNC10 = 9,
}

export const tipoComponenteGasNaturalEnumOptions = mapEnumToOptions(TipoComponenteGasNaturalEnum);
