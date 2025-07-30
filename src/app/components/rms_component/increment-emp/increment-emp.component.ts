import { Component, OnInit } from '@angular/core';
import { RelievingCandidate } from 'src/app/Models/RelievingCandidate';
import { RmsServiceService } from '../rms-service.service';

@Component({
  selector: 'app-relieving-form',
  templateUrl: './increment-emp.component.html',
  styleUrls: ['./increment-emp.component.scss']
})
export class IncrementEmpComponent implements OnInit {
  pendingRequests: RelievingCandidate[] = [];
  isLoading = true;
  selectedRelieveId: number | null = null;
  showConfirmationPopup = false;

  constructor(private rmsService: RmsServiceService) {}

  ngOnInit(): void {
    this.fetchPendingRequests();
  }

  fetchPendingRequests(): void {
    this.rmsService.getPendingRelieveRequests().subscribe({
      next: (data) => {
        this.pendingRequests = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching pending relieve requests:', err);
        this.isLoading = false;
      }
    });
  }

  openConfirmationPopup(relieveId: number): void {
    this.selectedRelieveId = relieveId;
    this.showConfirmationPopup = true;
  }

  closePopup(): void {
    this.showConfirmationPopup = false;
    this.selectedRelieveId = null;
  }

  updateRelievingStatus(): void {
    if (this.selectedRelieveId !== null) {
      this.rmsService.updateRelieveStatus(this.selectedRelieveId, 'approved').subscribe({
        next: () => {
          this.fetchPendingRequests();  // Refresh the list
          this.closePopup();
        },
        error: (err) => {
          console.error("Error updating relieve status", err);
        }
      });
    }
  }
}
