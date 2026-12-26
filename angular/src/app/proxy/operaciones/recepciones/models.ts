import type { MovimientoProductoCreateUpdateDto, MovimientoProductoDto } from '../models';
import type { TipoRegistroRecepcionEnum } from './tipo-registro-recepcion-enum.enum';

export interface CreateUpdateRecepcionDto extends MovimientoProductoCreateUpdateDto {
  tipoRegistro?: TipoRegistroRecepcionEnum | null;
  volumenRecepcion?: number;
  volumenPuntoEntrada?: number | null;
}

export interface RecepcionDto extends MovimientoProductoDto {
  tipoRegistro?: TipoRegistroRecepcionEnum | null;
  volumenRecepcion?: number;
  volumenPuntoEntrada?: number | null;
}
