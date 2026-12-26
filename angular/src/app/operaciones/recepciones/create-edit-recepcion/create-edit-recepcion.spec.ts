import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditRecepcion } from './create-edit-recepcion';

describe('CreateEditRecepcion', () => {
  let component: CreateEditRecepcion;
  let fixture: ComponentFixture<CreateEditRecepcion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditRecepcion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditRecepcion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
