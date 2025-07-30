import { Component, OnInit } from '@angular/core';
import { EmployeeInterviewDetailsDto } from 'src/app/Models/Rms_EmployeeInterviewDetails';
import { RmsServiceService } from '../rms-service.service';

@Component({
  selector: 'app-update-interview-status',
  templateUrl: './update-interview-status.component.html',
  styleUrls: ['./update-interview-status.component.scss']
})
export class UpdateInterviewStatusComponent implements OnInit {
  interviewDetails: EmployeeInterviewDetailsDto[] = [];
  isLoading = false;
  showError = false;
            currentPage: number = 1; // 👈 Add this line


  showPopup = false;
  selectedInterviewId: number | null = null;
  successMessage: string | null = null;

  constructor(private rmsService: RmsServiceService) {}

  ngOnInit(): void {
    this.loadInterviewDetails();
  }

  loadInterviewDetails(): void {
    this.isLoading = true;
    this.showError = false;

    this.rmsService.getAllEmployeeInterviewDetails().subscribe({
      next: (data) => {
        this.interviewDetails = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching interview details:', err);
        this.isLoading = false;
        this.showError = true;
      }
    });
  }

  openStatusPopup(interviewId: number): void {
    this.selectedInterviewId = interviewId;
    this.showPopup = true;
  }

  closePopup(): void {
    this.showPopup = false;
    this.selectedInterviewId = null;
  }

  confirmStatusUpdate(status: string): void {
    if (this.selectedInterviewId === null) return;

    this.rmsService.updateInterviewStatus(this.selectedInterviewId, status).subscribe({
      next: () => {
        this.successMessage = `${status} successfully!`;
        this.loadInterviewDetails();
        this.closePopup();
        setTimeout(() => this.successMessage = null, 3000);
      },
      error: (err) => {
        console.error(`Failed to update status to ${status}:`, err);
        alert('Error updating status');
        this.closePopup();
      }
    });
  }
}
