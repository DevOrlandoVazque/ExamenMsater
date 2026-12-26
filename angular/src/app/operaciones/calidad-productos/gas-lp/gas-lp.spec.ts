import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GasLp } from './gas-lp';

describe('GasLp', () => {
  let component: GasLp;
  let fixture: ComponentFixture<GasLp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GasLp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GasLp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
