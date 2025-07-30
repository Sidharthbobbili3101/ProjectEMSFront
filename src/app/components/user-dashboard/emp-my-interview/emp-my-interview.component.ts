// import { Component, OnInit } from '@angular/core';
// import { AuthService } from 'src/app/auth/auth.service';
// import { EmployeeService } from 'src/app/employee.service';

// @Component({
//   selector: 'app-emp-my-interview',
//   templateUrl: './emp-my-interview.component.html',
//   styleUrls: ['./emp-my-interview.component.scss']
// })
// export class EmpMyInterviewComponent implements OnInit {
//     employeeId: string | null = '';
//     interviews: any[] = [];
//     errorMessage: string = '';
  
//     constructor(
//       private employeeService: EmployeeService,
//       private authService: AuthService
//     ) {}
  
//     ngOnInit(): void {
//       this.employeeId = this.authService.getEmployeeId();
//       if (this.employeeId) {
//         this.fetchInterviews(this.employeeId);
//       } else {
//         this.errorMessage = 'Employee ID not found in local storage.';
//       }
//     }
  
//     fetchInterviews(employeeId: string): void {
//       this.employeeService.getInterviewsByEmployeeId(employeeId).subscribe({
//         next: (response) => {
//           this.interviews = response;
//         },
//         error: (error) => {
//           this.errorMessage = 'Error fetching interviews. Please try again later.';
//           console.error('Error:', error);
//         },
//       });
//     }
//   }


import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-emp-my-interview',
  templateUrl: './emp-my-interview.component.html',
  styleUrls: ['./emp-my-interview.component.scss']
})
export class EmpMyInterviewComponent implements OnInit {
    employeeId: string | null = '';
    interviews: any[] = [];
    errorMessage: string = '';
    isLoading: boolean = false;
    currentPage: number = 1;
    itemsPerPage: number = 10;
    totalPages: number = 1;

    constructor(
        private employeeService: EmployeeService,
        private authService: AuthService,
        private router: Router
    ) {}

    ngOnInit(): void {
        this.employeeId = this.authService.getEmployeeId();
        if (this.employeeId) {
            this.fetchInterviews(this.employeeId);
        } else {
            this.errorMessage = 'Employee ID not found. Please log in again.';
            console.error('Employee ID not found');
            // Optionally redirect to login
            setTimeout(() => {
                // this.authService.logout();
                this.router.navigate(['/login']);
            }, 3000);
        }
    }

    fetchInterviews(employeeId: string): void {
    this.employeeService.getScreeningByEmployeeId(employeeId).subscribe({
        next: (response) => {
          this.interviews = response;
        },
        error: (error) => {
          this.errorMessage = 'Error fetching interviews. Please try again later.';
          console.error('Error:', error);
        },
      });

        this.isLoading = true;
        this.errorMessage = '';
        
        this.employeeService.getLatestPerformances(employeeId).subscribe({
            next: (response: any[]) => {
                this.interviews = response;
                this.totalPages = Math.ceil(this.interviews.length / this.itemsPerPage);
                this.isLoading = false;
            },
            error: (error: HttpErrorResponse) => {
                this.isLoading = false;
                
                if (error.status === 401) {
                    this.errorMessage = 'Your session has expired. Please log in again.';
                    // this.authService.logout();
                    this.router.navigate(['/login'], {
                        queryParams: { returnUrl: this.router.url }
                    });
                } else if (error.status === 404) {
                    this.errorMessage = 'No interviews found for your account.';
                } else {
                    this.errorMessage = 'Failed to load interviews. Please try again later.';
                }
                
                console.error('Error fetching interviews:', error);
            }
        });
    }

    refreshInterviews(): void {
        if (this.employeeId) {
            this.fetchInterviews(this.employeeId);
        }
    }

    calculateDuration(startTime: string, endTime: string): string {
        if (!startTime || !endTime) return 'N/A';
        
        const start = new Date(startTime);
        const end = new Date(endTime);
        const diff = end.getTime() - start.getTime();
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        return `${hours}h ${minutes}m`;
    }

    getStatusClass(status: string): string {
        switch (status?.toLowerCase()) {
            case 'scheduled': return 'scheduled';
            case 'completed': return 'completed';
            case 'cancelled': return 'cancelled';
            case 'rescheduled': return 'rescheduled';
            default: return 'pending';
        }
    }

    viewInterviewDetails(interviewId: string): void {
        this.router.navigate(['/interview-details', interviewId]);
    }

    nextPage(): void {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
        }
    }

    previousPage(): void {
        if (this.currentPage > 1) {
            this.currentPage--;
        }
    }

    get paginatedInterviews(): any[] {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        return this.interviews.slice(startIndex, startIndex + this.itemsPerPage);
    }
}
  