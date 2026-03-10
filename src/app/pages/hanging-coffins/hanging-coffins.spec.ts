import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HangingCoffins } from './hanging-coffins';

describe('HangingCoffins', () => {
  let component: HangingCoffins;
  let fixture: ComponentFixture<HangingCoffins>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HangingCoffins]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HangingCoffins);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
