import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RmsEmployeeDataComponent } from './rms-employee-data.component';

describe('RmsEmployeeDataComponent', () => {
  let component: RmsEmployeeDataComponent;
  let fixture: ComponentFixture<RmsEmployeeDataComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RmsEmployeeDataComponent]
    });
    fixture = TestBed.createComponent(RmsEmployeeDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
