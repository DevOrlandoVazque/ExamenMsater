import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfiguracionUnidadNegocio } from './configuracion-unidad-negocio';

describe('ConfiguracionUnidadNegocio', () => {
  let component: ConfiguracionUnidadNegocio;
  let fixture: ComponentFixture<ConfiguracionUnidadNegocio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfiguracionUnidadNegocio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfiguracionUnidadNegocio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
