import type { AuditedEntityDto, EntityDto } from '@abp/ng.core';
import type { TipoInfraestructuraEnum } from '../../infraestructuras/tipo-infraestructura-enum.enum';
import type { TemperaturaReferenciaEnum } from '../../operaciones/temperatura-referencia-enum.enum';

export interface CreateUpdateInfraestructuraDto {
  productoId?: string | null;
  nombreInterno: string;
  claveIdentificacion: string;
  descripcion?: string | null;
  activo?: boolean;
  capacidadGasTalon?: number | null;
}

export interface InfraestructuraDto extends AuditedEntityDto<string> {
  productoId?: string | null;
  producto?: string | null;
  nombreInterno?: string;
  claveIdentificacion?: string;
  descripcion?: string | null;
  activo?: boolean;
  capacidadGasTalon?: number | null;
}

export interface InfraestructuraLookupDto extends EntityDto<string> {
  nombreInterno?: string;
  tipoInfraestructura?: TipoInfraestructuraEnum;
  temperaturaReferencia?: TemperaturaReferenciaEnum;
  unidadMedida?: string;
}

export interface ProductoInfraestructuraLookupDto extends EntityDto<string> {
  displayName?: string;
  claveProducto?: string;
  claveUnidadMedidaId?: string;
  claveUnidadMedida?: string;
  descripcionClaveUnidadMedida?: string;
  displayNameUnidadMedida?: string;
}
