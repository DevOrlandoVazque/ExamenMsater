import { Component, EventEmitter, Input, Output, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalComponent } from '@abp/ng.theme.shared';
import { LocalizationPipe } from '@abp/ng.core';
import { NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';

import { TipoDuctoEnum, tipoDuctoEnumOptions } from '../../../proxy/infraestructuras/ductos';

@Component({
  selector: 'app-generar-clave-instalacion',
  imports: [CommonModule, ReactiveFormsModule, ModalComponent, LocalizationPipe],
  templateUrl: './generar-clave-instalacion.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './generar-clave-instalacion.scss',
})
export class GenerarClaveInstalacion {
  @Input() visible = false;

  @Output() visibleChange = new EventEmitter<boolean>();

  @Output() selected = new EventEmitter<{
    clave: string;
    tipoDucto: TipoDuctoEnum;
  }>();

  private readonly fb = inject(FormBuilder);

  readonly tipoDuctoOptions = tipoDuctoEnumOptions;

  modalOptions: NgbModalOptions = {
    centered: true,
    size: 'lg',
    backdrop: 'static',
  };

  form = this.fb.group({
    tipoDucto: [TipoDuctoEnum.Transporte, Validators.required],

    numeroDucto: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
  });

  cancelar() {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  generar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { tipoDucto, numeroDucto } = this.form.getRawValue();

    const clave = `DUC-${this.getSatCode(tipoDucto!)}-${numeroDucto}`;

    this.selected.emit({
      clave,
      tipoDucto: tipoDucto!,
    });

    this.cancelar();
  }

  private getSatCode(tipo: TipoDuctoEnum): string {
    switch (tipo) {
      case TipoDuctoEnum.Transporte:
        return 'TRA';
      case TipoDuctoEnum.Distribucion:
        return 'DIS';
      case TipoDuctoEnum.EntradaAlmacenamiento:
        return 'ETA';
      case TipoDuctoEnum.Descarga:
        return 'DES';
      case TipoDuctoEnum.SalidaAlmacenamiento:
        return 'SDA';
      case TipoDuctoEnum.Carga:
        return 'CAR';
      default:
        return '';
    }
  }
}
