import { mapEnumToOptions } from '@abp/ng.core';

export enum TemperaturaReferenciaEnum {
  Hidrocarburos = 0,
  Petroliferos = 1,
  Desconocido = 2,
}

export const temperaturaReferenciaEnumOptions = mapEnumToOptions(TemperaturaReferenciaEnum);
