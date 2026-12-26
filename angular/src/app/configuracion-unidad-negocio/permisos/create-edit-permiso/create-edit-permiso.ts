import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  FormArray,
  Validators,
} from '@angular/forms';

import {
  Component,
  inject,
  Input,
  OnChanges,
  SimpleChanges,
  ChangeDetectionStrategy,
} from '@angular/core';

import { formatDate, CommonModule } from '@angular/common';

import { NgbDatepickerModule, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { LocalizationPipe } from '@abp/ng.core';

import { GenerarClaveInstalacion } from '../generar-clave-instalacion/generar-clave-instalacion';

import {
  SubComplementoEnum,
  claveReporteEnumOptions,
  ClaveReporteEnum,
  TipoCaracterEnum,
  tipoCaracterEnumOptions,
  tipoComplementoEnumOptions,
  TipoComplementoEnum,
  TipoReporteEnum,
} from 'src/app/proxy/common';

import {
  CreateUpdatePermisoDto,
  PermisoDto,
  PermisoService,
} from '../../../proxy/unidades-negocio/permisos';

import { ClavePermisoLookupDto } from 'src/app/proxy/catalogos-autoridad/claves-permios';

@Component({
  selector: 'app-create-edit-permiso',
  imports: [
    GenerarClaveInstalacion,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgbDatepickerModule,
    NgxDatatableModule,
    NgbDropdownModule,
    LocalizationPipe,
  ],
  templateUrl: './create-edit-permiso.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './create-edit-permiso.scss',
})
export class CreateEditPermiso implements OnChanges {
  @Input() permiso!: PermisoDto;

  private readonly fb = inject(FormBuilder);

  private readonly permisoService = inject(PermisoService);

  readonly claveReporteOptions = claveReporteEnumOptions;

  readonly tipoComplementoOptions = tipoComplementoEnumOptions;

  readonly tipoCaracterOptions = tipoCaracterEnumOptions;

  // Exponer los enums al HTML
  readonly TipoCaracterEnum = TipoCaracterEnum;

  readonly TipoComplementoEnum = TipoComplementoEnum;

  readonly ClaveReporteEnum = ClaveReporteEnum;

  readonly tipoReporteEnum = TipoReporteEnum;

  readonly SubComplementoEnum = SubComplementoEnum;

  visibleGenerarClave = false;

  private cargandoFormulario = false;

  readonly subComplementos = [
    {
      value: SubComplementoEnum.Nacional,
      label: '::Nacional',
    },
    {
      value: SubComplementoEnum.Extranjero,
      label: '::Extranjero',
    },
    {
      value: SubComplementoEnum.Trasvase,
      label: '::Trasvase',
    },
    {
      value: SubComplementoEnum.Dictamen,
      label: '::Dictamen',
    },
    {
      value: SubComplementoEnum.Certificado,
      label: '::Certificado',
    },
    {
      value: SubComplementoEnum.Almacenamiento,
      label: '::Almacenamiento',
    },
    {
      value: SubComplementoEnum.Transporte,
      label: '::Transporte',
    },
    {
      value: SubComplementoEnum.Aclaracion,
      label: '::Aclaracion',
    },
  ];

  clavesPermiso: ClavePermisoLookupDto[] = [];

  // ============================================================
  // FORMULARIO
  // ============================================================

  form = this.fb.group({
    tipoCaracter: this.fb.nonNullable.control(TipoCaracterEnum.contratista),

    complemento: this.fb.control<TipoComplementoEnum | null>(TipoComplementoEnum.Almacenamiento),

    clavePermisoId: this.fb.control<string | null>(null),

    numPermiso: this.fb.control<string | null>(null),

    numContratoOAsignacion: this.fb.control<string | null>(null),

    descripcionInstalacion: this.fb.control<string | null>(null),

    instalacionAlmacenGasNatural: this.fb.control<string | null>(null),

    claveInstalacion: this.fb.control<string | null>(null),

    horaCorte: this.fb.nonNullable.control('00:00'),

    fechaInicio: this.fb.nonNullable.control(''),

    fechaFin: this.fb.nonNullable.control(''),

    claveReporte: this.fb.nonNullable.control(ClaveReporteEnum.EXO),

    tanque: this.fb.nonNullable.control(false),

    ducto: this.fb.nonNullable.control(false),

    pozo: this.fb.nonNullable.control(false),

    dispensario: this.fb.nonNullable.control(false),

    activo: this.fb.nonNullable.control(true),

    configuraciones: this.fb.array([]),
  });

  // ============================================================
  // CONSTRUCTOR
  // ============================================================

  constructor() {
    this.form.controls.tipoCaracter.valueChanges.subscribe(tipo => {
      this.limpiarPorTipoCaracter(tipo);

      if (tipo === TipoCaracterEnum.permisionario) {
        this.cargarClavesPermiso(this.form.controls.complemento.value);
      } else {
        this.clavesPermiso = [];
      }
    });

    this.form.controls.complemento.valueChanges.subscribe(complemento => {
      if (this.form.controls.tipoCaracter.value === TipoCaracterEnum.permisionario) {
        this.cargarClavesPermiso(complemento);
      }
    });

    this.form.controls.clavePermisoId.valueChanges.subscribe(id => {
      this.actualizarNomenclatura(id);
    });
  }

  // ============================================================
  // GENERADOR DE CLAVE
  // ============================================================

  abrirGeneradorClave(): void {
    this.visibleGenerarClave = true;
  }

  claveGenerada(clave: string): void {
    this.form.patchValue({
      claveInstalacion: clave,
    });
  }

  // ============================================================
  // SUBCOMPLEMENTOS
  // ============================================================

  isChecked(index: number, valor: SubComplementoEnum): boolean {
    const grupo = this.configuraciones.at(index);

    if (!grupo) {
      return false;
    }

    const lista = (grupo.get('subComplementos')?.value as SubComplementoEnum[]) ?? [];

    return lista.includes(valor);
  }

  toggleSubComplemento(index: number, valor: SubComplementoEnum, checked: boolean): void {
    const grupo = this.configuraciones.at(index);

    if (!grupo) {
      return;
    }

    const control = grupo.get('subComplementos');

    const lista = [...((control?.value ?? []) as SubComplementoEnum[])];

    if (checked) {
      if (!lista.includes(valor)) {
        lista.push(valor);
      }
    } else {
      const pos = lista.indexOf(valor);

      if (pos >= 0) {
        lista.splice(pos, 1);
      }
    }

    control?.setValue(lista);
  }

  // ============================================================
  // CARGAR FORMULARIO
  // ============================================================

  private cargarFormulario(): void {
    this.cargandoFormulario = true;

    this.configuraciones.clear();

    if (this.permiso?.id) {
      // ----------------------------------------
      // Configuraciones
      // ----------------------------------------

      if (this.permiso.configuraciones?.length) {
        this.permiso.configuraciones.forEach(c => {
          const grupo = this.crearConfiguracion(c.tipoReporte!);

          grupo.patchValue({
            subComplementos: c.subComplementos ?? [],
          });

          this.configuraciones.push(grupo);
        });
      }

      // ----------------------------------------
      // Datos principales
      // ----------------------------------------

      this.form.patchValue(
        {
          tipoCaracter: this.permiso.tipoCaracter ?? TipoCaracterEnum.contratista,

          complemento: this.permiso.complemento ?? TipoComplementoEnum.Almacenamiento,

          clavePermisoId: this.permiso.clavePermisoId ?? null,

          numPermiso: this.permiso.numPermiso ?? null,

          numContratoOAsignacion: this.permiso.numContratoOAsignacion ?? null,

          descripcionInstalacion: this.permiso.descripcionInstalacion ?? null,

          instalacionAlmacenGasNatural: this.permiso.instalacionAlmacenGasNatural ?? null,

          claveInstalacion: this.permiso.claveInstalacion ?? null,

          horaCorte: this.permiso.horaCorte ?? '00:00',

          fechaInicio: this.permiso.fechaInicio
            ? formatDate(this.permiso.fechaInicio, 'yyyy-MM-dd', 'en')
            : '',

          fechaFin: this.permiso.fechaFin
            ? formatDate(this.permiso.fechaFin, 'yyyy-MM-dd', 'en')
            : '',

          claveReporte: this.permiso.claveReporte ?? ClaveReporteEnum.EXO,

          tanque: this.permiso.tanque ?? false,

          ducto: this.permiso.ducto ?? false,

          pozo: this.permiso.pozo ?? false,

          dispensario: this.permiso.dispensario ?? false,

          activo: this.permiso.activo ?? true,
        },

        {
          emitEvent: false,
        },
      );

      // ----------------------------------------
      // Claves de permiso
      // ----------------------------------------

      if (this.permiso.tipoCaracter === TipoCaracterEnum.permisionario) {
        this.permisoService.getLookupByComplemento(this.permiso.complemento!).subscribe(result => {
          this.clavesPermiso = result.items ?? [];

          this.form.controls.clavePermisoId.setValue(this.permiso.clavePermisoId ?? null, {
            emitEvent: false,
          });

          this.cargandoFormulario = false;
        });
      } else {
        this.clavesPermiso = [];

        this.cargandoFormulario = false;
      }
    } else {
      // ======================================================
      // NUEVO
      // ======================================================

      this.form.reset(
        {
          tipoCaracter: TipoCaracterEnum.contratista,

          complemento: TipoComplementoEnum.Almacenamiento,

          clavePermisoId: null,

          claveReporte: ClaveReporteEnum.EXO,

          activo: true,

          tanque: false,

          ducto: false,

          pozo: false,

          dispensario: false,

          horaCorte: '00:00',

          fechaInicio: '',

          fechaFin: '',

          numPermiso: null,

          numContratoOAsignacion: null,

          descripcionInstalacion: null,

          instalacionAlmacenGasNatural: null,

          claveInstalacion: null,
        },

        {
          emitEvent: false,
        },
      );

      // ----------------------------------------
      // Configuraciones por defecto
      // ----------------------------------------

      this.configuraciones.push(this.crearConfiguracion(TipoReporteEnum.Diario));

      this.configuraciones.push(this.crearConfiguracion(TipoReporteEnum.Mensual));

      this.clavesPermiso = [];

      this.cargandoFormulario = false;
    }
  }

  // ============================================================
  // ON CHANGES
  // ============================================================

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['permiso'] && this.permiso) {
      this.cargarFormulario();
    }
  }

  // ============================================================
  // CONFIGURACIONES
  // ============================================================

  private crearConfiguracion(tipoReporte: TipoReporteEnum) {
    return this.fb.group({
      tipoReporte: this.fb.nonNullable.control(tipoReporte),

      subComplementos: this.fb.nonNullable.control<SubComplementoEnum[]>([]),
    });
  }

  get configuraciones(): FormArray {
    return this.form.get('configuraciones') as FormArray;
  }

  // ============================================================
  // LIMPIEZA POR TIPO DE CARACTER
  // ============================================================

  private limpiarPorTipoCaracter(tipo: TipoCaracterEnum | null): void {
    switch (tipo) {
      case TipoCaracterEnum.permisionario:
        this.form.patchValue(
          {
            numContratoOAsignacion: null,

            instalacionAlmacenGasNatural: null,
          },
          {
            emitEvent: false,
          },
        );
        break;

      case TipoCaracterEnum.contratista:
      case TipoCaracterEnum.asignatario:
        this.form.patchValue(
          {
            clavePermisoId: null,

            numPermiso: null,

            instalacionAlmacenGasNatural: null,
          },
          {
            emitEvent: false,
          },
        );
        break;

      case TipoCaracterEnum.usuario:
        this.form.patchValue(
          {
            clavePermisoId: null,

            numPermiso: null,

            numContratoOAsignacion: null,
          },
          {
            emitEvent: false,
          },
        );

        this.clavesPermiso = [];

        break;
    }
  }

  // ============================================================
  // NOMENCLATURA
  // ============================================================

  private actualizarNomenclatura(clavePermisoId: string | null): void {
    if (this.cargandoFormulario) {
      return;
    }

    const permiso = this.clavesPermiso.find(x => x.id === clavePermisoId);

    if (!permiso) {
      return;
    }

    this.form.patchValue(
      {
        numPermiso: permiso.nomenclatura ?? '',
      },
      {
        emitEvent: false,
      },
    );
  }

  // ============================================================
  // CARGAR CLAVES DE PERMISO
  // ============================================================

  private cargarClavesPermiso(complemento: TipoComplementoEnum | null, limpiar = true): void {
    if (limpiar) {
      this.form.patchValue(
        {
          clavePermisoId: null,

          numPermiso: null,
        },
        {
          emitEvent: false,
        },
      );
    }

    if (complemento == null) {
      this.clavesPermiso = [];

      return;
    }

    this.permisoService.getLookupByComplemento(complemento).subscribe(result => {
      this.clavesPermiso = result.items ?? [];

      this.form.controls.clavePermisoId.setValue(this.permiso?.clavePermisoId ?? null, {
        emitEvent: false,
      });
    });
  }

  // ============================================================
  // GUARDAR
  // ============================================================

  save() {
    /*
     * Por ahora no validamos el formulario.
     *
     * getRawValue() produce una estructura compatible
     * con CreateUpdatePermisoDto.
     */
    const dto = this.form.getRawValue() as CreateUpdatePermisoDto;

    return this.permiso?.id
      ? this.permisoService.update(this.permiso.id, dto)
      : this.permisoService.create(dto);
  }

  esRequerido(control: string): boolean {
    return this.form.get(control)?.hasValidator(Validators.required) ?? false;
  }
}
