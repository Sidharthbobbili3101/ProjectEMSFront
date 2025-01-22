import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';

@Component({
  selector: 'app-emp-my-interview',
  templateUrl: './emp-my-interview.component.html',
  styleUrls: ['./emp-my-interview.component.scss']
})
export class EmpMyInterviewComponent implements OnInit {
    employeeId: string | null = '';
    interviews: any[] = [];
    errorMessage: string = '';
  
    constructor(
      private employeeService: EmployeeService,
      private authService: AuthService
    ) {}
  
    ngOnInit(): void {
      this.employeeId = this.authService.getEmployeeId();
      if (this.employeeId) {
        this.fetchInterviews(this.employeeId);
      } else {
        this.errorMessage = 'Employee ID not found in local storage.';
      }
    }
  
    fetchInterviews(employeeId: string): void {
      this.employeeService.getInterviewsByEmployeeId(employeeId).subscribe({
        next: (response) => {
          this.interviews = response;
        },
        error: (error) => {
          this.errorMessage = 'Error fetching interviews. Please try again later.';
          console.error('Error:', error);
        },
      });
    }
  }
  