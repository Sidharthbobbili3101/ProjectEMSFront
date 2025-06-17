import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminSubCoursesComponent } from './admin-sub-courses.component';

describe('AdminSubCoursesComponent', () => {
  let component: AdminSubCoursesComponent;
  let fixture: ComponentFixture<AdminSubCoursesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminSubCoursesComponent]
    });
    fixture = TestBed.createComponent(AdminSubCoursesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
