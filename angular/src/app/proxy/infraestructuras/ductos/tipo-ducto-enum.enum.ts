import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoDuctoEnum {
  Transporte = 0,
  Distribucion = 1,
  EntradaAlmacenamiento = 2,
  Descarga = 3,
  SalidaAlmacenamiento = 4,
  Carga = 5,
}

export const tipoDuctoEnumOptions = mapEnumToOptions(TipoDuctoEnum);
