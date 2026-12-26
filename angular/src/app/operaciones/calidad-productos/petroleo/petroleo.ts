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
  CalidadPetroleoDto,
  CreateUpdateCalidadPetroleoDto,
  PetroleoService,
} from '../../../proxy/calidades-producto/petroleos';

import { ProductoInfraestructuraLookupDto } from 'src/app/proxy/unidades-negocio/infraestructuras';
import { InfraestructuraLookupDto } from 'src/app/proxy/unidades-negocio/infraestructuras';

@Component({
  selector: 'app-petroleo',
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
  templateUrl: './petroleo.html',
  styleUrl: './petroleo.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Petroleo implements OnInit {
  readonly list = inject(ListService);

  private readonly service = inject(PetroleoService);

  private readonly fb = inject(FormBuilder);

  private readonly confirmation = inject(ConfirmationService);

  petroleos = {} as PagedResultDto<CalidadPetroleoDto>;

  selected = {} as CalidadPetroleoDto;

  infraestructuras: InfraestructuraLookupDto[] = [];

  form!: FormGroup;

  isModalOpen = false;

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) => this.service.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.petroleos = result;
    });

    this.service.getInfraestructuraLookup().subscribe(result => {
      this.infraestructuras = result.items ?? [];
    });
  }

  create(): void {
    this.selected = {} as CalidadPetroleoDto;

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

    const input = this.form.value as CreateUpdateCalidadPetroleoDto;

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

      densidad: [this.selected.densidad ?? null, Validators.required],

      azufre: [this.selected.azufre ?? null, Validators.required],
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
