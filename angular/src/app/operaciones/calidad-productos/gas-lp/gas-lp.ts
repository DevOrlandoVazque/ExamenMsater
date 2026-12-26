import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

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
  CalidadGasLPDto,
  CreateUpdateCalidadGasLPDto,
  GasLPService,
} from '../../../proxy/calidades-producto/gas-lps';

import { InfraestructuraLookupDto } from 'src/app/proxy/unidades-negocio/infraestructuras';

@Component({
  selector: 'app-gas-lp',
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
  templateUrl: './gas-lp.html',
  styleUrl: './gas-lp.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class GasLp implements OnInit {
  readonly list = inject(ListService);

  private readonly service = inject(GasLPService);

  private readonly fb = inject(FormBuilder);

  private readonly confirmation = inject(ConfirmationService);

  gasLps = {} as PagedResultDto<CalidadGasLPDto>;

  selected = {} as CalidadGasLPDto;

  infraestructuras: InfraestructuraLookupDto[] = [];

  form!: FormGroup;

  isModalOpen = false;

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) => this.service.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.gasLps = result;
    });

    this.service.getInfraestructuraLookup().subscribe(result => {
      this.infraestructuras = result.items ?? [];
    });
  }

  create(): void {
    this.selected = {} as CalidadGasLPDto;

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

    const input = this.form.value as CreateUpdateCalidadGasLPDto;

    const request = this.selected.id
      ? this.service.update(this.selected.id, input)
      : this.service.create(input);

    request.subscribe(() => {
      this.isModalOpen = false;

      this.form.reset();

      this.list.get();
    });
  }

  private buildForm(): void {
    this.form = this.fb.group({
      infraestructuraId: [this.selected.infraestructuraId ?? null, Validators.required],

      fechaAnalisis: [
        this.selected.fechaAnalisis ? this.parseDate(this.selected.fechaAnalisis) : null,
        Validators.required,
      ],

      propano: [this.selected.propano ?? null, Validators.required],

      butano: [this.selected.butano ?? null, Validators.required],
    });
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
