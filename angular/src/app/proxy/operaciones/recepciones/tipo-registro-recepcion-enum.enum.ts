import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoRegistroRecepcionEnum {
  Compra = 0,
  PrestacionServicio = 1,
  JarreoAutoridad = 2,
  AutoJarreo = 3,
  Consignacion = 4,
  Autoconsumo = 5,
}

export const tipoRegistroRecepcionEnumOptions = mapEnumToOptions(TipoRegistroRecepcionEnum);
