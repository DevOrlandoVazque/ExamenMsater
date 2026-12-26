import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoClaveInstalacionEnum {
  InstalacionesOProcesos = 0,
  AreasContractualesOAsignaciones = 1,
  ClaveUbicacion = 2,
}

export const tipoClaveInstalacionEnumOptions = mapEnumToOptions(TipoClaveInstalacionEnum);
