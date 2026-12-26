import { Component, EventEmitter, Input, Output, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { LocalizationPipe } from '@abp/ng.core';
import { ModalComponent } from '@abp/ng.theme.shared';

import { NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';

import { TipoTanqueEnum, tipoTanqueEnumOptions } from '../../../proxy/infraestructuras/tanques';
import { ClaveInstalacionLookupDto } from 'src/app/proxy/catalogos-autoridad/claves-instalacion';

@Component({
  selector: 'app-generar-clave-instalacion',
  imports: [CommonModule, ReactiveFormsModule, ModalComponent, LocalizationPipe],
  templateUrl: './generar-clave-instalacion.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './generar-clave-instalacion.scss',
})
export class GenerarClaveInstalacion {
  @Input() visible = false;

  @Input() claveInstalacion = '';

  @Output() visibleChange = new EventEmitter<boolean>();

  @Output() selected = new EventEmitter<{
    clave: string;
    tipoTanque: TipoTanqueEnum;
  }>();

  @Input()
  clavesInstalacion: ClaveInstalacionLookupDto[] = [];

  private readonly fb = inject(FormBuilder);

  readonly tipoTanqueOptions = tipoTanqueEnumOptions;

  modalOptions: NgbModalOptions = {
    centered: true,
    size: 'lg',
    backdrop: 'static',
  };

  form = this.fb.group({
    tipoTanque: [null as TipoTanqueEnum | null, Validators.required],
    claveInstalacion: [null as string | null, Validators.required],
    numeroTanque: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
  });

  cancelar(): void {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  generar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { tipoTanque, claveInstalacion, numeroTanque } = this.form.getRawValue();

    const clave = `${this.getSatCode(tipoTanque!)}-${claveInstalacion}-${numeroTanque}`;

    this.selected.emit({
      clave,
      tipoTanque: tipoTanque!,
    });

    this.cancelar();
  }

  private getSatCode(tipo: TipoTanqueEnum): string {
    switch (tipo) {
      case TipoTanqueEnum.Tanques:
        return 'TQS';

      case TipoTanqueEnum.Carrotanque:
        return 'CTQ';

      case TipoTanqueEnum.Autotanque:
        return 'ATQ';

      case TipoTanqueEnum.Multimodal:
        return 'MUL';

      case TipoTanqueEnum.Semirremolque:
        return 'SMR';

      case TipoTanqueEnum.CavernaSalina:
        return 'CAS';

      case TipoTanqueEnum.VehiculosAutomotores:
        return 'VEA';

      case TipoTanqueEnum.TanqueSubterraneo:
        return 'STQ';

      case TipoTanqueEnum.Buquetanque:
        return 'BTQ';

      default:
        return '';
    }
  }
}
