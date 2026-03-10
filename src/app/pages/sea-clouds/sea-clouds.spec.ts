import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeaClouds } from './sea-clouds';

describe('SeaClouds', () => {
  let component: SeaClouds;
  let fixture: ComponentFixture<SeaClouds>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeaClouds]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeaClouds);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
