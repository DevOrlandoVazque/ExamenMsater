import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditProducto } from './create-edit-producto';

describe('CreateEditProducto', () => {
  let component: CreateEditProducto;
  let fixture: ComponentFixture<CreateEditProducto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditProducto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditProducto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
