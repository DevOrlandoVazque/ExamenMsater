import type { AuditedEntityDto, EntityDto } from '@abp/ng.core';

export interface CreateUpdateProductoDto {
  subClaveProductoId?: string;
  claveInterna: string;
  nombreInterno: string;
  marcaComercial?: string | null;
  marcaje?: string | null;
  concentracionSustanciaMarcaje?: string | null;
  contieneCombustibleNoFosil?: boolean;
  porcentajeCombustibleNoFosil?: number | null;
  activo?: boolean;
}

export interface ProductoDto extends AuditedEntityDto<string> {
  claveProductoId?: string;
  subClaveProductoId?: string;
  claveProducto?: string;
  subClaveProducto?: string;
  claveInterna?: string;
  nombreInterno?: string;
  marcaComercial?: string | null;
  marcaje?: string | null;
  concentracionSustanciaMarcaje?: string | null;
  contieneCombustibleNoFosil?: boolean;
  porcentajeCombustibleNoFosil?: number | null;
  activo?: boolean;
}

export interface ProductoLookupDto extends EntityDto<string> {
  nombreInterno?: string;
  claveInterna?: string;
  displayName?: string;
}
