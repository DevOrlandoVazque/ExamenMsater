import {
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
  OnInit,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalComponent } from '@abp/ng.theme.shared';
import { LocalizationPipe } from '@abp/ng.core';
import { NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';

import {
  TipoClaveInstalacionEnum,
  tipoClaveInstalacionEnumOptions,
} from '../../../proxy/catalogos-autoridad';

import {
  ClaveInstalacionLookupDto,
  ClaveInstalacionService,
} from '../../../proxy/catalogos-autoridad/claves-instalacion';

@Component({
  selector: 'app-generar-clave-instalacion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent, LocalizationPipe],
  templateUrl: './generar-clave-instalacion.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './generar-clave-instalacion.scss',
})
export class GenerarClaveInstalacion implements OnInit {
  @Input() visible = false;

  @Output() visibleChange = new EventEmitter<boolean>();

  @Output() selected = new EventEmitter<string>();

  private readonly fb = inject(FormBuilder);
  private readonly claveInstalacionService = inject(ClaveInstalacionService);

  readonly tipoClaveOptions = tipoClaveInstalacionEnumOptions;
  readonly TipoClaveInstalacionEnum = TipoClaveInstalacionEnum;

  clavesInstalacion: ClaveInstalacionLookupDto[] = [];

  clavesUbicacion: ClaveInstalacionLookupDto[] = [];

  modalOptions: NgbModalOptions = {
    centered: true,
    size: 'lg',
    backdrop: 'static',
  };

  form = this.fb.group({
    tipoClave: [TipoClaveInstalacionEnum.InstalacionesOProcesos, Validators.required],

    claveUbicacion: [null as string | null],

    claveInstalacion: [null as string | null, Validators.required],

    numeroInstalacion: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
  });

  constructor() {
    this.form.controls.tipoClave.valueChanges.subscribe(tipo => {
      this.cargarCatalogos(tipo);
    });
  }

  ngOnInit(): void {
    this.cargarCatalogos(TipoClaveInstalacionEnum.InstalacionesOProcesos);
  }

  get esInstalacionProceso() {
    return this.form.value.tipoClave === TipoClaveInstalacionEnum.InstalacionesOProcesos;
  }

  get esAreaContractual() {
    return this.form.value.tipoClave === TipoClaveInstalacionEnum.AreasContractualesOAsignaciones;
  }

  get esClaveUbicacion() {
    return this.form.value.tipoClave === TipoClaveInstalacionEnum.ClaveUbicacion;
  }

  cancelar() {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  generar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { tipoClave, claveInstalacion, claveUbicacion, numeroInstalacion } =
      this.form.getRawValue();

    const claveInstalacionItem = this.clavesInstalacion.find(x => x.id === claveInstalacion);

    let clave = '';

    if (tipoClave === TipoClaveInstalacionEnum.AreasContractualesOAsignaciones) {
      const ubicacion = this.clavesUbicacion.find(x => x.id === claveUbicacion);

      clave = `${claveInstalacionItem!.prefijo}-${ubicacion!.prefijo}-${numeroInstalacion}`;
    } else {
      clave = `${claveInstalacionItem!.prefijo}-${numeroInstalacion}`;
    }

    this.selected.emit(clave);

    this.cancelar();
  }

  private cargarCatalogos(tipo: TipoClaveInstalacionEnum | null) {
    this.form.patchValue(
      {
        claveInstalacion: null,
        claveUbicacion: null,
      },
      { emitEvent: false },
    );

    this.clavesInstalacion = [];
    this.clavesUbicacion = [];

    if (tipo == null) {
      return;
    }

    this.claveInstalacionService.getLookupByTipoClave(tipo).subscribe(result => {
      this.clavesInstalacion = result.items ?? [];

      if (tipo === TipoClaveInstalacionEnum.AreasContractualesOAsignaciones) {
        this.claveInstalacionService
          .getLookupByTipoClave(TipoClaveInstalacionEnum.ClaveUbicacion)
          .subscribe(r => {
            this.clavesUbicacion = r.items ?? [];
          });
      }
    });
  }
}
