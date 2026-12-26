import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdateExistenciaDto {
  fechaHoraMedicion: string;
  fechaHoraMedicionAnterior?: string | null;
  volumenExistencias: number;
  infraestructuraId: string;
}

export interface ExistenciaDto extends AuditedEntityDto<string> {
  fechaHoraMedicion?: string;
  fechaHoraMedicionAnterior?: string | null;
  volumenExistencias?: number;
  infraestructuraId?: string;
  nombreInfraestructura?: string;
  unidadMedida?: string | null;
}
