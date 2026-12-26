import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoInfraestructuraEnum {
  Tanque = 0,
  Ducto = 1,
}

export const tipoInfraestructuraEnumOptions = mapEnumToOptions(TipoInfraestructuraEnum);
