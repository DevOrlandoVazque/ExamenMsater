import { Component, inject, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import {
  ListService,
  LocalizationPipe,
  PagedResultDto,
  PermissionDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';
import { DatePipe, CurrencyPipe, formatDate } from '@angular/common';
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
  NgbDropdownModule,
  NgbModalOptions,
  NgbDatepickerModule,
} from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { TanqueDto, TanqueService } from './../../proxy/unidades-negocio/infraestructuras/tanques';

import { CreateEditTanque } from './create-edit-tanque/create-edit-tanque';

@Component({
  selector: 'app-tanques',
  imports: [
    DatePipe,
    NgbDatepickerModule,
    ModalCloseDirective,
    ModalComponent,
    CardModule,
    NgxDatatableModule,
    NgbDropdownModule,
    LocalizationPipe,
    PermissionDirective,
    NgxDatatableDefaultDirective,
    NgxDatatableListDirective,
    CreateEditTanque,
  ],
  templateUrl: './tanques.html',
  styleUrl: './tanques.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Tanques implements OnInit {
  public readonly list = inject(ListService);

  private readonly tanqueService = inject(TanqueService);
  private readonly confirmation = inject(ConfirmationService);

  tanques = { items: [], totalCount: 0 } as PagedResultDto<TanqueDto>;

  selectedTanqueId?: string;

  @ViewChild(CreateEditTanque)
  editor!: CreateEditTanque;

  selectedTanque = {} as TanqueDto;

  isModalOpen = false;

  modalOptions: NgbModalOptions = {
    size: 'xl',
    scrollable: true,
    centered: true,
  };

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.tanqueService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.tanques = result;
    });
  }

  nuevo(): void {
    this.selectedTanque = {} as TanqueDto;
    this.isModalOpen = true;
  }

  editar(id: string): void {
    this.tanqueService.get(id).subscribe(tanque => {
      this.selectedTanque = tanque;
      this.isModalOpen = true;
    });
  }

  eliminar(id: string): void {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(result => {
      if (result === Confirmation.Status.confirm) {
        this.tanqueService.delete(id).subscribe(() => this.list.get());
      }
    });
  }

  guardar(editor: CreateEditTanque): void {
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
