import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

import { PermissionDirective, LocalizationPipe } from '@abp/ng.core';

import { GasNatural } from './gas-natural/gas-natural';
import { GasLp } from './gas-lp/gas-lp';
import { Petroleo } from './petroleo/petroleo';

@Component({
  selector: 'app-calidad-productos',
  imports: [LocalizationPipe, NgbNavModule, PermissionDirective, GasNatural, GasLp, Petroleo],
  templateUrl: './calidad-productos.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './calidad-productos.scss',
})
export class CalidadProductos {
  activeTab = 1;
}
