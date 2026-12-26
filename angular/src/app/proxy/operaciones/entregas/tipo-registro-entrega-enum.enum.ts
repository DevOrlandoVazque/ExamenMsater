import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoRegistroEntregaEnum {
  Venta = 0,
  PrestacionServicio = 1,
  JarreoAutoridad = 2,
  AutoJarreo = 3,
  Consignacion = 4,
  Autoconsumo = 5,
}

export const tipoRegistroEntregaEnumOptions = mapEnumToOptions(TipoRegistroEntregaEnum);
