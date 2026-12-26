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

import { EntregaDto, EntregaService } from '../../proxy/operaciones/entregas';

import { CreateEditEntrega } from './create-edit-entrega/create-edit-entrega';

@Component({
  selector: 'app-entregas',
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
    CreateEditEntrega,
  ],
  templateUrl: './entregas.html',
  styleUrl: './entregas.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Entregas implements OnInit {
  public readonly list = inject(ListService);

  private readonly entregaService = inject(EntregaService);
  private readonly confirmation = inject(ConfirmationService);

  entregas = {
    items: [],
    totalCount: 0,
  } as PagedResultDto<EntregaDto>;

  selectedEntrega = {} as EntregaDto;

  @ViewChild(CreateEditEntrega)
  editor!: CreateEditEntrega;

  isModalOpen = false;

  modalOptions: NgbModalOptions = {
    size: 'xl',
    centered: true,
    scrollable: true,
  };

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.entregaService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.entregas = result;
    });
  }

  nuevo(): void {
    this.selectedEntrega = {} as EntregaDto;
    this.isModalOpen = true;
  }

  editar(id: string): void {
    this.entregaService.get(id).subscribe(result => {
      this.selectedEntrega = result;
      this.isModalOpen = true;
    });
  }

  eliminar(id: string): void {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(result => {
      if (result === Confirmation.Status.confirm) {
        this.entregaService.delete(id).subscribe(() => this.list.get());
      }
    });
  }

  guardar(editor: CreateEditEntrega): void {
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
