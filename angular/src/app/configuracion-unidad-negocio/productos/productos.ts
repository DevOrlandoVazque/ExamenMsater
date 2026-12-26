import { Component, inject, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import {
  PagedResultDto,
  ListService,
  LocalizationPipe,
  PermissionDirective,
  PagedAndSortedResultRequestDto,
} from '@abp/ng.core';
import {
  Confirmation,
  ConfirmationService,
  NgxDatatableDefaultDirective,
  NgxDatatableListDirective,
  CardModule,
  ModalComponent,
  ModalCloseDirective,
} from '@abp/ng.theme.shared';
import { NgbDropdownModule, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { ProductoDto, ProductoService } from './../../proxy/unidades-negocio/productos/';

import { CreateEditProducto } from './create-edit-producto/create-edit-producto';

@Component({
  selector: 'app-productos',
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
    CreateEditProducto,
  ],
  templateUrl: './productos.html',
  styleUrl: './productos.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [ListService],
})
export class Productos implements OnInit {
  public readonly list = inject(ListService);

  private readonly productoService = inject(ProductoService);
  private readonly confirmation = inject(ConfirmationService);

  productos = { items: [], totalCount: 0 } as PagedResultDto<ProductoDto>;

  selectedProductoId?: string;

  @ViewChild(CreateEditProducto)
  editor!: CreateEditProducto;

  selectedProducto = {} as ProductoDto;

  isModalOpen = false;

  modalOptions: NgbModalOptions = {
    size: 'xl',
    scrollable: true,
    centered: true,
  };

  ngOnInit(): void {
    const streamCreator = (query: PagedAndSortedResultRequestDto) =>
      this.productoService.getList(query);

    this.list.hookToQuery(streamCreator).subscribe(result => {
      this.productos = result;
    });
  }

  nuevo(): void {
    this.selectedProducto = {} as ProductoDto;
    this.isModalOpen = true;
  }

  editar(id: string): void {
    this.productoService.get(id).subscribe(producto => {
      this.selectedProducto = producto;
      console.log(producto);
      this.isModalOpen = true;
    });
  }

  eliminar(id: string): void {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe(result => {
      if (result === Confirmation.Status.confirm) {
        this.productoService.delete(id).subscribe(() => this.list.get());
      }
    });
  }

  guardar(editor: CreateEditProducto) {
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
