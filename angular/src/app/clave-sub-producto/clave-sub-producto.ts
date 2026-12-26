import {
  ListService,
  PagedResultDto,
  LocalizationPipe,
  AutofocusDirective,
  PermissionDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';

import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AsyncPipe } from '@angular/common';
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
  ClaveSubProductoService,
  ClaveSubProductoDto,
} from '../proxy/catalogos-autoridad/claves-sub-producto/';

import { ClaveProductoLookupDto } from '../proxy/catalogos-autoridad/claves-producto';
import { ClaveUnidadMedidaLookupDto } from '../proxy/catalogos-autoridad/unidades-medida';

@Component({
  selector: 'app-clave-sub-producto',
  imports: [
    CommonModule,
    AsyncPipe,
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
    PermissionDirective,
  ],
  templateUrl: './clave-sub-producto.html',
  styleUrl: './clave-sub-producto.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class ClaveSubProducto implements OnInit {
  productos$: Observable<ClaveProductoLookupDto[]>;
  unidadesMedida$: Observable<ClaveUnidadMedidaLookupDto[]>;

  isModalOpen = false;

  selectedClaveSubProducto = {} as ClaveSubProductoDto;

  claveSubProducto = { items: [], totalCount: 0 } as PagedResultDto<ClaveSubProductoDto>;

  private readonly claveSubProductoService = inject(ClaveSubProductoService);

  form!: FormGroup; // add this line

  public readonly list = inject(ListService);
  private readonly fb = inject(FormBuilder); // inject FormBuilder
  private readonly confirmation = inject(ConfirmationService); // inject the ConfirmationService

  constructor() {
    this.productos$ = this.claveSubProductoService
      .getClaveProductoLookup()
      .pipe(map(r => r.items ?? []));

    this.unidadesMedida$ = this.claveSubProductoService
      .getClaveUnidadMedidaLookup()
      .pipe(map(r => r.items ?? []));
  }

  ngOnInit() {
    const claveSubProductoStreamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.claveSubProductoService.getList(query);

    this.list.hookToQuery(claveSubProductoStreamCreator).subscribe(response => {
      this.claveSubProducto = response;
    });
  }

  createClaveSubProducto() {
    this.selectedClaveSubProducto = {} as ClaveSubProductoDto;
    this.buildForm();
    this.isModalOpen = true;
  }

  // Add editClaveUnidadMedida method
  editClaveSubProducto(id: string) {
    this.claveSubProductoService.get(id).subscribe(subProducto => {
      this.selectedClaveSubProducto = subProducto;
      this.buildForm();
      this.isModalOpen = true;
    });
  }

  buildForm() {
    this.form = this.fb.group({
      claveProductoId: [this.selectedClaveSubProducto.claveProductoId || null, Validators.required],
      claveUnidadMedidaId: [
        this.selectedClaveSubProducto.claveUnidadMedidaId || null,
        Validators.required,
      ],
      clave: [this.selectedClaveSubProducto.clave || null, Validators.required],
      descripcion: [this.selectedClaveSubProducto.descripcion || null, Validators.required],
    });
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    const request = this.selectedClaveSubProducto.id
      ? this.claveSubProductoService.update(this.selectedClaveSubProducto.id, this.form.value)
      : this.claveSubProductoService.create(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }

  delete(id: string) {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status === Confirmation.Status.confirm) {
        this.claveSubProductoService.delete(id).subscribe(() => this.list.get());
      }
    });
  }
}
