import { mapEnumToOptions } from '@abp/ng.core';

export enum SubComplementoEnum {
  Nacional = 0,
  Extranjero = 1,
  Trasvase = 2,
  Dictamen = 3,
  Certificado = 4,
  Almacenamiento = 5,
  Transporte = 6,
  Aclaracion = 7,
}

export const subComplementoEnumOptions = mapEnumToOptions(SubComplementoEnum);
