import { mapEnumToOptions } from '@abp/ng.core';

export enum TipoEventoBitacoraEnum {
  EventoNoClasificado = 0,
  AdministracionDelSistema = 1,
  EventosUCC = 2,
  EventosProgramasInformaticos = 3,
  EventosComunicacion = 4,
  OperacionesCotidianas = 5,
  Verificacion = 6,
  DiferenciaBalance = 7,
  ExistenciaIgual = 8,
  ExistenciaNegativa = 9,
  VariacionSinMovimientos = 10,
  SalidasMayoresEntradas = 11,
  CalibracionNoVigente = 12,
  IntentoAlteracion = 13,
  RegistrosDuplicados = 14,
  ProblemasComunicacion = 15,
  FallaMedioAlmacenamiento = 16,
  FallaRedComunicacion = 17,
  FallaEnergia = 18,
  ErrorTransmisionInformacion = 19,
  RechazoInicioSesion = 20,
  ParoEmergencia = 21,
}

export const tipoEventoBitacoraEnumOptions = mapEnumToOptions(TipoEventoBitacoraEnum);
