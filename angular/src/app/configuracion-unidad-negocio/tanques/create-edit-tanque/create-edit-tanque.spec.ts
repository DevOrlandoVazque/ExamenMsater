import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditTanque } from './create-edit-tanque';

describe('CreateEditTanque', () => {
  let component: CreateEditTanque;
  let fixture: ComponentFixture<CreateEditTanque>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditTanque]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditTanque);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
