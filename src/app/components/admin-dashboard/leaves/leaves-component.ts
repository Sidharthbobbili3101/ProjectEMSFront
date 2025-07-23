import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { EmployeeService } from 'src/app/employee.service';
import { Employee } from 'src/app/Models/Employee';
import { Leave } from 'src/app/Models/Leave';
 
@Component({
  selector: 'app-leaves-component',
  templateUrl: './leaves-component.html',
  styleUrls: ['./leaves-component.scss'],
})
export class LeavesComponentComponent implements OnInit {
  allLeaves: Leave[] = [];
  filteredLeaves: Leave[] = [];
  paginatedLeaves: Leave[] = [];
 
  currentPage: number = 1;
  itemsPerPage: number = 10;
 
  statusFilter: string = 'ALL';
  selectedLeaveIds: number[] = [];
 
  selectedEmployee: Employee | null = null;
  showDetails: boolean = false;
 
  currentReason: string | null = null;
  showReasonBox: boolean = false;
  positionTop: string = '0px';
  positionLeft: string = '0px';
 
  popupMessage: string | null = null;
  textcolor: string;
  popupIcon: SafeHtml;
  popupTitle: string = '';
  popupType: string = '';
  tickIcon: SafeHtml;
  errorIcon: SafeHtml;
  isSuccess: boolean;
 
  constructor(
    private leaveService: EmployeeService,
    private sanitizer: DomSanitizer
  ) {
    this.tickIcon = this.sanitizer.bypassSecurityTrustHtml('&#x2713;');
    this.errorIcon = this.sanitizer.bypassSecurityTrustHtml('&#9888;');
  }
 
  ngOnInit(): void {
    this.loadAllLeaves();
  }
 
  loadAllLeaves(): void {
    this.leaveService.getAllLeaves().subscribe(
      (data: Leave[]) => {
        this.allLeaves = data;
        this.filterLeaves();
      },
      (error: any) => {
        console.error('Error fetching leaves:', error);
      }
    );
  }
 
  setStatusFilter(status: string): void {
    this.statusFilter = status;
    this.currentPage = 1;
    this.filterLeaves();
  }
 
  filterLeaves(): void {
    if (this.statusFilter === 'ALL') {
      this.filteredLeaves = [...this.allLeaves];
      this.paginateLeaves();
    } else if (this.statusFilter === 'PENDING') {
      this.filteredLeaves = this.allLeaves.filter(leave => leave.status === 'Pending');
    } else if (this.statusFilter === 'APPROVED') {
      this.filteredLeaves = this.allLeaves.filter(leave => leave.status === 'Granted');
      this.paginateLeaves();
    } else if (this.statusFilter === 'REJECTED') {
      this.filteredLeaves = this.allLeaves.filter(leave => leave.status === 'Rejected');
    } else {
      this.filteredLeaves = [...this.allLeaves];
    }
  }
 
  paginateLeaves(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedLeaves = this.filteredLeaves.slice(startIndex, endIndex);
  }
 
  onPageChange(page: number): void {
    this.currentPage = page;
    this.paginateLeaves();
  }
 
  totalPages(): number {
    return Math.ceil(this.filteredLeaves.length / this.itemsPerPage);
  }
 
  onCheckboxChange(leaveId: number | undefined, event: any) {
    if (leaveId !== undefined) {
      if (event.target.checked) {
        this.selectedLeaveIds.push(leaveId);
      } else {
        const index = this.selectedLeaveIds.indexOf(leaveId);
        if (index > -1) {
          this.selectedLeaveIds.splice(index, 1);
        }
      }
    }
  }
 
  approveLeaves(): void {
    if (this.selectedLeaveIds.length === 0) {
      this.showError('No leaves selected');
      return;
    }
 
    for (const id of this.selectedLeaveIds) {
      this.leaveService.approveLeave(id).subscribe({
        next: () => {
          this.leaveService.updateLeaveStatus(id, 'APPROVE').subscribe();
          this.loadAllLeaves();
          this.showSuccess('Leave approved successfully');
        },
        error: () => {
          this.showError('Approving leave failed');
        },
      });
    }
 
    this.selectedLeaveIds = [];
  }
 
  rejectLeaves(): void {
    if (this.selectedLeaveIds.length === 0) {
      this.showError('No leaves selected');
      return;
    }
 
    for (const id of this.selectedLeaveIds) {
      this.leaveService.rejectLeave(id).subscribe({
        next: () => {
          this.leaveService.updateLeaveStatus(id, 'REJECT').subscribe();
          this.loadAllLeaves();
          this.showSuccess('Leave rejected successfully');
        },
        error: () => {
          this.showError('Rejecting leave failed');
        },
      });
    }
 
    this.selectedLeaveIds = [];
  }
 
  showEmployeeDetails(employeeId: string) {
    this.leaveService.getEmployeeDetails(employeeId).subscribe({
      next: (data: Employee) => {
        this.selectedEmployee = data;
        this.showDetails = true;
      },
      error: (error: any) => {
        console.error('Error fetching employee details:', error);
      },
    });
  }
 
  closeDetails(): void {
    this.selectedEmployee = null;
    this.showDetails = false;
  }
 
  showReason(event: MouseEvent, reason: string | undefined) {
    if (reason) {
      this.currentReason = reason;
      this.showReasonBox = true;
 
      const target = event.target as HTMLElement;
      const rect = target.getBoundingClientRect();
      this.positionTop = `${rect.bottom + window.scrollY}px`;
      this.positionLeft = `${rect.left + window.scrollX}px`;
    }
  }
 
  hideReason(): void {
    this.currentReason = null;
    this.showReasonBox = false;
  }
 
  showError(message: string) {
    this.popupType = 'error';
    this.popupIcon = this.errorIcon;
    this.popupTitle = 'Error';
    this.popupMessage = message;
    this.textcolor = 'red';
    this.isSuccess = false;
  }
 
  showSuccess(message: string) {
    this.popupType = 'success';
    this.popupIcon = this.tickIcon;
    this.popupTitle = 'Success';
    this.popupMessage = message;
    this.textcolor = '#1bbf72';
    this.isSuccess = true;
  }
 
  closePopupResult(): void {
    this.popupMessage = null;
  }
}