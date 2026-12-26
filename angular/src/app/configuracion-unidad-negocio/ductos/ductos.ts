import { Component, inject, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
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
import { NgbDropdownModule, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { DuctoDto, DuctoService } from './../../proxy/unidades-negocio/infraestructuras/ductos';

import { CreateEditDucto } from './create-edit-ducto/create-edit-ducto';

@Component({
  selector: 'app-ductos',
  imports: [
    ModalCloseDirective,
    ModalComponent,
    CardModule,
    NgxDatatableModule,
    NgbDropdownModule,
    LocalizationPipe,
    PermissionDirective,
    NgxDatatableDefaultDirective,
    NgxDatatableListDirective,
    CreateEditDucto,
  ],
  templateUrl: './ductos.html',
  styleUrl: './ductos.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Ductos implements OnInit {
  public readonly list = inject(ListService);

  private readonly ductoService = inject(DuctoService);
  private readonly confirmation = inject(ConfirmationService);

  ductos = { items: [], totalCount: 0 } as PagedResultDto<DuctoDto>;

  selectedDuctoId?: string;

  @ViewChild(CreateEditDucto)
  editor!: CreateEditDucto;

  selectedDucto = {} as DuctoDto;

  isModalOpen = false;

  modalOptions: NgbModalOptions = {
    size: 'xl',
    scrollable: true,
    centered: true,
  };

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.ductoService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.ductos = result;
    });
  }

  nuevo(): void {
    this.selectedDucto = {} as DuctoDto;
    this.isModalOpen = true;
  }

  editar(id: string): void {
    this.ductoService.get(id).subscribe(ducto => {
      this.selectedDucto = ducto;
      this.isModalOpen = true;
    });
  }

  eliminar(id: string): void {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(result => {
      if (result === Confirmation.Status.confirm) {
        this.ductoService.delete(id).subscribe(() => this.list.get());
      }
    });
  }

  guardar(editor: CreateEditDucto): void {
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
