import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoCaracterEnum {
  contratista = 0,
  asignatario = 1,
  permisionario = 2,
  usuario = 3,
}

export const tipoCaracterEnumOptions = mapEnumToOptions(TipoCaracterEnum);
