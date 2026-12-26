import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GasNatural } from './gas-natural';

describe('GasNatural', () => {
  let component: GasNatural;
  let fixture: ComponentFixture<GasNatural>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GasNatural]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GasNatural);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
