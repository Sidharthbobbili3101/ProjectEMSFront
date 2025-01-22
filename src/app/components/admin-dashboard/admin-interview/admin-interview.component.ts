import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/employee.service'; // Ensure the service is imported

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
  isTimeValid: boolean = false; // Track if the current time is within the 9:00 PM to 6:00 PM range

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    // Set the minimum date to current date and time in YYYY-MM-DDTHH:MM format
    const now = new Date();
    this.minDate = now.toISOString().slice(0, 16); // Format to YYYY-MM-DDTHH:MM
  }

  // onSubmit(): void {
  //   this.message = 'Interview Scheduled Successfully!';
  //   this.showModal();
  //   // Check if all the fields are filled
  //   if (this.teamName && this.employeeId && this.interviewTime) {
  //     // Convert interviewTime to a Date object (optional, depends on your backend's expected format)
  //     const interviewDate = new Date(this.interviewTime);

  //     // Call the service to schedule the interview
  //     this.employeeService
  //       .scheduleInterview(
  //         this.teamName,
  //         this.employeeId,
  //         interviewDate.toISOString()
  //       ) // Use ISO format for consistency
  //       .subscribe(
  //         (response) => {
  //           // Handle success response
  //           this.message = 'Interview scheduled successfully';
  //           this.errorMessage = null;
  //         },
  //         (error) => {
  //           // Handle error response
  //           this.errorMessage =
  //             'Error scheduling the interview. Please try again.';
  //           this.message = null;
  //         }
  //       );
  //   } else {
  //     // Handle case where form is incomplete
  //     this.errorMessage = 'Please fill all the fields.';
  //     this.message = null;
  //   }
  // }


  onSubmit(): void {
    this.message = 'Interview Scheduled Successfully!';
    this.showModal();
  
    // Check if all the fields are filled
    if (this.teamName && this.employeeId && this.interviewTime) {
      // Convert interviewTime to a Date object and ensure it is in UTC
      const interviewDate = new Date(this.interviewTime);
  
      // Convert to UTC by calling toISOString() to ensure the backend gets the date in UTC
 const nowIST = this.getIndianTime(new Date()); // Get current time in IST
    const hours = nowIST.getHours();
    const minutes = nowIST.getMinutes();
  
    // Time window from 9:00 AM (9:00) to 6:00 PM (18:00)
    if ((hours === 9 && minutes >= 0) || (hours > 9 && hours < 18)) {
      this.isTimeValid = true;
    } else {
      this.isTimeValid = false;
    }  
      // Call the service to schedule the interview
      this.employeeService
        .scheduleInterview(this.teamName, this.employeeId, this.interviewTime)
        .subscribe(
          (response) => {
            // Handle success response
            this.message = 'Interview scheduled successfully';
            this.errorMessage = null;
          },
          (error) => {
            // Handle error response
            this.errorMessage =
              'Error scheduling the interview. Please try again.';
            this.message = null;
          }
        );
    } else {
      // Handle case where form is incomplete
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
    // Convert the given date to IST (UTC + 5:30)
    const utcOffset = 5.5 * 60 * 60 * 1000; // IST is UTC + 5:30
    const utcDate = date.getTime() + date.getTimezoneOffset() * 60 * 1000; // Adjust for UTC
    return new Date(utcDate + utcOffset);
  }
}
