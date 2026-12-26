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
  EntregaDto,
  EntregaService,
  TipoRegistroEntregaEnum,
  tipoRegistroEntregaEnumOptions,
} from '../../../proxy/operaciones/entregas';

import { TemperaturaReferenciaEnum } from '../../../proxy/operaciones/temperatura-referencia-enum.enum';

import { TipoInfraestructuraEnum } from '../../../proxy/infraestructuras/tipo-infraestructura-enum.enum';

import { InfraestructuraLookupDto } from '../../../proxy/unidades-negocio/infraestructuras/models';

@Component({
  selector: 'app-create-edit-entrega',
  imports: [CommonModule, ReactiveFormsModule, LocalizationPipe],
  templateUrl: './create-edit-entrega.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './create-edit-entrega.scss',
})
export class CreateEditEntrega implements OnInit, OnChanges {
  @Input()
  entrega = {} as EntregaDto;

  private readonly fb = inject(FormBuilder);

  private readonly entregaService = inject(EntregaService);

  infraestructuras: InfraestructuraLookupDto[] = [];

  readonly tipoRegistroOptions = tipoRegistroEntregaEnumOptions;

  unidadMedida = '';

  esTanque = false;

  esDucto = false;

  // Valor que se mostrará en el input (15.56 o 20)
  temperaturaMostrar: number | null = null;

  form = this.fb.group({
    tipoRegistro: [null as TipoRegistroEntregaEnum | null],

    infraestructuraId: this.fb.nonNullable.control('', Validators.required),

    fechaHoraInicio: this.fb.nonNullable.control('', Validators.required),

    fechaHoraFin: this.fb.nonNullable.control('', Validators.required),

    temperaturaReferencia: this.fb.nonNullable.control(
      null as unknown as TemperaturaReferenciaEnum,
      Validators.required,
    ),

    presionReferencia: this.fb.nonNullable.control(101.325, Validators.required),

    volumenEntregado: this.fb.nonNullable.control(0, Validators.required),

    volumenInicial: this.fb.control<number | null>(null),

    volumenFinal: this.fb.control<number | null>(null),

    volumenPuntoSalida: this.fb.control<number | null>(null),

    clienteProveedor: this.fb.control<string | null>(null),

    bolNumber: this.fb.control<string | null>(null),
  });

  ngOnInit(): void {
    this.entregaService.getInfraestructuraLookup().subscribe(result => {
      this.infraestructuras = result.items ?? [];

      if (this.entrega?.infraestructuraId) {
        this.onInfraestructuraChange(this.entrega.infraestructuraId);
      }
    });

    this.form.controls.infraestructuraId.valueChanges.subscribe(id => {
      if (id) {
        this.onInfraestructuraChange(id);
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['entrega']) {
      return;
    }

    this.form.patchValue({
      tipoRegistro: this.entrega.tipoRegistro ?? null,

      infraestructuraId: this.entrega.infraestructuraId ?? '',

      fechaHoraInicio: this.entrega.fechaHoraInicio ?? '',

      fechaHoraFin: this.entrega.fechaHoraFin ?? '',

      temperaturaReferencia:
        this.entrega.temperaturaReferencia ?? (null as unknown as TemperaturaReferenciaEnum),

      presionReferencia: this.entrega.presionReferencia ?? 101.325,

      volumenEntregado: this.entrega.volumenEntregado ?? 0,

      volumenInicial: this.entrega.volumenInicial ?? null,

      volumenFinal: this.entrega.volumenFinal ?? null,

      volumenPuntoSalida: this.entrega.volumenPuntoSalida ?? null,

      clienteProveedor: this.entrega.clienteProveedor ?? null,

      bolNumber: this.entrega.bolNumber ?? null,
    });

    this.temperaturaMostrar =
      this.entrega.temperaturaReferencia != null
        ? this.getTemperatura(this.entrega.temperaturaReferencia)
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

    console.log(dto);

    if (this.entrega?.id) {
      return this.entregaService.update(this.entrega.id, dto);
    }

    return this.entregaService.create(dto);
  }
}
