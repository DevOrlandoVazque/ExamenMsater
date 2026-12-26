import type { TemperaturaReferenciaEnum } from './temperatura-referencia-enum.enum';
import type { AuditedEntityDto } from '@abp/ng.core';

export interface MovimientoProductoCreateUpdateDto {
  fechaHoraInicio: string;
  fechaHoraFin: string;
  temperaturaReferencia: TemperaturaReferenciaEnum;
  presionReferencia?: number;
  volumenInicial?: number | null;
  volumenFinal?: number | null;
  infraestructuraId: string;
  clienteProveedor?: string | null;
  bolNumber?: string | null;
}

export interface MovimientoProductoDto extends AuditedEntityDto<string> {
  fechaHoraInicio?: string;
  fechaHoraFin?: string;
  temperaturaReferencia?: TemperaturaReferenciaEnum;
  temperaturaReferenciaTexto?: string;
  presionReferencia?: number;
  presionReferenciaTexto?: string;
  volumenInicial?: number | null;
  volumenFinal?: number | null;
  infraestructuraId?: string;
  nombreInfraestructura?: string;
  clienteProveedor?: string | null;
  bolNumber?: string | null;
  unidadMedida?: string | null;
}
