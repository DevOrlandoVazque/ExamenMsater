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
import {
  ClaveInstalacionService,
  ClaveInstalacionDto,
} from '../proxy/catalogos-autoridad/claves-instalacion';
import { tipoClaveInstalacionEnumOptions } from '../proxy/catalogos-autoridad/';

@Component({
  selector: 'app-clave-instalacion',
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
  templateUrl: './clave-instalacion.html',
  styleUrl: './clave-instalacion.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class ClaveInstalacion implements OnInit {
  isModalOpen = false;

  selectedClaveInstalacion = {} as ClaveInstalacionDto;

  form!: FormGroup;

  claveInstalacion = {
    items: [],
    totalCount: 0,
  } as PagedResultDto<ClaveInstalacionDto>;

  tipoClaveOptions = tipoClaveInstalacionEnumOptions;

  public readonly list = inject(ListService);
  private readonly claveInstalacionService = inject(ClaveInstalacionService);
  private readonly fb = inject(FormBuilder);
  private readonly confirmation = inject(ConfirmationService);

  ngOnInit() {
    const claveInstalacionStreamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.claveInstalacionService.getList(query);

    this.list.hookToQuery(claveInstalacionStreamCreator).subscribe(response => {
      this.claveInstalacion = response;
    });
  }

  createClaveInstalacion() {
    this.selectedClaveInstalacion = {} as ClaveInstalacionDto;
    this.buildForm();
    this.isModalOpen = true;
  }

  editClaveInstalacion(id: string) {
    this.claveInstalacionService.get(id).subscribe(claveInstalacion => {
      this.selectedClaveInstalacion = claveInstalacion;
      this.buildForm();
      this.isModalOpen = true;
    });
  }

  buildForm() {
    this.form = this.fb.group({
      prefijo: [this.selectedClaveInstalacion.prefijo || null, Validators.required],
      descripcion: [this.selectedClaveInstalacion.descripcion || null, Validators.required],
      tipoClave: [this.selectedClaveInstalacion.tipoClave ?? null, Validators.required],
    });
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    const request = this.selectedClaveInstalacion.id
      ? this.claveInstalacionService.update(this.selectedClaveInstalacion.id, this.form.value)
      : this.claveInstalacionService.create(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }

  delete(id: string) {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status === Confirmation.Status.confirm) {
        this.claveInstalacionService.delete(id).subscribe(() => this.list.get());
      }
    });
  }
}
