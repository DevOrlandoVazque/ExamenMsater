import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import {
  ListService,
  LocalizationPipe,
  PagedResultDto,
  PermissionDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';

import {
  Confirmation,
  ConfirmationService,
  ModalComponent,
  ModalCloseDirective,
  NgxDatatableDefaultDirective,
  NgxDatatableListDirective,
} from '@abp/ng.theme.shared';

import { NgbDatepickerModule, NgbDateStruct, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import {
  CalidadGasNaturalDto,
  CalidadGasNaturalComponenteDto,
  CreateUpdateCalidadGasNaturalDto,
  GasNaturalService,
} from '../../../proxy/calidades-producto/gas-naturals';

import { InfraestructuraLookupDto } from 'src/app/proxy/unidades-negocio/infraestructuras';
import { tipoComponenteGasNaturalEnumOptions } from 'src/app/proxy/calidades-producto';

@Component({
  selector: 'app-gas-natural',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgxDatatableModule,
    NgbDropdownModule,
    NgbDatepickerModule,
    ModalComponent,
    ModalCloseDirective,
    NgxDatatableDefaultDirective,
    NgxDatatableListDirective,
    PermissionDirective,
    LocalizationPipe,
  ],
  templateUrl: './gas-natural.html',
  styleUrl: './gas-natural.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class GasNatural implements OnInit {
  readonly list = inject(ListService);

  private readonly service = inject(GasNaturalService);

  private readonly fb = inject(FormBuilder);

  private readonly confirmation = inject(ConfirmationService);

  gasNaturales = {} as PagedResultDto<CalidadGasNaturalDto>;

  selected = {} as CalidadGasNaturalDto;

  infraestructuras: InfraestructuraLookupDto[] = [];

  tiposComponente = tipoComponenteGasNaturalEnumOptions;

  form!: FormGroup;

  isModalOpen = false;

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) => this.service.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.gasNaturales = result;
    });

    this.service.getInfraestructuraLookup().subscribe(result => {
      this.infraestructuras = result.items ?? [];
    });
  }

  get componentes(): FormArray {
    return this.form.get('componentes') as FormArray;
  }

  create(): void {
    this.selected = {} as CalidadGasNaturalDto;

    this.buildForm();

    this.isModalOpen = true;
  }

  edit(id: string): void {
    this.service.get(id).subscribe(result => {
      this.selected = result;

      this.buildForm();

      this.isModalOpen = true;
    });
  }

  delete(id: string): void {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status !== Confirmation.Status.confirm) {
        return;
      }

      this.service.delete(id).subscribe(() => {
        this.list.get();
      });
    });
  }

  save(): void {
    if (this.form.invalid) {
      return;
    }

    const input = this.form.value as CreateUpdateCalidadGasNaturalDto;

    const request = this.selected.id
      ? this.service.update(this.selected.id, input)
      : this.service.create(input);

    request.subscribe(() => {
      this.isModalOpen = false;

      this.form.reset();

      this.list.get();
    });
  }

  addComponente(): void {
    this.componentes.push(
      this.fb.group({
        tipoComponente: [null, Validators.required],

        fraccionMolar: [null],

        poderCalorifico: [null],
      }),
    );
  }

  removeComponente(index: number): void {
    this.componentes.removeAt(index);
  }

  private buildForm(): void {
    this.form = this.fb.group({
      infraestructuraId: [this.selected.infraestructuraId ?? null, Validators.required],

      fechaAnalisis: [
        this.selected.fechaAnalisis ? this.parseDate(this.selected.fechaAnalisis) : null,
        Validators.required,
      ],

      componentes: this.fb.array([]),
    });

    if (this.selected.componentes?.length) {
      this.selected.componentes.forEach(c => {
        this.componentes.push(
          this.fb.group({
            tipoComponente: [c.tipoComponente, Validators.required],

            fraccionMolar: [c.fraccionMolar],

            poderCalorifico: [c.poderCalorifico],
          }),
        );
      });
    }
  }

  private parseDate(value: string | Date): NgbDateStruct | null {
    if (!value) {
      return null;
    }

    const date = new Date(value);

    return {
      year: date.getFullYear(),

      month: date.getMonth() + 1,

      day: date.getDate(),
    };
  }
}
