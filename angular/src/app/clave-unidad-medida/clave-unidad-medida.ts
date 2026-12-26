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
} from '@angular/forms'; // add this
import {
  Confirmation,
  NgxDatatableDefaultDirective,
  NgxDatatableListDirective,
  ModalComponent,
  ModalCloseDirective,
  ConfirmationService,
} from '@abp/ng.theme.shared';
import {
  ClaveUnidadMedidaService,
  ClaveUnidadMedidaDto,
} from '../proxy/catalogos-autoridad/unidades-medida';

@Component({
  selector: 'app-clave-unidad-medida',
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
  templateUrl: './clave-unidad-medida.html',
  styleUrl: './clave-unidad-medida.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class ClaveUnidadMedida implements OnInit {
  isModalOpen = false;

  selectedClaveUnidadMedida = {} as ClaveUnidadMedidaDto; // declare selectedBook

  form!: FormGroup; // add this line

  claveUnidadMedida = { items: [], totalCount: 0 } as PagedResultDto<ClaveUnidadMedidaDto>;

  public readonly list = inject(ListService);
  private readonly claveUnidadMedidaService = inject(ClaveUnidadMedidaService);
  private readonly fb = inject(FormBuilder); // inject FormBuilder
  private readonly confirmation = inject(ConfirmationService); // inject the ConfirmationService

  ngOnInit() {
    const claveUnidadMedidaStreamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.claveUnidadMedidaService.getList(query);

    this.list.hookToQuery(claveUnidadMedidaStreamCreator).subscribe(response => {
      this.claveUnidadMedida = response;
    });
  }

  createClaveUnidadMedida() {
    this.selectedClaveUnidadMedida = {} as ClaveUnidadMedidaDto; // reset selectedClaveUnidadMedida
    this.buildForm(); // add this line
    this.isModalOpen = true;
  }

  // Add editClaveUnidadMedida method
  editClaveUnidadMedida(id: string) {
    this.claveUnidadMedidaService.get(id).subscribe(claveUnidadMedida => {
      this.selectedClaveUnidadMedida = claveUnidadMedida;
      this.buildForm();
      this.isModalOpen = true;
    });
  }

  buildForm() {
    this.form = this.fb.group({
      clave: [this.selectedClaveUnidadMedida.clave || null, Validators.required],
      abreviatura: [this.selectedClaveUnidadMedida.abreviatura || null, Validators.required],
      descripcion: [this.selectedClaveUnidadMedida.descripcion || null, Validators.required],
    });
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    const request = this.selectedClaveUnidadMedida.id
      ? this.claveUnidadMedidaService.update(this.selectedClaveUnidadMedida.id, this.form.value)
      : this.claveUnidadMedidaService.create(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }

  delete(id: string) {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status === Confirmation.Status.confirm) {
        this.claveUnidadMedidaService.delete(id).subscribe(() => this.list.get());
      }
    });
  }
}
