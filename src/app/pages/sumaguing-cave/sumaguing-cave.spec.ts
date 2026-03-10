import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SumaguingCave } from './sumaguing-cave';

describe('SumaguingCave', () => {
  let component: SumaguingCave;
  let fixture: ComponentFixture<SumaguingCave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SumaguingCave]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SumaguingCave);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
