
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/employee.service';
import { SubCourse } from 'src/app/Models/SubCourse';

@Component({
  selector: 'app-instructor-sub-courses',
  templateUrl: './instructor-sub-courses.component.html',
  styleUrls: ['./instructor-sub-courses.component.scss']
})
export class InstructorSubCoursesComponent implements OnInit {
  @Input() courseName: string = '';
  @Output() close = new EventEmitter<void>();
  @Output() subCoursesAdded = new EventEmitter<SubCourse[]>();

  availableSubcourses: SubCourse[] = [];
  selectedSubcourses: SubCourse[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.employeeService.getAllSubCourses().subscribe(
      (res: SubCourse[]) => {
        // Filter subcourses not yet added to this course
        this.availableSubcourses = res.filter(sc => sc.course?.courseName !== this.courseName);
      },
      err => console.error('Error fetching subcourses', err)
    );
  }

  onCheckboxChange(event: any, sub: SubCourse): void {
    if (event.target.checked) {
      this.selectedSubcourses.push(sub);
    } else {
      this.selectedSubcourses = this.selectedSubcourses.filter(s => s !== sub);
    }
  }

  addSelectedSubcourses(): void {
  if (this.courseName && this.selectedSubcourses.length > 0) {
    this.employeeService.addSubCoursesToCourse(this.courseName, this.selectedSubcourses).subscribe(
      (addedSubCourses: SubCourse[]) => {
        this.subCoursesAdded.emit(addedSubCourses); // Emit updated subcourses back to parent
        this.close.emit(); // Close modal
      },
      (error) => {
        console.error('Error while adding subcourses:', error);
      }
    );
  } else {
    alert('Please select at least one subcourse to add.');
  }
}

}
