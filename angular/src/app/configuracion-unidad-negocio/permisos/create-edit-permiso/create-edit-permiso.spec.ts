import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditPermiso } from './create-edit-permiso';

describe('CreateEditPermiso', () => {
  let component: CreateEditPermiso;
  let fixture: ComponentFixture<CreateEditPermiso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditPermiso]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditPermiso);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
