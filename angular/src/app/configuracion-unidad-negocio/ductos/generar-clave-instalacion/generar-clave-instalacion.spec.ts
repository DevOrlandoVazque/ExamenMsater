import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerarClaveInstalacion } from './generar-clave-instalacion';

describe('GenerarClaveInstalacion', () => {
  let component: GenerarClaveInstalacion;
  let fixture: ComponentFixture<GenerarClaveInstalacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenerarClaveInstalacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerarClaveInstalacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
