import type { AuditedEntityDto } from '@abp/ng.core';
import type { TipoEventoBitacoraEnum } from './tipo-evento-bitacora-enum.enum';

export interface BitacoraDto extends AuditedEntityDto<string> {
  fechaYHoraEvento?: string;
  tipoEvento?: TipoEventoBitacoraEnum;
  usuarioResponsable?: string;
  descripcionEvento?: string;
  identificacionComponenteAlarma?: string | null;
}

export interface CreateUpdateBitacoraDto {
  fechaYHoraEvento: string;
  tipoEvento: TipoEventoBitacoraEnum;
  usuarioResponsable: string;
  descripcionEvento: string;
  identificacionComponenteAlarma?: string | null;
}
