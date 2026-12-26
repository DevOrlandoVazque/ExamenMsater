import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, DatePipe, formatDate } from '@angular/common';

import { NgbDatepickerModule, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import {
  ListService,
  LocalizationPipe,
  PagedResultDto,
  PermissionDirective,
  AutofocusDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';

import {
  CardModule,
  Confirmation,
  ConfirmationService,
  ModalComponent,
  ModalCloseDirective,
  NgxDatatableDefaultDirective,
  NgxDatatableListDirective,
} from '@abp/ng.theme.shared';

import {
  BitacoraDto,
  BitacoraService,
  CreateUpdateBitacoraDto,
  tipoEventoBitacoraEnumOptions,
} from '../../proxy/auditorias/bitacoras';

@Component({
  selector: 'app-bitacoras',
  imports: [
    CardModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgbDatepickerModule,
    NgxDatatableModule,

    ModalComponent,
    ModalCloseDirective,

    PermissionDirective,
    LocalizationPipe,

    AutofocusDirective,
    NgxDatatableListDirective,
    NgxDatatableDefaultDirective,

    DatePipe,
  ],
  templateUrl: './bitacoras.html',
  styleUrl: './bitacoras.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Bitacoras implements OnInit {
  public readonly list = inject(ListService);

  private readonly service = inject(BitacoraService);
  private readonly fb = inject(FormBuilder);
  private readonly confirmation = inject(ConfirmationService);

  bitacoras = {
    items: [],
    totalCount: 0,
  } as PagedResultDto<BitacoraDto>;

  selectedBitacora = {} as BitacoraDto;

  form!: FormGroup;

  isModalOpen = false;

  tipoEventos = tipoEventoBitacoraEnumOptions;

  ngOnInit(): void {
    const stream = (query: PagedAndSortedResultRequestDto) => this.service.getList(query);

    this.list.hookToQuery(stream).subscribe(response => {
      this.bitacoras = response;
    });
  }

  create(): void {
    this.selectedBitacora = {} as BitacoraDto;

    this.buildForm();

    this.isModalOpen = true;
  }

  edit(id: string): void {
    this.service.get(id).subscribe(response => {
      this.selectedBitacora = response;

      this.buildForm();

      this.isModalOpen = true;
    });
  }

  delete(id: string): void {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status === Confirmation.Status.confirm) {
        this.service.delete(id).subscribe(() => {
          this.list.get();
        });
      }
    });
  }

  buildForm(): void {
    this.form = this.fb.group({
      fechaYHoraEvento: [
        this.selectedBitacora.fechaYHoraEvento
          ? this.parseDate(this.selectedBitacora.fechaYHoraEvento)
          : null,

        Validators.required,
      ],

      tipoEvento: [this.selectedBitacora.tipoEvento ?? null, Validators.required],

      usuarioResponsable: [this.selectedBitacora.usuarioResponsable ?? ''],

      descripcionEvento: [
        this.selectedBitacora.descripcionEvento ?? '',

        [Validators.required, Validators.minLength(3), Validators.maxLength(4000)],
      ],

      identificacionComponenteAlarma: [this.selectedBitacora.identificacionComponenteAlarma ?? ''],
    });

    // Validación dinámica

    this.form.get('tipoEvento')?.valueChanges.subscribe(tipo => {
      const control = this.form.get('identificacionComponenteAlarma');

      if (tipo >= 7) {
        control?.setValidators([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(256),
        ]);
      } else {
        control?.clearValidators();

        control?.setValue('');
      }

      control?.updateValueAndValidity();
    });

    // Ejecutar al abrir el modal

    this.form.get('tipoEvento')?.updateValueAndValidity();
  }
  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.value;

    const input: CreateUpdateBitacoraDto = {
      ...formValue,

      fechaYHoraEvento: this.formatDate(formValue.fechaYHoraEvento),
    };

    let request = this.service.create(input);

    if (this.selectedBitacora.id) {
      request = this.service.update(this.selectedBitacora.id, input);
    }

    request.subscribe(() => {
      this.isModalOpen = false;

      this.form.reset();

      this.list.get();
    });
  }

  private parseDate(value: string | Date): NgbDateStruct | null {
    if (!value) {
      return null;
    }

    const date = new Date(value);

    if (isNaN(date.getTime())) {
      return null;
    }

    return {
      year: date.getFullYear(),

      month: date.getMonth() + 1,

      day: date.getDate(),
    };
  }

  private formatDate(dateStruct: NgbDateStruct | null): string {
    if (!dateStruct) {
      return '';
    }

    const date = new Date(dateStruct.year, dateStruct.month - 1, dateStruct.day);

    return formatDate(date, "yyyy-MM-dd'T'HH:mm:ss", 'en');
  }
}
