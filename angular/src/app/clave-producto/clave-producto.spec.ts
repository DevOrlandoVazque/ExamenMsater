import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaveProducto } from './clave-producto';

describe('ClaveProducto', () => {
  let component: ClaveProducto;
  let fixture: ComponentFixture<ClaveProducto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaveProducto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaveProducto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
