import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditEntrega } from './create-edit-entrega';

describe('CreateEditEntrega', () => {
  let component: CreateEditEntrega;
  let fixture: ComponentFixture<CreateEditEntrega>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditEntrega]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditEntrega);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
