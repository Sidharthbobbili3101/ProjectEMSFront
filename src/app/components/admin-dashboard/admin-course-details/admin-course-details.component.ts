import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/employee.service';
import { Course } from 'src/app/Models/Course';
import { SubCourse } from 'src/app/Models/SubCourse';

@Component({
  selector: 'app-admin-course-details',
  templateUrl: './admin-course-details.component.html',
  styleUrls: ['./admin-course-details.component.scss']
})
export class AdminCourseDetailsComponent implements OnInit {
  course: Course | null = null;
  courseName: string = '';
  showAddModal: boolean = false;
// <<<<<<< HEAD
  totalSubCourseDuration: number = 0; // ADD THIS
// =======
// >>>>>>> 36abd1b798fde905289a15073290cfe09243b1d2

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.courseName = this.route.snapshot.params['courseName'];
    this.getCourseDetails(this.courseName);
  }

  getCourseDetails(courseName: string): void {
    this.employeeService.getSubcourseByCourseName(courseName).subscribe(
      (data: Course) => {
        this.course = data;
// <<<<<<< HEAD
        this.calculateTotalSubCourseDuration(); // CALCULATE AFTER FETCH
// =======
        // console.log(this.course);
// >>>>>>> 36abd1b798fde905289a15073290cfe09243b1d2
      },
      (error) => {
        console.error('Error in fetching course details', error);
      }
    );
  }

// <<<<<<< HEAD
  calculateTotalSubCourseDuration(): void {
    if (this.course?.subCourses) {
      this.totalSubCourseDuration = this.course.subCourses.reduce((total, sub) => total + sub.subCourseDuration, 0);
    } else {
      this.totalSubCourseDuration = 0;
    }
  }

// =======
// >>>>>>> 36abd1b798fde905289a15073290cfe09243b1d2
  openAddSubCourseModal(): void {
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  handleSubCoursesAdded(newSubCourses: SubCourse[]): void {
    if (this.course) {
      this.course.subCourses = [...(this.course.subCourses || []), ...newSubCourses];
// <<<<<<< HEAD
      this.calculateTotalSubCourseDuration(); // Recalculate on add
// =======
// >>>>>>> 36abd1b798fde905289a15073290cfe09243b1d2
    }
  }
}

//   course:Course;
//   courseName:string;
//   constructor(private employeeService:EmployeeService,private  router:Router,private route:ActivatedRoute) { }
//   ngOnInit(): void {
//     this.courseName=this.route.snapshot.params['courseName'];
//     this.getCourseDetails(this.courseName);
//   }
// getCourseDetails(courseName:string){
// this.employeeService.getCourseByCourseName(courseName).subscribe(
//   (data:Course)=>{
//     this.course=data;
//     console.log(this.course);
//   },
//   (error:any)=>{
//     console.log("error in fetching course details",error);
//   });
// }
// }
