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

import { DuctoDto, DuctoService } from '../../../proxy/unidades-negocio/infraestructuras/ductos';

import { ProductoInfraestructuraLookupDto } from '../../../proxy/unidades-negocio/infraestructuras/models';

import { GenerarClaveInstalacion } from '../generar-clave-instalacion/generar-clave-instalacion';

import { TipoDuctoEnum, tipoDuctoEnumOptions } from '../../../proxy/infraestructuras/ductos';

@Component({
  selector: 'app-create-edit-ducto',
  imports: [CommonModule, ReactiveFormsModule, LocalizationPipe, GenerarClaveInstalacion],
  templateUrl: './create-edit-ducto.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './create-edit-ducto.scss',
})
export class CreateEditDucto implements OnChanges {
  @Input()
  ducto!: DuctoDto;

  private readonly fb = inject(FormBuilder);
  private readonly ductoService = inject(DuctoService);

  productos: ProductoInfraestructuraLookupDto[] = [];

  visibleGenerarClave = false;

  readonly tipoDuctoOptions = tipoDuctoEnumOptions;

  form = this.fb.group({
    // Backend: Guid?
    productoId: this.fb.control<string | null>(null),

    // Backend: string requerido
    nombreInterno: this.fb.nonNullable.control('', Validators.required),

    // Backend: string requerido
    claveIdentificacion: this.fb.nonNullable.control('', Validators.required),

    // Backend: string?
    descripcion: this.fb.control<string | null>(null),

    // Backend: decimal requerido
    diametroDucto: this.fb.nonNullable.control(0, Validators.required),

    // Backend: decimal?
    capacidadGasTalon: this.fb.control<number | null>(null),

    // Backend: TipoDuctoEnum requerido
    tipoDucto: this.fb.nonNullable.control(TipoDuctoEnum.Distribucion, Validators.required),

    // Backend: bool
    activo: this.fb.nonNullable.control(true),
  });

  constructor() {
    this.ductoService.getProductoInfraestructuraLookup().subscribe(result => {
      this.productos = result.items ?? [];
    });

    this.form.controls.productoId.valueChanges.subscribe(() => {
      if (!this.esGasNatural) {
        this.form.controls.capacidadGasTalon.reset();
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['ducto']) {
      this.cargarFormulario();
    }
  }

  private cargarFormulario(): void {
    if (this.ducto?.id) {
      this.form.patchValue({
        productoId: this.ducto.productoId ?? null,

        nombreInterno: this.ducto.nombreInterno ?? '',

        claveIdentificacion: this.ducto.claveIdentificacion ?? '',

        descripcion: this.ducto.descripcion ?? null,

        diametroDucto: this.ducto.diametroDucto ?? 0,

        capacidadGasTalon: this.ducto.capacidadGasTalon ?? null,

        tipoDucto: this.ducto.tipoDucto ?? TipoDuctoEnum.Distribucion,

        activo: this.ducto.activo ?? true,
      });

      return;
    }

    this.form.reset({
      productoId: null,
      nombreInterno: '',
      claveIdentificacion: '',
      descripcion: null,
      diametroDucto: 0,
      capacidadGasTalon: null,
      tipoDucto: TipoDuctoEnum.Distribucion,
      activo: true,
    });
  }

  abrirGeneradorClave(): void {
    this.visibleGenerarClave = true;
  }

  claveGenerada(event: { clave: string; tipoDucto: TipoDuctoEnum }): void {
    this.form.patchValue({
      claveIdentificacion: event.clave,
      tipoDucto: event.tipoDucto,
    });
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dto = this.form.getRawValue();

    if (this.ducto?.id) {
      return this.ductoService.update(this.ducto.id, dto);
    }

    return this.ductoService.create(dto);
  }

  get productoSeleccionado(): ProductoInfraestructuraLookupDto | undefined {
    return this.productos.find(x => x.id === this.form.controls.productoId.value);
  }

  get esGasNatural(): boolean {
    return this.productoSeleccionado?.claveProducto === 'PR09';
  }

  get unidadMedida(): string {
    return this.productoSeleccionado?.displayNameUnidadMedida ?? '';
  }
}
