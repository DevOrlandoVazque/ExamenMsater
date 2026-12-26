import type { MovimientoProductoCreateUpdateDto, MovimientoProductoDto } from '../models';
import type { TipoRegistroEntregaEnum } from './tipo-registro-entrega-enum.enum';

export interface CreateUpdateEntregaDto extends MovimientoProductoCreateUpdateDto {
  tipoRegistro?: TipoRegistroEntregaEnum | null;
  volumenEntregado?: number;
  volumenPuntoSalida?: number | null;
}

export interface EntregaDto extends MovimientoProductoDto {
  tipoRegistro?: TipoRegistroEntregaEnum | null;
  volumenEntregado?: number;
  volumenPuntoSalida?: number | null;
}
