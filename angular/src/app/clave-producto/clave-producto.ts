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
import { CurrencyPipe } from '@angular/common';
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
  CardModule,
} from '@abp/ng.theme.shared';

import {
  ClaveProductoService,
  ClaveProductoDto,
} from '../proxy/catalogos-autoridad/claves-producto';

@Component({
  selector: 'app-clave-producto',
  imports: [
    CardModule,
    FormsModule,
    ReactiveFormsModule,
    NgxDatatableModule,
    NgbDropdownModule,
    ModalComponent,
    AutofocusDirective,
    NgxDatatableListDirective,
    NgxDatatableDefaultDirective,
    PermissionDirective,
    ModalCloseDirective,
    LocalizationPipe,
    // CurrencyPipe,
  ],
  templateUrl: './clave-producto.html',
  styleUrl: './clave-producto.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class ClaveProducto implements OnInit {
  isModalOpen = false;

  selectedClaveProducto = {} as ClaveProductoDto;

  form!: FormGroup;

  claveProducto = {
    items: [],
    totalCount: 0,
  } as PagedResultDto<ClaveProductoDto>;

  public readonly list = inject(ListService);

  private readonly claveProductoService = inject(ClaveProductoService);
  private readonly fb = inject(FormBuilder);
  private readonly confirmation = inject(ConfirmationService);

  ngOnInit() {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.claveProductoService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(response => {
      this.claveProducto = response;
    });
  }

  createClaveProducto() {
    this.selectedClaveProducto = {} as ClaveProductoDto;
    this.buildForm();
    this.isModalOpen = true;
  }

  editClaveProducto(id: string) {
    this.claveProductoService.get(id).subscribe(producto => {
      this.selectedClaveProducto = producto;
      this.buildForm();
      this.isModalOpen = true;
    });
  }

  buildForm() {
    this.form = this.fb.group({
      clave: [this.selectedClaveProducto.clave || null, Validators.required],
      descripcion: [this.selectedClaveProducto.descripcion || null, Validators.required],
    });
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    const request = this.selectedClaveProducto.id
      ? this.claveProductoService.update(this.selectedClaveProducto.id, this.form.value)
      : this.claveProductoService.create(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }

  delete(id: string) {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status === Confirmation.Status.confirm) {
        this.claveProductoService.delete(id).subscribe(() => this.list.get());
      }
    });
  }
}
