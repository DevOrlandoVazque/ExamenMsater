import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoTanqueEnum {
  Tanques = 0,
  Carrotanque = 1,
  Autotanque = 2,
  Multimodal = 3,
  Semirremolque = 4,
  CavernaSalina = 5,
  VehiculosAutomotores = 6,
  TanqueSubterraneo = 7,
  Buquetanque = 8,
}

export const tipoTanqueEnumOptions = mapEnumToOptions(TipoTanqueEnum);
