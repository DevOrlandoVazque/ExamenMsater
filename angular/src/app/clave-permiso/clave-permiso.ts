import {
  ListService,
  PagedResultDto,
  LocalizationPipe,
  AutofocusDirective,
  PermissionDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';
import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  Confirmation,
  NgxDatatableDefaultDirective,
  NgxDatatableListDirective,
  ModalComponent,
  ModalCloseDirective,
  ConfirmationService,
} from '@abp/ng.theme.shared';
import { ClavePermisoService, ClavePermisoDto } from '../proxy/catalogos-autoridad/claves-permios';
import { tipoComplementoEnumOptions } from '../proxy/common';

@Component({
  selector: 'app-clave-permiso',
  imports: [
    PermissionDirective,
    NgbDropdownModule,
    FormsModule,
    ReactiveFormsModule,
    LocalizationPipe,
    NgxDatatableModule,
    NgxDatatableListDirective,
    NgxDatatableDefaultDirective,
    ModalComponent,
    ModalCloseDirective,
    AutofocusDirective,
  ],
  templateUrl: './clave-permiso.html',
  styleUrl: './clave-permiso.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class ClavePermiso implements OnInit {
  isModalOpen = false;

  selectedClavePermiso = {} as ClavePermisoDto;

  form!: FormGroup;

  clavePermiso = { items: [], totalCount: 0 } as PagedResultDto<ClavePermisoDto>;

  public readonly list = inject(ListService);
  private readonly clavePermisoService = inject(ClavePermisoService);
  private readonly fb = inject(FormBuilder);
  private readonly confirmation = inject(ConfirmationService);
  readonly tipoComplementoOptions = tipoComplementoEnumOptions;

  ngOnInit() {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.clavePermisoService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(response => {
      this.clavePermiso = response;
    });
  }

  createClavePermiso() {
    this.selectedClavePermiso = {} as ClavePermisoDto;
    this.buildForm();
    this.isModalOpen = true;
  }

  editClavePermiso(id: string) {
    this.clavePermisoService.get(id).subscribe(clavePermiso => {
      this.selectedClavePermiso = clavePermiso;
      this.buildForm();
      this.isModalOpen = true;
    });
  }

  buildForm() {
    this.form = this.fb.group({
      clave: [this.selectedClavePermiso.clave || null, Validators.required],
      descripcion: [this.selectedClavePermiso.descripcion || null, Validators.required],
      nomenclatura: [this.selectedClavePermiso.nomenclatura || null],
      restriccion: [this.selectedClavePermiso.restriccion || null],
      tipoComplemento: [this.selectedClavePermiso.tipoComplemento ?? null, Validators.required],
    });
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    const request = this.selectedClavePermiso.id
      ? this.clavePermisoService.update(this.selectedClavePermiso.id, this.form.value)
      : this.clavePermisoService.create(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }

  delete(id: string) {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status === Confirmation.Status.confirm) {
        this.clavePermisoService.delete(id).subscribe(() => this.list.get());
      }
    });
  }
}
