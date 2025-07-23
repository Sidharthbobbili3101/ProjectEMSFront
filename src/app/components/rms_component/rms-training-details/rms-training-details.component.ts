import { Component, OnInit } from '@angular/core';
import { EmployeeTeamDto } from 'src/app/Models/EmployeeTeamDto';
import { RmsServiceService } from '../rms-service.service';

@Component({
  selector: 'app-rms-training-details',
  templateUrl: './rms-training-details.component.html',
  styleUrls: ['./rms-training-details.component.scss']
})
export class RmsTrainingDetailsComponent implements OnInit {
  employeeTeamDetails: EmployeeTeamDto[] = [];
      currentPage: number = 1; // 👈 Add this line

  constructor(private rmsService: RmsServiceService) {}

  ngOnInit(): void {
    this.rmsService.getTeamLeadDetails().subscribe({
      next: (data) => {
        this.employeeTeamDetails = data;
      },
      error: (error) => {
        console.error('Error fetching team lead details', error);
      }
    });
  }
}
