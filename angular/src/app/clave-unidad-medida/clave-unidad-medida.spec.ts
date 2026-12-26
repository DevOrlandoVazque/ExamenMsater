import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaveUnidadMedida } from './clave-unidad-medida';

describe('ClaveUnidadMedida', () => {
  let component: ClaveUnidadMedida;
  let fixture: ComponentFixture<ClaveUnidadMedida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaveUnidadMedida]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaveUnidadMedida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
