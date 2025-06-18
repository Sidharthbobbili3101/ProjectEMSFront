// // <!-- For Perticular EmployeeID -->
// // import { Component, OnInit } from '@angular/core';
// // import { AuthService } from 'src/app/auth/auth.service';
// // import { EmployeeService } from 'src/app/employee.service';
 
// // @Component({
// //   selector: 'app-admin-reportcard',
// //   templateUrl: './admin-reportcard.component.html',
// //   styleUrls: ['./admin-reportcard.component.scss']
// // })
// // export class AdminReportcardComponent implements OnInit {
// //   employeeId: string | null = '';
// //   interviews: any[] = [];
// //   errorMessage: string = '';
 
// //   constructor(
// //     private employeeService: EmployeeService,
// //     private authService: AuthService
// //   ) {}
 
// //   ngOnInit(): void {
// //     this.employeeId = this.authService.getEmployeeId();
// //     if (this.employeeId) {
// //       this.fetchInterviews(this.employeeId);
// //     } else {
// //       this.errorMessage = 'Employee ID not found in local storage.';
// //     }
// //   }
 
// //   fetchInterviews(employeeId: string): void {
// //     this.employeeService.getInterviewsByEmployeeId(employeeId).subscribe({
// //       next: (response) => {
// //         this.interviews = response;
// //       },
// //       error: (error) => {
// //         this.errorMessage = 'Error fetching interviews. Please try again later.';
// //         console.error('Error:', error);
// //       },
// //     });
// //   }
// // }
 
 
// // import { Component, OnInit } from '@angular/core';
// // import { EmployeeService } from 'src/app/employee.service';
// // import { EmployeeInterview } from 'src/app/Models/EmplopyeeInterview';
 
// // @Component({
// //   selector: 'app-admin-reportcard',
// //   templateUrl: './admin-reportcard.component.html',
// //   styleUrls: ['./admin-reportcard.component.scss']
// // })
// // export class AdminReportcardComponent implements OnInit {
// //   employeeInterviews: EmployeeInterview[] = [];
 
// //   constructor(private employeeService: EmployeeService) {}
 
// //   ngOnInit(): void {
// //     this.getEmployeeInterviews();
// //   }
 
// //   getEmployeeInterviews(): void {
// //     this.employeeService.getAllEmployeeInterviews().subscribe(
// //       (data: EmployeeInterview[]) => {
// //         this.employeeInterviews = data;
// //       },
// //       (error) => {
// //         console.error('Error fetching employee interviews:', error);
// //       }
// //     );
// //   }
// // }
 
// import { Component, OnInit } from '@angular/core';
// import { EmployeeService } from 'src/app/employee.service';
// import { Team } from 'src/app/Models/Team';
 
// @Component({
//   selector: 'app-admin-reportcard',
//   templateUrl:  './admin-reportcard.component.html',
//   styleUrls: ['./admin-reportcard.component.scss'],
// })
// export class AdminReportcardComponent implements OnInit {
//   teams: Team[] = [];
 
//   constructor(private employeeService: EmployeeService) {}
 
//   ngOnInit(): void {
//     this.employeeService.getAllTeam().subscribe(
//     (data: Team[]) => {
//       // enrich teams with computed fields
//       this.teams = data.map(team => {
//   console.log('Team Data:', team);
 
//   let screeningDate = 'N/A';
//   let status = 'Pending';
 
//   if (team.interview && team.interview.length > 0) {
//     const interview = team.interview[0];
//     screeningDate = interview.interviewTime
//       ? new Date(interview.interviewTime).toLocaleDateString('en-IN')
//       : 'N/A';
//     status = interview.status || 'Pending';
//   }
 
//   let teamLeadName = 'N/A';
//   if (team.employee && Array.isArray(team.employee)) {
//     const lead = team.employee.find(e => e.employeeId === team.teamLeadId);
//     if (lead) {
//       teamLeadName = `${lead.firstName} ${lead.lastName}`;
//     }
//   }
 
//   return {
//     ...team,
//     screeningDate,
//     status,
//     teamLeadName
//   };
// });
//     }
//   );
//   }
 
//   viewPerformance(teamId: string): void {
//     alert(`Viewing performance for ${teamId}`);
//   }
// }
 
 
 
 
 
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { TeamScreeningDto } from 'src/app/Models/Team';
 
@Component({
  selector: 'app-admin-reportcard',
  templateUrl: './admin-reportcard.component.html',
  styleUrls: ['./admin-reportcard.component.scss']
})
export class AdminReportcardComponent implements OnInit {
  teams: TeamScreeningDto[] = [];
  selectedTeam: TeamScreeningDto | null = null;
  isPopupVisible: boolean = false;
 
  // ✅ Add this line to resolve the error
  errorMessage: string = '';
 
  constructor(
    private auth: AuthService,
    private employeeService: EmployeeService
  ) {}
 
  ngOnInit(): void {
    this.fetchTeamScreeningData();
  }
 
  fetchTeamScreeningData(): void {
    this.employeeService.getAllTeamScreeningDetails().subscribe({
      next: (data: TeamScreeningDto[]) => {
        this.teams = data;
        this.errorMessage = ''; // clear error if successful
      },
      error: (err) => {
        console.error('Error fetching screening data:', err);
        this.errorMessage = 'Failed to load screening data.';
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
 
 