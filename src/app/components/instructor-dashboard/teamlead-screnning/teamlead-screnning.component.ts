// import { Component, OnInit } from '@angular/core';
// import { AuthService } from 'src/app/auth/auth.service';
// import { EmployeeService } from 'src/app/employee.service';

// @Component({
//   selector: 'app-teamlead-screnning',
//   templateUrl: './teamlead-screnning.component.html',
//   styleUrls: ['./teamlead-screnning.component.scss']
// })
// export class TeamleadScrenningComponent implements OnInit {
//     employeeId: string | null = '';
//     interviews: any[] = [];
//     errorMessage: string = '';
  
//     constructor(
//       private employeeService: EmployeeService,
//       private authService: AuthService
//     ) {}
  
//     ngOnInit(): void {
//       this.employeeId = this.authService.getEmployeeId();
//       if (this.employeeId) {
//         this.fetchInterviews(this.employeeId);
//       } else {
//         this.errorMessage = 'Employee ID not found in local storage.';
//       }
//     }
  
//     fetchInterviews(employeeId: string): void {
//       this.employeeService.getInterviewsByEmployeeId(employeeId).subscribe({
//         next: (response) => {
//           this.interviews = response;
//         },
//         error: (error) => {
//           this.errorMessage = 'Error fetching interviews. Please try again later.';
//           console.error('Error:', error);
//         },
//       });
//     }
//   }
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { TeamScreeningDto } from 'src/app/Models/Team';

@Component({
  selector: 'app-teamlead-screnning',
  templateUrl: './teamlead-screnning.component.html',
  styleUrls: ['./teamlead-screnning.component.scss']
})
export class TeamleadScrenningComponent implements OnInit {
  teams: TeamScreeningDto[] = [];
  selectedTeam: TeamScreeningDto | null = null;
  isPopupVisible: boolean = false;
  errorMessage: string = '';

  constructor(
    private auth: AuthService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    const employeeId = this.auth.getEmployeeId();
    if (employeeId) {
      this.fetchTeamScreeningData(employeeId);
    } else {
      this.errorMessage = 'Employee ID not found.';
    }
  }

  fetchTeamScreeningData(employeeId: string): void {
    this.employeeService.getTeamScreeningDetails(employeeId).subscribe({
      next: (data) => {
        this.teams = data;
      },
      error: (error) => {
        this.errorMessage = 'Error fetching screening data.';
        console.error(error);
      }
    });
  }

  viewPerformance(team: TeamScreeningDto): void {
    this.selectedTeam = team;
    this.isPopupVisible = true;
  }

  closePopup(): void {
    this.isPopupVisible = false;
    this.selectedTeam = null;
  }
}
