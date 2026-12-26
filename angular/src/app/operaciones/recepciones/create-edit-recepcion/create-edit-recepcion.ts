import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { LocalizationPipe } from '@abp/ng.core';

import {
  RecepcionDto,
  RecepcionService,
  TipoRegistroRecepcionEnum,
  tipoRegistroRecepcionEnumOptions,
} from '../../../proxy/operaciones/recepciones';

import { TemperaturaReferenciaEnum } from '../../../proxy/operaciones/temperatura-referencia-enum.enum';

import { TipoInfraestructuraEnum } from '../../../proxy/infraestructuras/tipo-infraestructura-enum.enum';

import { InfraestructuraLookupDto } from '../../../proxy/unidades-negocio/infraestructuras/models';

@Component({
  selector: 'app-create-edit-recepcion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LocalizationPipe],
  templateUrl: './create-edit-recepcion.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './create-edit-recepcion.scss',
})
export class CreateEditRecepcion implements OnInit, OnChanges {
  @Input()
  recepcion = {} as RecepcionDto;

  private readonly fb = inject(FormBuilder);

  private readonly recepcionService = inject(RecepcionService);

  infraestructuras: InfraestructuraLookupDto[] = [];

  readonly tipoRegistroOptions = tipoRegistroRecepcionEnumOptions;

  unidadMedida = '';

  esTanque = false;

  esDucto = false;

  // Valor que se mostrará en el input (15.56 o 20)
  temperaturaMostrar: number | null = null;

  form = this.fb.group({
    tipoRegistro: [null as TipoRegistroRecepcionEnum | null],

    infraestructuraId: this.fb.nonNullable.control('', Validators.required),

    fechaHoraInicio: this.fb.nonNullable.control('', Validators.required),

    fechaHoraFin: this.fb.nonNullable.control('', Validators.required),

    temperaturaReferencia: this.fb.nonNullable.control(
      null as unknown as TemperaturaReferenciaEnum,
      Validators.required,
    ),

    presionReferencia: this.fb.nonNullable.control(101.325, Validators.required),

    volumenRecepcion: this.fb.nonNullable.control(0, Validators.required),

    volumenInicial: this.fb.control<number | null>(null),

    volumenFinal: this.fb.control<number | null>(null),

    volumenPuntoEntrada: this.fb.control<number | null>(null),

    clienteProveedor: this.fb.control<string | null>(null),

    bolNumber: this.fb.control<string | null>(null),
  });

  ngOnInit(): void {
    this.recepcionService.getInfraestructuraLookup().subscribe(result => {
      this.infraestructuras = result.items ?? [];

      if (this.recepcion?.infraestructuraId) {
        this.onInfraestructuraChange(this.recepcion.infraestructuraId);
      }
    });

    this.form.controls.infraestructuraId.valueChanges.subscribe(id => {
      if (id) {
        this.onInfraestructuraChange(id);
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['recepcion']) {
      return;
    }

    this.form.patchValue({
      tipoRegistro: this.recepcion.tipoRegistro ?? null,

      infraestructuraId: this.recepcion.infraestructuraId ?? '',

      fechaHoraInicio: this.recepcion.fechaHoraInicio ?? '',

      fechaHoraFin: this.recepcion.fechaHoraFin ?? '',

      temperaturaReferencia:
        this.recepcion.temperaturaReferencia ?? (null as unknown as TemperaturaReferenciaEnum),

      presionReferencia: this.recepcion.presionReferencia ?? 101.325,

      volumenRecepcion: this.recepcion.volumenRecepcion ?? 0,

      volumenInicial: this.recepcion.volumenInicial ?? null,

      volumenFinal: this.recepcion.volumenFinal ?? null,

      volumenPuntoEntrada: this.recepcion.volumenPuntoEntrada ?? null,

      clienteProveedor: this.recepcion.clienteProveedor ?? null,

      bolNumber: this.recepcion.bolNumber ?? null,
    });

    this.temperaturaMostrar =
      this.recepcion.temperaturaReferencia != null
        ? this.getTemperatura(this.recepcion.temperaturaReferencia)
        : null;
  }

  private onInfraestructuraChange(id: string): void {
    const infraestructura = this.infraestructuras.find(x => x.id === id);

    if (!infraestructura) {
      return;
    }

    this.unidadMedida = infraestructura.unidadMedida ?? '';

    this.esTanque = infraestructura.tipoInfraestructura === TipoInfraestructuraEnum.Tanque;

    this.esDucto = infraestructura.tipoInfraestructura === TipoInfraestructuraEnum.Ducto;

    if (infraestructura.temperaturaReferencia != null) {
      this.form.patchValue({
        temperaturaReferencia: infraestructura.temperaturaReferencia,
      });

      this.temperaturaMostrar = this.getTemperatura(infraestructura.temperaturaReferencia);
    }
  }

  private getTemperatura(tipo: TemperaturaReferenciaEnum): number {
    switch (tipo) {
      case TemperaturaReferenciaEnum.Hidrocarburos:
        return 15.56;

      case TemperaturaReferenciaEnum.Petroliferos:
        return 20;

      default:
        return 20;
    }
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      return;
    }

    const dto = this.form.getRawValue();

    if (this.recepcion?.id) {
      return this.recepcionService.update(this.recepcion.id, dto);
    }

    return this.recepcionService.create(dto);
  }
}
