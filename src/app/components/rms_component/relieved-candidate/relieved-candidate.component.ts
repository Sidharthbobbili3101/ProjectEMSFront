import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { EmailConfirmationDto } from 'src/app/Models/email-confirmation-dto';
import { EmployeeInterviewDetailsDto } from 'src/app/Models/Rms_EmployeeInterviewDetails';
import { Rms_Interview } from 'src/app/Models/Rms_Interview';
import { RmsServiceService } from '../rms-service.service';
import { RelievingCandidate } from 'src/app/Models/RelievingCandidate';
import { EmployeeService } from 'src/app/employee.service';

@Component({
  selector: 'app-relieved-candidate',
  templateUrl: './relieved-candidate.component.html',
  styleUrls: ['./relieved-candidate.component.scss']
})
export class RelievedCandidateComponent  implements OnInit {
  relieve: RelievingCandidate[] = [];
  isLoading = true;
  showError = false;

  constructor(private rmsService: RmsServiceService) {}

  ngOnInit(): void {
    this.fetchRelievedCandidates();
  }

  fetchRelievedCandidates(): void {
    this.rmsService.getRelievedCandidates().subscribe({
      next: (data) => {
        this.relieve = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching relieved candidates:', error);
        this.showError = true;
        this.isLoading = false;
      }
    });
  }
}
