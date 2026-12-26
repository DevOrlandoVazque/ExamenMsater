import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Geolocalizaciones } from './geolocalizaciones';

describe('Geolocalizaciones', () => {
  let component: Geolocalizaciones;
  let fixture: ComponentFixture<Geolocalizaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Geolocalizaciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Geolocalizaciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
