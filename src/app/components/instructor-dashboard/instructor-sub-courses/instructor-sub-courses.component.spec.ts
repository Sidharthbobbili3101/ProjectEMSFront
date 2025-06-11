import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstructorSubCoursesComponent } from './instructor-sub-courses.component';

describe('InstructorSubCoursesComponent', () => {
  let component: InstructorSubCoursesComponent;
  let fixture: ComponentFixture<InstructorSubCoursesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InstructorSubCoursesComponent]
    });
    fixture = TestBed.createComponent(InstructorSubCoursesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
