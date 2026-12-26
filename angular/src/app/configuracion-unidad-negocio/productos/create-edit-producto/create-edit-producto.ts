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

import { ListResultDto, LocalizationPipe } from '@abp/ng.core';

import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

import {
  ProductoDto,
  ProductoService,
  CreateUpdateProductoDto,
} from '../../../proxy/unidades-negocio/productos';

import { ClaveProductoLookupDto } from '../../../proxy/catalogos-autoridad/claves-producto';

import { ClaveSubProductoLookupDto } from '../../../proxy/catalogos-autoridad/claves-sub-producto';

@Component({
  selector: 'app-create-edit-producto',
  imports: [CommonModule, ReactiveFormsModule, LocalizationPipe, NgbAccordionModule],
  templateUrl: './create-edit-producto.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './create-edit-producto.scss',
})
export class CreateEditProducto implements OnChanges {
  private readonly reglasProducto: Record<
    string,
    {
      marcaComercial: boolean;
      marcaje: boolean;
      concentracionSustanciaMarcaje: boolean;
      contieneCombustibleNoFosil: boolean;
    }
  > = {
    PR07: {
      marcaComercial: true,
      marcaje: true,
      concentracionSustanciaMarcaje: true,
      contieneCombustibleNoFosil: true,
    },

    PR08: {
      marcaComercial: true,
      marcaje: true,
      concentracionSustanciaMarcaje: true,
      contieneCombustibleNoFosil: true,
    },

    PR09: {
      marcaComercial: false,
      marcaje: false,
      concentracionSustanciaMarcaje: false,
      contieneCombustibleNoFosil: false,
    },

    PR10: {
      marcaComercial: false,
      marcaje: false,
      concentracionSustanciaMarcaje: false,
      contieneCombustibleNoFosil: false,
    },

    PR11: {
      marcaComercial: false,
      marcaje: false,
      concentracionSustanciaMarcaje: false,
      contieneCombustibleNoFosil: false,
    },

    PR12: {
      marcaComercial: true,
      marcaje: false,
      concentracionSustanciaMarcaje: false,
      contieneCombustibleNoFosil: true,
    },

    PR13: {
      marcaComercial: false,
      marcaje: false,
      concentracionSustanciaMarcaje: false,
      contieneCombustibleNoFosil: false,
    },
  };

  @Input()
  producto!: ProductoDto;

  private readonly fb = inject(FormBuilder);

  private readonly productoService = inject(ProductoService);

  unidadMedida = '';

  clavesProducto: ClaveProductoLookupDto[] = [];

  subProductos: ClaveSubProductoLookupDto[] = [];

  mostrarMarcaComercial = false;

  mostrarMarcaje = false;

  mostrarConcentracionSustanciaMarcaje = false;

  mostrarContieneCombustibleNoFosil = false;

  /*
   * claveProductoId NO forma parte de CreateUpdateProductoDto.
   *
   * Se mantiene únicamente en el formulario porque se utiliza
   * para cargar los subproductos correspondientes.
   */
  form = this.fb.group({
    claveProductoId: this.fb.control<string | null>(null),

    subClaveProductoId: this.fb.nonNullable.control('', Validators.required),

    claveInterna: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(50)]),

    nombreInterno: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.maxLength(200),
    ]),

    marcaComercial: this.fb.control<string | null>(null, Validators.maxLength(200)),

    marcaje: this.fb.control<string | null>(null, Validators.maxLength(200)),

    concentracionSustanciaMarcaje: this.fb.control<string | null>(null, Validators.maxLength(200)),

    contieneCombustibleNoFosil: this.fb.nonNullable.control(false),

    porcentajeCombustibleNoFosil: this.fb.control<number | null>(null),

    activo: this.fb.nonNullable.control(true),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['producto']) {
      this.buildForm();
    }
  }

  private buildForm(): void {
    this.form.reset({
      claveProductoId: this.producto?.claveProductoId ?? null,

      subClaveProductoId: this.producto?.subClaveProductoId ?? '',

      claveInterna: this.producto?.claveInterna ?? '',

      nombreInterno: this.producto?.nombreInterno ?? '',

      marcaComercial: this.producto?.marcaComercial ?? null,

      marcaje: this.producto?.marcaje ?? null,

      concentracionSustanciaMarcaje: this.producto?.concentracionSustanciaMarcaje ?? null,

      contieneCombustibleNoFosil: this.producto?.contieneCombustibleNoFosil ?? false,

      porcentajeCombustibleNoFosil: this.producto?.porcentajeCombustibleNoFosil ?? null,

      activo: this.producto?.activo ?? true,
    });

    this.cargarClavesProducto();
  }

  private cargarClavesProducto(): void {
    this.productoService
      .getLookup()
      .subscribe((response: ListResultDto<ClaveProductoLookupDto>) => {
        this.clavesProducto = response.items ?? [];

        this.actualizarCamposVisibles();

        if (this.form.controls.claveProductoId.value) {
          this.cargarSubProductos();
        }
      });
  }

  private cargarSubProductos(): void {
    const claveProductoId = this.form.controls.claveProductoId.value;

    if (!claveProductoId) {
      this.subProductos = [];
      this.unidadMedida = '';
      return;
    }

    this.productoService
      .getSubProductos(claveProductoId)
      .subscribe((response: ListResultDto<ClaveSubProductoLookupDto>) => {
        this.subProductos = response.items ?? [];

        this.onSubProductoChange();
      });
  }

  onClaveProductoChange(): void {
    this.form.patchValue({
      subClaveProductoId: '',
    });

    this.subProductos = [];

    this.unidadMedida = '';

    this.actualizarCamposVisibles();

    this.cargarSubProductos();
  }

  private actualizarCamposVisibles(): void {
    const claveProductoId = this.form.controls.claveProductoId.value;

    const clave = this.clavesProducto.find(x => x.id === claveProductoId)?.clave;

    this.mostrarMarcaComercial = false;
    this.mostrarMarcaje = false;
    this.mostrarConcentracionSustanciaMarcaje = false;
    this.mostrarContieneCombustibleNoFosil = false;

    if (!clave) {
      return;
    }

    const regla = this.reglasProducto[clave];

    if (!regla) {
      return;
    }

    this.mostrarMarcaComercial = regla.marcaComercial;

    this.mostrarMarcaje = regla.marcaje;

    this.mostrarConcentracionSustanciaMarcaje = regla.concentracionSustanciaMarcaje;

    this.mostrarContieneCombustibleNoFosil = regla.contieneCombustibleNoFosil;
  }

  onSubProductoChange(): void {
    const subProductoId = this.form.controls.subClaveProductoId.value;

    const subProducto = this.subProductos.find(x => x.id === subProductoId);

    this.unidadMedida = subProducto?.displayNameUnidadMedida ?? '';
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    /*
     * claveProductoId es solamente un campo auxiliar
     * del formulario y NO se envía al backend.
     */
    const formValue = this.form.getRawValue();

    const dto: CreateUpdateProductoDto = {
      subClaveProductoId: formValue.subClaveProductoId,

      claveInterna: formValue.claveInterna,

      nombreInterno: formValue.nombreInterno,

      marcaComercial: formValue.marcaComercial,

      marcaje: formValue.marcaje,

      concentracionSustanciaMarcaje: formValue.concentracionSustanciaMarcaje,

      contieneCombustibleNoFosil: formValue.contieneCombustibleNoFosil,

      porcentajeCombustibleNoFosil: formValue.porcentajeCombustibleNoFosil,

      activo: formValue.activo,
    };

    if (this.producto?.id) {
      return this.productoService.update(this.producto.id, dto);
    }

    return this.productoService.create(dto);
  }

  get productoSeleccionado() {
    const id = this.form.controls.claveProductoId.value;

    return this.clavesProducto.find(x => x.id === id);
  }

  get esGasNatural(): boolean {
    return this.productoSeleccionado?.clave === 'PR09';
  }

  get unidadMedidaActual(): string {
    return this.unidadMedida;
  }
}
