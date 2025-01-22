import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/employee.service';

@Component({
  selector: 'app-get-tl-leave',
  templateUrl: './get-tl-leave.component.html',
  styleUrls: ['./get-tl-leave.component.scss']
})
export class GetTLLeaveComponent implements OnInit {
  teamLeadId: string = ''; // Holds the input Team Lead ID
  leaves: any[] = []; // Array to store leaves data
  errorMessage: string = ''; // Error message

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {}

  // Function to fetch leaves by teamLeadId
  getLeavesByTeamLeadId(): void {
    if (!this.teamLeadId) {
      this.errorMessage = 'Please enter a valid Team Lead ID';
      return;
    }
    this.employeeService.getLeavesByTeamLeadId(this.teamLeadId).subscribe({
      next: (response) => {
        this.leaves = response;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Error fetching leaves. Please try again later.';
      }
    });
  }
}
