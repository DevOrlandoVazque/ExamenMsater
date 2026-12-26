import { Component, inject, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import {
  PagedResultDto,
  ListService,
  LocalizationPipe,
  PermissionDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';
import { DatePipe, CurrencyPipe, formatDate } from '@angular/common';
import { CommonModule } from '@angular/common';

import {
  Confirmation,
  ConfirmationService,
  CardModule,
  ModalComponent,
  ModalCloseDirective,
  NgxDatatableDefaultDirective,
  NgxDatatableListDirective,
} from '@abp/ng.theme.shared';
import {
  NgbDropdownModule,
  NgbModalOptions,
  NgbDatepickerModule,
} from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { RecepcionDto, RecepcionService } from '../../proxy/operaciones/recepciones';

import { CreateEditRecepcion } from './create-edit-recepcion/create-edit-recepcion';

@Component({
  selector: 'app-recepciones',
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
    CreateEditRecepcion,
  ],
  templateUrl: './recepciones.html',
  styleUrl: './recepciones.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Recepciones implements OnInit {
  public readonly list = inject(ListService);

  private readonly recepcionService = inject(RecepcionService);
  private readonly confirmation = inject(ConfirmationService);

  recepciones = {
    items: [],
    totalCount: 0,
  } as PagedResultDto<RecepcionDto>;

  selectedRecepcion = {} as RecepcionDto;

  @ViewChild(CreateEditRecepcion)
  editor!: CreateEditRecepcion;

  isModalOpen = false;

  modalOptions: NgbModalOptions = {
    size: 'xl',
    centered: true,
    scrollable: true,
  };

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.recepcionService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.recepciones = result;
    });
  }

  nuevo(): void {
    this.selectedRecepcion = {} as RecepcionDto;
    this.isModalOpen = true;
  }

  editar(id: string): void {
    this.recepcionService.get(id).subscribe(result => {
      this.selectedRecepcion = result;
      this.isModalOpen = true;
    });
  }

  eliminar(id: string): void {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(result => {
      if (result === Confirmation.Status.confirm) {
        this.recepcionService.delete(id).subscribe(() => this.list.get());
      }
    });
  }

  guardar(editor: CreateEditRecepcion): void {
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
