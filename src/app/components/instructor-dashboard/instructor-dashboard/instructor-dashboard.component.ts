import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { Employee } from 'src/app/Models/Employee';

@Component({
  selector: 'app-instructor-dashboard',
  templateUrl: './instructor-dashboard.component.html',
  styleUrls: ['./instructor-dashboard.component.scss']
})
export class InstructorDashboardComponent implements OnInit {
  numberOfTeams: number = 0;
  numberOfEmployees: number = 0;
  employeeId: string | null;
  employee: Employee; 

  constructor(private employeeService: EmployeeService, private auth: AuthService, private router: Router) {}  // Inject Router here

  ngOnInit(): void {
    this.employeeId = this.auth.getEmployeeId();
    if (this.employeeId) {
      this.getTotalTeamsByTeamLead(this.employeeId);
      this.getEmployeeCountByTeamLead(this.employeeId);
       this.getDetailsOfEmployee(this.employeeId); 
    } else {
      console.error('Employee ID not found in local storage.');
    }
  }

  getTotalTeamsByTeamLead(employeeId: string): void {
    this.employeeService.getTotalTeamsByTeamLead(employeeId).subscribe(
      (data) => {
        this.numberOfTeams = data;
        console.log('Number of teams:', this.numberOfTeams);
      },
      (error) => {
        console.error('Error fetching number of teams:', error);
      }
    );
  }

  getEmployeeCountByTeamLead(employeeId: string): void {
    this.employeeService.getEmployeeCountByTeamLead(employeeId).subscribe(
      (data) => {
        this.numberOfEmployees = data;
        console.log('Number of employees:', this.numberOfEmployees);
      },
      (error) => {
        console.error('Error fetching number of employees:', error);
      }
    );
  }

  navigateToInstructorTeams(): void {  // Method to navigate to InstructorTeamsComponent
    this.router.navigate(['/instructor-teams']);
  }

  getDetailsOfEmployee(employeeId: string): void {
    this.employeeService.getEmployeeDetails(employeeId).subscribe(
      (data) => {
        this.employee = data;
        console.log('Profile loaded:', data);
      },
      (error) => console.error('Error fetching profile:', error)
    );
  }
}
