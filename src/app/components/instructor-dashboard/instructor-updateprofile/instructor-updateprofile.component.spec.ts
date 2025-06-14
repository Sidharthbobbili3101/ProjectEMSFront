import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstructorUpdateprofileComponent } from './instructor-updateprofile.component';

describe('InstructorUpdateprofileComponent', () => {
  let component: InstructorUpdateprofileComponent;
  let fixture: ComponentFixture<InstructorUpdateprofileComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InstructorUpdateprofileComponent]
    });
    fixture = TestBed.createComponent(InstructorUpdateprofileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
