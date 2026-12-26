import type { CreateUpdateInfraestructuraDto, InfraestructuraDto } from '../models';
import type { TipoDuctoEnum } from '../../../infraestructuras/ductos/tipo-ducto-enum.enum';

export interface CreateUpdateDuctoDto extends CreateUpdateInfraestructuraDto {
  diametroDucto?: number;
  tipoDucto?: TipoDuctoEnum;
}

export interface DuctoDto extends InfraestructuraDto {
  diametroDucto?: number;
  tipoDucto?: TipoDuctoEnum;
}
