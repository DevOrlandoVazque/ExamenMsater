import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditDucto } from './create-edit-ducto';

describe('CreateEditDucto', () => {
  let component: CreateEditDucto;
  let fixture: ComponentFixture<CreateEditDucto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditDucto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditDucto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
