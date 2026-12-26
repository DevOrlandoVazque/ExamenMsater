import type { TipoComponenteGasNaturalEnum } from '../tipo-componente-gas-natural-enum.enum';
import type { CalidadProductoDto, CreateUpdateCalidadProductoDto } from '../models';

export interface CalidadGasNaturalComponenteDto {
  tipoComponente?: TipoComponenteGasNaturalEnum;
  fraccionMolar?: number | null;
  poderCalorifico?: number | null;
}

export interface CalidadGasNaturalDto extends CalidadProductoDto {
  componentes?: CalidadGasNaturalComponenteDto[];
}

export interface CreateUpdateCalidadGasNaturalComponenteDto {
  tipoComponente?: TipoComponenteGasNaturalEnum;
  fraccionMolar?: number | null;
  poderCalorifico?: number | null;
}

export interface CreateUpdateCalidadGasNaturalDto extends CreateUpdateCalidadProductoDto {
  componentes?: CreateUpdateCalidadGasNaturalComponenteDto[];
}
