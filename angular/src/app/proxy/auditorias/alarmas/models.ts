import type { AuditedEntityDto } from '@abp/ng.core';
import type { EstatusAlarmaEnum } from './estatus-alarma-enum.enum';

export interface AlarmaDto extends AuditedEntityDto<string> {
  bitacoraId?: string;
  estatus?: EstatusAlarmaEnum;
  fechaYHoraFin?: string | null;
  comentario?: string | null;
}

export interface ApagarAlarmaDto {
  comentario: string;
}

export interface CreateUpdateAlarmaDto {
  bitacoraId: string;
  estatus: EstatusAlarmaEnum;
  fechaYHoraFin?: string | null;
  comentario?: string | null;
}
