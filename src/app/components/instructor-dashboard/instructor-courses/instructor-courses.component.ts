import { Component, OnInit } from '@angular/core';
import { Course } from 'src/app/Models/Course';
import { EmployeeService } from 'src/app/employee.service';
import { AuthService } from 'src/app/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-instructor-courses',
  templateUrl: './instructor-courses.component.html',
  styleUrls: ['./instructor-courses.component.scss']
})
export class InstructorCoursesComponent implements OnInit {
  employeeId: string = '';
  courses: Course[] = [];
  error: string = '';

  constructor(
    private employeeService: EmployeeService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.employeeId = this.auth.getEmployeeId();
    this.getCourses();
  }

 getCourses(): void {
  this.employeeService.getCourses(this.employeeId).subscribe(
    (res: Set<Course>) => {
      this.courses = Array.from(res);  // convert Set to array
    },
    (error: any) => {
      this.error = 'Error fetching courses';
      console.error(error);
    }
  );
}


  goToCourseDetail(courseName: string): void {
    this.router.navigate(['/instructor-course-details', courseName]);
  }
}
