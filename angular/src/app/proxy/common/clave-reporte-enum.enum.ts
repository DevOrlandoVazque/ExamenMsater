import { mapEnumToOptions } from '@abp/ng.core';

export enum ClaveReporteEnum {
  EXO = 0,
  ALM = 1,
  DIS = 2,
  CMN = 3,
  PGN = 4,
  USP = 5,
  REF = 6,
  EXT = 7,
  CON = 8,
  DEN = 9,
  RGN = 10,
  LON = 11,
  TRA = 12,
  AGA = 13,
}

export const claveReporteEnumOptions = mapEnumToOptions(ClaveReporteEnum);
