import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { NgbDropdownModule, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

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

import {
  GeolocalizacionDto,
  GeolocalizacionService,
} from '../../proxy/unidades-negocio/geolocalizaciones';

@Component({
  selector: 'app-geolocalizaciones',
  imports: [
    CardModule,
    ReactiveFormsModule,
    NgxDatatableModule,
    NgbDropdownModule,
    ModalComponent,
    ModalCloseDirective,
    NgxDatatableDefaultDirective,
    NgxDatatableListDirective,
    PermissionDirective,
    LocalizationPipe,
  ],
  templateUrl: './geolocalizaciones.html',
  styleUrl: './geolocalizaciones.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Geolocalizaciones implements OnInit {
  readonly list = inject(ListService);
  readonly service = inject(GeolocalizacionService);
  readonly fb = inject(FormBuilder);
  readonly confirmation = inject(ConfirmationService);

  geolocalizaciones = {
    items: [],
    totalCount: 0,
  } as PagedResultDto<GeolocalizacionDto>;

  selectedGeolocalizacion = {} as GeolocalizacionDto;

  form!: FormGroup;

  isModalOpen = false;

  modalOptions: NgbModalOptions = {
    size: 'lg',
    backdrop: 'static',
  };

  ngOnInit() {
    this.list
      .hookToQuery((query: PagedAndSortedResultRequestDto) => this.service.getList(query))
      .subscribe(result => {
        this.geolocalizaciones = result;
      });
  }

  nuevo() {
    this.selectedGeolocalizacion = {} as GeolocalizacionDto;
    this.buildForm();
    this.isModalOpen = true;
  }

  editar(id: string) {
    this.service.get(id).subscribe(result => {
      this.selectedGeolocalizacion = result;
      this.buildForm();
      this.isModalOpen = true;
    });
  }

  eliminar(id: string) {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(status => {
      if (status === Confirmation.Status.confirm) {
        this.service.delete(id).subscribe(() => this.list.get());
      }
    });
  }

  buildForm() {
    this.form = this.fb.group({
      geolocalizacionLatitud: [
        this.selectedGeolocalizacion.geolocalizacionLatitud ?? '',
        Validators.required,
      ],
      geolocalizacionLongitud: [
        this.selectedGeolocalizacion.geolocalizacionLongitud ?? '',
        Validators.required,
      ],
      descripcion: [this.selectedGeolocalizacion.descripcion ?? ''],
    });
  }

  guardar() {
    if (this.form.invalid) {
      return;
    }

    const request = this.selectedGeolocalizacion.id
      ? this.service.update(this.selectedGeolocalizacion.id, this.form.value)
      : this.service.create(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }
}
