import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/employee.service';
import { Employee } from 'src/app/Models/Employee';
import { Team } from 'src/app/Models/Team';

@Component({
  selector: 'app-admin-interview',
  templateUrl: './admin-interview.component.html',
  styleUrls: ['./admin-interview.component.scss'],
})
export class AdminInterviewComponent implements OnInit {
  teamName: string = '';
  employeeId: string = '';
  interviewTime: string = '';
  message: string | null = null;
  errorMessage: string | null = null;
  minDate: string = '';
  isTimeValid: boolean = false;

  teams: Team[] = [];
  teamLeads: Employee[] = [];


  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    const now = new Date();
    this.minDate = now.toISOString().slice(0, 16);

    this.loadTeams();
    this.getTeamLeads();
  }

 loadTeams(): void {
  this.employeeService.getAllTeam().subscribe((data) => {
    this.teams = data;
  });
}

getTeamLeads() {
    this.employeeService.getEmployeesByRole("TeamLead").subscribe(
      (data: any) => {
        this.teamLeads = data;
        console.log("teamleads are :", this.teamLeads.length);
      },
      (error: any) => {
        console.log("error in fetching teamleads");
      }
    );
  }


  onSubmit(): void {
    this.message = 'Interview Scheduled Successfully!';
    this.showModal();

    if (this.teamName && this.employeeId && this.interviewTime) {
      const interviewDate = new Date(this.interviewTime);
      const nowIST = this.getIndianTime(new Date());
      const hours = nowIST.getHours();
      const minutes = nowIST.getMinutes();

      if ((hours === 9 && minutes >= 0) || (hours > 9 && hours < 18)) {
        this.isTimeValid = true;
      } else {
        this.isTimeValid = false;
      }

      this.employeeService
        .scheduleInterview(this.teamName, this.employeeId, this.interviewTime)
        .subscribe(
          (response) => {
            this.message = 'Interview scheduled successfully';
            this.errorMessage = null;
          },
          (error) => {
            this.errorMessage = 'Error scheduling the interview. Please try again.';
            this.message = null;
          }
        );
    } else {
      this.errorMessage = 'Please fill all the fields.';
      this.message = null;
    }
  }

  showModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
      modal.classList.add('show');
    }
  }

  closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
      modal.classList.remove('show');
    }
  }

  private getIndianTime(date: Date): Date {
    const utcOffset = 5.5 * 60 * 60 * 1000;
    const utcDate = date.getTime() + date.getTimezoneOffset() * 60 * 1000;
    return new Date(utcDate + utcOffset);
  }
}
