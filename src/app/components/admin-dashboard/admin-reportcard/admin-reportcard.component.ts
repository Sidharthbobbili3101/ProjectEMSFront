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