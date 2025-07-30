import { Component, OnInit } from '@angular/core';
import { Leave } from 'src/app/Models/Leave';
import { RmsServiceService } from '../rms-service.service';

@Component({
  selector: 'app-rms-leaves',
  templateUrl: './leaves.component.html',
  styleUrls: ['./leaves.component.scss'],
})
export class LeavesComponent implements OnInit {
  leave: Leave[] = [];
  showPopup = false;
  isLoading: boolean = false;
  showSuccessPopup: boolean = false;
  leaveId: number;
  tlApproval: string = '';
  hrApproval: string = '';
      currentPage: number = 1; // 👈 Add this line


  constructor(private rmsLeaveService: RmsServiceService) {}

  ngOnInit(): void {
    this.fetchLeaves();
  }

  fetchLeaves(): void {
    this.rmsLeaveService.getAllLeaves().subscribe(
      (data: Leave[]) => {
        this.leave = data;
        console.log('All leaves:', data);
      },
      (error: any) => {
        console.error('Error fetching leaves:', error);
      }
    );
  }

  openEditPopup(request: Leave): void {
    this.leaveId = request.leaveId;
    this.showPopup = true;
  }

  closePopup(): void {
    this.showPopup = false;
    this.tlApproval = '';
    this.hrApproval = '';
  }

  confirmEdit(): void {
    // Implement update logic here if needed
  }

  isFormValid(): boolean {
    return this.tlApproval !== '' && this.hrApproval !== '';
  }
}
