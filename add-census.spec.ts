import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCensus } from './add-census';

describe('AddCensus', () => {
  let component: AddCensus;
  let fixture: ComponentFixture<AddCensus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddCensus],
    }).compileComponents();

    fixture = TestBed.createComponent(AddCensus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
