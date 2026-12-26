import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditExistencia } from './create-edit-existencia';

describe('CreateEditExistencia', () => {
  let component: CreateEditExistencia;
  let fixture: ComponentFixture<CreateEditExistencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditExistencia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditExistencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
