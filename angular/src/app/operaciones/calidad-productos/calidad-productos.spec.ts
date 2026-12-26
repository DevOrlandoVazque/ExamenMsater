import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalidadProductos } from './calidad-productos';

describe('CalidadProductos', () => {
  let component: CalidadProductos;
  let fixture: ComponentFixture<CalidadProductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalidadProductos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalidadProductos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
