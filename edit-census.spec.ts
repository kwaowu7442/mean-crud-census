import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCensus } from './edit-census';

describe('EditCensus', () => {
  let component: EditCensus;
  let fixture: ComponentFixture<EditCensus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCensus],
    }).compileComponents();

    fixture = TestBed.createComponent(EditCensus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
