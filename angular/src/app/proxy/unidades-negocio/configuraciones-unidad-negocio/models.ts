import type { EntityDto } from '@abp/ng.core';
import type { TipoCaracterEnum } from '../../common/tipo-caracter-enum.enum';

export interface ConfiguracionUnidadNegocioDto extends EntityDto<string> {
  id?: string;
  nombre?: string;
  razonSocial?: string;
  rfcContribuyente?: string;
  rfcRepresentanteLegal?: string;
  rfcProveedor?: string;
  nombreLogo?: string;
  timeZone?: string;
  claveInstalacion?: string;
  tipoCaracter?: TipoCaracterEnum;
}
