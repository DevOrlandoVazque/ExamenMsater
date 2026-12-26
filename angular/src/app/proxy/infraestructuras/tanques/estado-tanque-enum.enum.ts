import { mapEnumToOptions } from '@abp/ng.core';

export enum EstadoTanqueEnum {
  EnOperacion = 0,
  FueraDeOperacion = 1,
}

export const estadoTanqueEnumOptions = mapEnumToOptions(EstadoTanqueEnum);
