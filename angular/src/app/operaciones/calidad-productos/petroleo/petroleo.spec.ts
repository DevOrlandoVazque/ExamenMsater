import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Petroleo } from './petroleo';

describe('Petroleo', () => {
  let component: Petroleo;
  let fixture: ComponentFixture<Petroleo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Petroleo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Petroleo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
