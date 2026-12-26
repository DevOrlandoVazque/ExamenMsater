import { TipoClaveInstalacionEnum } from './../../../proxy/catalogos-autoridad/tipo-clave-instalacion-enum.enum';

import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { LocalizationPipe } from '@abp/ng.core';

import { ProductoInfraestructuraLookupDto } from '../../../proxy/unidades-negocio/infraestructuras/models';

import { TanqueDto, TanqueService } from '../../../proxy/unidades-negocio/infraestructuras/tanques';

import { EstadoTanqueEnum, TipoTanqueEnum } from '../../../proxy/infraestructuras/tanques';

import { GenerarClaveInstalacion } from '../generar-clave-instalacion/generar-clave-instalacion';

import { ClaveInstalacionLookupDto } from 'src/app/proxy/catalogos-autoridad/claves-instalacion';

@Component({
  selector: 'app-create-edit-tanque',
  imports: [CommonModule, ReactiveFormsModule, LocalizationPipe, GenerarClaveInstalacion],
  templateUrl: './create-edit-tanque.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './create-edit-tanque.scss',
})
export class CreateEditTanque implements OnChanges {
  @Input()
  tanque!: TanqueDto;

  private readonly fb = inject(FormBuilder);

  private readonly tanqueService = inject(TanqueService);

  productos: ProductoInfraestructuraLookupDto[] = [];

  clavesInstalacion: ClaveInstalacionLookupDto[] = [];

  visibleGenerarClave = false;

  form = this.fb.group({
    // Guid?
    productoId: this.fb.control<string | null>(null),

    // string requerido
    nombreInterno: this.fb.nonNullable.control('', Validators.required),

    // string requerido
    claveIdentificacion: this.fb.nonNullable.control('', Validators.required),

    // string?
    descripcion: this.fb.control<string | null>(null),

    // DateTime requerido
    vigenciaCalibracionTanque: this.fb.nonNullable.control('', Validators.required),

    // decimal requerido
    capacidadTotalTanque: this.fb.nonNullable.control(0, Validators.required),

    // decimal requerido
    capacidadOperativaTanque: this.fb.nonNullable.control(0, Validators.required),

    // decimal requerido
    capacidadUtilTanque: this.fb.nonNullable.control(0, Validators.required),

    // decimal?
    capacidadFondajeTanque: this.fb.control<number | null>(null),

    // decimal requerido
    volumenMinimoOperacion: this.fb.nonNullable.control(0, Validators.required),

    // decimal?
    capacidadGasTalon: this.fb.control<number | null>(null),

    // enum requerido
    estadoTanque: this.fb.nonNullable.control(
      null as unknown as EstadoTanqueEnum,
      Validators.required,
    ),

    // enum requerido
    tipoTanque: this.fb.nonNullable.control(null as unknown as TipoTanqueEnum, Validators.required),

    // bool
    activo: this.fb.nonNullable.control(true),
  });

  constructor() {
    this.tanqueService.getProductoInfraestructuraLookup().subscribe(result => {
      this.productos = result.items ?? [];
    });

    this.form.controls.productoId.valueChanges.subscribe(() => {
      if (!this.esGasNatural) {
        this.form.controls.capacidadGasTalon.reset();
      }
    });

    this.form.controls.capacidadTotalTanque.valueChanges.subscribe(() => {
      this.calcularCapacidadUtil();
    });

    this.form.controls.volumenMinimoOperacion.valueChanges.subscribe(() => {
      this.calcularCapacidadUtil();
    });

    this.tanqueService
      .getLookupByTipoClave(TipoClaveInstalacionEnum.InstalacionesOProcesos)
      .subscribe(result => {
        this.clavesInstalacion = result.items ?? [];
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tanque']) {
      this.cargarFormulario();
    }
  }

  private cargarFormulario(): void {
    if (this.tanque?.id) {
      this.form.patchValue({
        productoId: this.tanque.productoId ?? null,

        nombreInterno: this.tanque.nombreInterno ?? '',

        claveIdentificacion: this.tanque.claveIdentificacion ?? '',

        descripcion: this.tanque.descripcion ?? null,

        vigenciaCalibracionTanque: this.tanque.vigenciaCalibracionTanque ?? '',

        capacidadTotalTanque: this.tanque.capacidadTotalTanque ?? 0,

        capacidadOperativaTanque: this.tanque.capacidadOperativaTanque ?? 0,

        capacidadUtilTanque: this.tanque.capacidadUtilTanque ?? 0,

        capacidadFondajeTanque: this.tanque.capacidadFondajeTanque ?? null,

        volumenMinimoOperacion: this.tanque.volumenMinimoOperacion ?? 0,

        capacidadGasTalon: this.tanque.capacidadGasTalon ?? null,

        estadoTanque: this.tanque.estadoTanque,

        tipoTanque: this.tanque.tipoTanque,

        activo: this.tanque.activo ?? true,
      });
    } else {
      this.form.reset({
        productoId: null,
        nombreInterno: '',
        claveIdentificacion: '',
        descripcion: null,
        vigenciaCalibracionTanque: '',
        capacidadTotalTanque: 0,
        capacidadOperativaTanque: 0,
        capacidadUtilTanque: 0,
        capacidadFondajeTanque: null,
        volumenMinimoOperacion: 0,
        capacidadGasTalon: null,
        estadoTanque: null as unknown as EstadoTanqueEnum,
        tipoTanque: null as unknown as TipoTanqueEnum,
        activo: true,
      });
    }
  }

  private calcularCapacidadUtil(): void {
    const total = this.form.controls.capacidadTotalTanque.value;

    const minimo = this.form.controls.volumenMinimoOperacion.value;

    this.form.controls.capacidadUtilTanque.setValue(total - minimo, {
      emitEvent: false,
    });
  }

  abrirGeneradorClave(): void {
    this.visibleGenerarClave = true;
  }

  claveGenerada(event: { clave: string; tipoTanque: TipoTanqueEnum }): void {
    this.form.patchValue({
      claveIdentificacion: event.clave,
      tipoTanque: event.tipoTanque,
    });
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      return;
    }

    const dto = this.form.getRawValue();

    return this.tanque?.id
      ? this.tanqueService.update(this.tanque.id, dto)
      : this.tanqueService.create(dto);
  }

  get productoSeleccionado() {
    return this.productos.find(x => x.id === this.form.controls.productoId.value);
  }

  get esGasNatural(): boolean {
    return this.productoSeleccionado?.claveProducto === 'PR09';
  }

  get unidadMedida(): string {
    return this.productoSeleccionado?.displayNameUnidadMedida ?? '';
  }
}
