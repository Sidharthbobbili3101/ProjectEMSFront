import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from 'src/app/employee.service';
import { DatePipe } from '@angular/common';

declare var bootstrap: any;

@Component({
  selector: 'app-admin-support-request',
  templateUrl: './admin-support-request.component.html',
  styleUrls: ['./admin-support-request.component.scss']
})
export class AdminSupportRequestComponent implements OnInit {
  supportRequests: any[] = [];
  selectedTicketId!: number;

  constructor(
    private router: Router,
    private employeeService: EmployeeService,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.loadSupportRequests();
  }

  loadSupportRequests(): void {
    this.employeeService.getAllSupportRequest().subscribe(
      (requests) => {
        this.supportRequests = requests;
        this.formatDateTimes();
      },
      (error) => {
        console.error('Error fetching support requests', error);
      }
    );
  }

  openModal(ticketId: number): void {
    this.selectedTicketId = ticketId;
    const modalEl = document.getElementById('supportModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }

  formatDateTimes(): void {
    this.supportRequests.forEach(request => {
      request.dateTime = this.datePipe.transform(request.dateTime, 'dd-MM-yyyy HH:mm:ss');
    });
  }
}
