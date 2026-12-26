import { mapEnumToOptions } from '@abp/ng.core';

export enum EstatusAlarmaEnum {
  Encendida = 0,
  Apagada = 1,
}

export const estatusAlarmaEnumOptions = mapEnumToOptions(EstatusAlarmaEnum);
