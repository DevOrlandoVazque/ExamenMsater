import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaveSubProducto } from './clave-sub-producto';

describe('ClaveSubProducto', () => {
  let component: ClaveSubProducto;
  let fixture: ComponentFixture<ClaveSubProducto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaveSubProducto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaveSubProducto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
