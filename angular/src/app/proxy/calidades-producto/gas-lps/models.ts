import type { CalidadProductoDto, CreateUpdateCalidadProductoDto } from '../models';

export interface CalidadGasLPDto extends CalidadProductoDto {
  propano?: number;
  butano?: number;
}

export interface CreateUpdateCalidadGasLPDto extends CreateUpdateCalidadProductoDto {
  propano?: number;
  butano?: number;
}
