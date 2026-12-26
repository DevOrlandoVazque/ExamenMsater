import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaveInstalacion } from './clave-instalacion';

describe('ClaveInstalacion', () => {
  let component: ClaveInstalacion;
  let fixture: ComponentFixture<ClaveInstalacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaveInstalacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaveInstalacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
