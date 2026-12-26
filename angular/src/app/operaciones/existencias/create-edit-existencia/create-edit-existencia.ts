import { TanqueLookupDto } from './../../../proxy/unidades-negocio/infraestructuras/tanques/models';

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

import { ExistenciaDto, ExistenciaService } from '../../../proxy/operaciones/existencias';

@Component({
  selector: 'app-create-edit-existencia',
  imports: [CommonModule, ReactiveFormsModule, LocalizationPipe],
  templateUrl: './create-edit-existencia.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './create-edit-existencia.scss',
})
export class CreateEditExistencia implements OnInit, OnChanges {
  @Input()
  existencia = {} as ExistenciaDto;

  private readonly fb = inject(FormBuilder);

  private readonly existenciaService = inject(ExistenciaService);

  tanques: TanqueLookupDto[] = [];

  unidadMedida = '';

  form = this.fb.group({
    infraestructuraId: this.fb.nonNullable.control('', Validators.required),

    fechaHoraMedicion: this.fb.nonNullable.control('', Validators.required),

    fechaHoraMedicionAnterior: this.fb.nonNullable.control(''),

    volumenExistencias: this.fb.nonNullable.control(0, Validators.required),
  });

  ngOnInit(): void {
    this.existenciaService.getTanquesLookup().subscribe(result => {
      this.tanques = result.items ?? [];

      if (this.existencia?.infraestructuraId) {
        this.onTanqueChange(this.existencia.infraestructuraId);
      }
    });

    this.form.controls.infraestructuraId.valueChanges.subscribe(id => {
      if (id) {
        this.onTanqueChange(id);
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['existencia']) {
      return;
    }

    this.form.patchValue({
      infraestructuraId: this.existencia.infraestructuraId ?? '',

      fechaHoraMedicion: this.existencia.fechaHoraMedicion ?? '',

      fechaHoraMedicionAnterior: this.existencia.fechaHoraMedicionAnterior ?? '',

      volumenExistencias: this.existencia.volumenExistencias ?? 0,
    });
  }

  private onTanqueChange(id: string): void {
    const tanque = this.tanques.find(x => x.id === id);

    if (!tanque) {
      return;
    }

    this.unidadMedida = tanque.unidadMedida ?? '';
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      return;
    }

    const dto = this.form.getRawValue();

    if (this.existencia?.id) {
      return this.existenciaService.update(this.existencia.id, dto);
    }

    return this.existenciaService.create(dto);
  }
}
