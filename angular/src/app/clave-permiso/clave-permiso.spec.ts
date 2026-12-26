import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClavePermiso } from './clave-permiso';

describe('ClavePermiso', () => {
  let component: ClavePermiso;
  let fixture: ComponentFixture<ClavePermiso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClavePermiso]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClavePermiso);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
