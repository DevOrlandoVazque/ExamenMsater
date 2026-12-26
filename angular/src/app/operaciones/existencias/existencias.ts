import { Component, inject, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import {
  ListService,
  LocalizationPipe,
  PagedResultDto,
  PermissionDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';

import {
  CardModule,
  Confirmation,
  ConfirmationService,
  ModalCloseDirective,
  ModalComponent,
  NgxDatatableDefaultDirective,
  NgxDatatableListDirective,
} from '@abp/ng.theme.shared';

import {
  NgbDatepickerModule,
  NgbDropdownModule,
  NgbModalOptions,
} from '@ng-bootstrap/ng-bootstrap';

import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { ExistenciaDto, ExistenciaService } from '../../proxy/operaciones/existencias';

import { CreateEditExistencia } from './create-edit-existencia/create-edit-existencia';

@Component({
  selector: 'app-existencias',
  imports: [
    CommonModule,
    DatePipe,
    NgbDatepickerModule,
    CardModule,
    ModalComponent,
    ModalCloseDirective,
    NgxDatatableModule,
    NgbDropdownModule,
    LocalizationPipe,
    PermissionDirective,
    NgxDatatableDefaultDirective,
    NgxDatatableListDirective,
    CreateEditExistencia,
  ],
  templateUrl: './existencias.html',
  styleUrl: './existencias.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Existencias implements OnInit {
  public readonly list = inject(ListService);

  private readonly existenciaService = inject(ExistenciaService);
  private readonly confirmation = inject(ConfirmationService);

  existencias = {
    items: [],
    totalCount: 0,
  } as PagedResultDto<ExistenciaDto>;

  selectedExistencia = {} as ExistenciaDto;

  @ViewChild(CreateEditExistencia)
  editor!: CreateEditExistencia;

  isModalOpen = false;

  modalOptions: NgbModalOptions = {
    size: 'xl',
    centered: true,
    scrollable: true,
  };

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.existenciaService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.existencias = result;
    });
  }

  nuevo(): void {
    this.selectedExistencia = {} as ExistenciaDto;
    this.isModalOpen = true;
  }

  editar(id: string): void {
    this.existenciaService.get(id).subscribe(result => {
      this.selectedExistencia = result;
      this.isModalOpen = true;
    });
  }

  eliminar(id: string): void {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(result => {
      if (result === Confirmation.Status.confirm) {
        this.existenciaService.delete(id).subscribe(() => this.list.get());
      }
    });
  }

  guardar(editor: CreateEditExistencia): void {
    const request = this.editor.save();

    if (!request) {
      return;
    }

    request.subscribe(() => {
      this.isModalOpen = false;
      this.list.get();
    });
  }
}
