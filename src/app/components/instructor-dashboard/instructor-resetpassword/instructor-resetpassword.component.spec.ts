import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstructorResetpasswordComponent } from './instructor-resetpassword.component';

describe('InstructorResetpasswordComponent', () => {
  let component: InstructorResetpasswordComponent;
  let fixture: ComponentFixture<InstructorResetpasswordComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InstructorResetpasswordComponent]
    });
    fixture = TestBed.createComponent(InstructorResetpasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
