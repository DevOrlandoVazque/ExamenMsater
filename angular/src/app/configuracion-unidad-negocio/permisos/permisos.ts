import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  FormArray,
  FormControl,
} from '@angular/forms';
import { Component, inject, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { DatePipe, CurrencyPipe, formatDate } from '@angular/common';
import {
  NgbDatepickerModule,
  NgbDateStruct,
  NgbDropdownModule,
  NgbModalOptions,
} from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import {
  ListService,
  PagedResultDto,
  LocalizationPipe,
  PermissionDirective,
  AutofocusDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';
import {
  ConfirmationService,
  Confirmation,
  NgxDatatableDefaultDirective,
  NgxDatatableListDirective,
  ModalCloseDirective,
  ModalComponent,
  CardModule,
} from '@abp/ng.theme.shared';
import {
  SubComplementoEnum,
  claveReporteEnumOptions,
  ClaveReporteEnum,
  TipoCaracterEnum,
  tipoCaracterEnumOptions,
  tipoComplementoEnumOptions,
  TipoComplementoEnum,
  TipoReporteEnum,
} from 'src/app/proxy/common';

import { PermisoDto, PermisoService } from '../../proxy/unidades-negocio/permisos';
import { CreateEditPermiso } from './create-edit-permiso/create-edit-permiso';

@Component({
  selector: 'app-permisos',
  standalone: true,
  imports: [
    CardModule,
    ModalCloseDirective,
    ModalComponent,
    CommonModule,
    CreateEditPermiso,
    FormsModule,
    ReactiveFormsModule,
    NgbDatepickerModule,
    NgxDatatableModule,
    NgbDropdownModule,
    NgxDatatableListDirective,
    NgxDatatableDefaultDirective,
    PermissionDirective,
    LocalizationPipe,
    DatePipe,
  ],
  templateUrl: './permisos.html',
  styleUrl: './permisos.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Permisos implements OnInit {
  isModalOpen = false;

  @ViewChild(CreateEditPermiso)
  editor!: CreateEditPermiso;

  selectedPermiso = {} as PermisoDto;

  permisos = {} as PagedResultDto<PermisoDto>;

  readonly list = inject(ListService);

  private readonly permisoService = inject(PermisoService);

  private readonly confirmation = inject(ConfirmationService);

  readonly tipoCaracterEnum = TipoCaracterEnum;

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.permisoService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.permisos = result;
    });
  }

  modalOptions: NgbModalOptions = {
    size: 'xl',
    scrollable: true,
    centered: true,
  };

  createPermiso() {
    this.selectedPermiso = {} as PermisoDto;
    this.isModalOpen = true;
  }

  editPermiso(id: string) {
    this.permisoService.get(id).subscribe(result => {
      this.selectedPermiso = result;
      this.isModalOpen = true;
    });
  }

  delete(id: string) {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status === Confirmation.Status.confirm) {
        this.permisoService.delete(id).subscribe(() => this.list.get());
      }
    });
  }

  guardar(editor: CreateEditPermiso) {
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
