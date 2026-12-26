import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { LocalizationPipe } from '@abp/ng.core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

import {
  ConfiguracionUnidadNegocioService,
  ConfiguracionUnidadNegocioDto,
} from '../proxy/unidades-negocio/configuraciones-unidad-negocio';

import { Permisos } from './permisos/permisos';
import { Productos } from './productos/productos';
import { Ductos } from './ductos/ductos';
import { Tanques } from './tanques/tanques';
import { Geolocalizaciones } from './geolocalizaciones/geolocalizaciones';

@Component({
  selector: 'app-configuracion-unidad-negocio',
  standalone: true,
  imports: [
    LocalizationPipe,
    Permisos,
    Productos,
    NgbNavModule,
    Ductos,
    Tanques,
    Geolocalizaciones,
  ],
  templateUrl: './configuracion-unidad-negocio.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './configuracion-unidad-negocio.scss',
})
export class ConfiguracionUnidadNegocio implements OnInit {
  configuracion?: ConfiguracionUnidadNegocioDto;

  activeTab = 1;

  private readonly service = inject(ConfiguracionUnidadNegocioService);

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.service.get().subscribe(result => {
      this.configuracion = result;
    });
  }

  get razonSocial(): string {
    return this.configuracion?.razonSocial || this.configuracion?.nombre || 'Sistema';
  }

  get rfcContribuyente(): string {
    return this.configuracion?.rfcContribuyente || 'Sistema';
  }

  get rfcRepresentanteLegal(): string {
    return this.configuracion?.rfcRepresentanteLegal || 'Sistema';
  }

  get rfcProveedor(): string {
    return this.configuracion?.rfcProveedor || 'Sistema';
  }

  get tipoCaracter(): number | null {
    return this.configuracion?.tipoCaracter ?? null;
  }

  get claveInstalacion(): string {
    return this.configuracion?.claveInstalacion || 'Sistema';
  }
}
