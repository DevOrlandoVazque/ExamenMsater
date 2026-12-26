import type { CalidadProductoDto, CreateUpdateCalidadProductoDto } from '../models';

export interface CalidadPetroleoDto extends CalidadProductoDto {
  densidad?: number;
  azufre?: number;
}

export interface CreateUpdateCalidadPetroleoDto extends CreateUpdateCalidadProductoDto {
  densidad?: number;
  azufre?: number;
}
