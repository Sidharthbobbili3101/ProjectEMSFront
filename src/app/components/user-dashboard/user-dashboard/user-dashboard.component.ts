// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { EmployeeService } from 'src/app/employee.service';

// @Component({
//   selector: 'app-user-dashboard',
//   templateUrl: './user-dashboard.component.html',
//   styleUrls: ['./user-dashboard.component.scss'],
// })
// export class UserDashboardComponent implements OnInit {
//   totalTasks: number = 0;
//   completedTasks: number = 0;
//   incompleteTasks: number = 0;
//   employeeId: string;

//   constructor(private employeeService: EmployeeService, private router: Router) {}

//   ngOnInit(): void {
//     this.employeeId = localStorage.getItem('employeeId') || '';
//     if (this.employeeId) {
//       this.fetchTaskCountByEmployeeId();
//     } else {
//       console.error('Employee ID not found in local storage');
//     }
//   }

//   // // Method to fetch task count by employee ID
//   // fetchTaskCountByEmployeeId(): void {
//   //   this.employeeService.getTaskCountByEmployeeId(this.employeeId).subscribe(
//   //     (taskCount: number) => {
//   //       this.totalTasks = taskCount; // API should directly return a number
//   //     },
//   //     (error: any) => {
//   //       console.error('Error fetching task count by employee ID', error);
//   //     }
//   //   );
//   // }

  
//   // Method to fetch task count by employee ID
// fetchTaskCountByEmployeeId(): void {
//   this.totalTasks = 0; // Default value to handle cases where API is slow or fails

//   this.employeeService.getTaskCountByEmployeeId(this.employeeId).subscribe(
//     (taskCount: number) => {
//       this.totalTasks = taskCount || 0; // Ensure taskCount is valid; fallback to 0
//     },
//     (error: any) => {
//       console.error('Error fetching task count by employee ID:', error);
//       this.totalTasks = 0; // Display 0 in case of an error
//     }
//   );
// }


//   fetchTaskStatusCount(): void {
//     this.employeeService
//       .getTaskStatusCountByEmployeeId(this.employeeId)
//       .subscribe(
//         (taskStatusCount) => {
//           this.completedTasks = taskStatusCount['completed'] || 0;
//           this.incompleteTasks = taskStatusCount['incomplete'] || 0;
//         },
//         (error) => {
//           console.error('Error fetching task status count', error);
//         }
//       );
//   }

//   navigateToTaskTrack(): void {
//     this.router.navigate(['/Task-Track']);
//   }
// }


import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from 'src/app/employee.service';
import { AuthService } from 'src/app/auth/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Attendance } from 'src/app/Models/Attendance';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss'],
})
export class UserDashboardComponent implements OnInit {
  totalTasks: number = 0;
  completedTasks: number = 0;
  incompleteTasks: number = 0;

  employeeId: string = '';
  employee: any = {};

  attendanceList: Attendance[] = [];
  attendancePercentage: number = 0;

  screeningData = {
    completedSteps: 0,
    totalSteps: 0,
    completionPercentage: 0,
  };

  latestScreening: any = null;
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.employeeId = this.authService.getEmployeeId() || '';
    if (this.employeeId) {
      this.fetchDashboardData();
    } else {
      this.errorMessage = 'Employee ID not found. Please log in again.';
      console.error('Employee ID not found');
    }
  }

  fetchDashboardData(): void {
    this.isLoading = true;
    this.fetchEmployeeDetails();
    this.fetchTaskData();
    this.fetchScreeningData();
    this.fetchMonthlyAttendance(); // 👈 New method to calculate attendance percentage
  }

  fetchEmployeeDetails(): void {
    this.employeeService.getEmployeeDetails(this.employeeId).subscribe(
      (res: any) => {
        this.employee = {
          firstName: res.firstName,
          lastName: res.lastName,
          employeeId: res.employeeId,
          employeeEmail: res.employeeEmail,
          phoneNumber: res.phoneNumber,
          address: res.address,
          webMail: res.webMail,
          teamName: res.team?.teamName || 'N/A',
          teamLeadName : res.team?.teamLeadName || 'N/A',
          jobRole: res.roles?.[0]?.roleName || 'N/A',
        };
      },
      (error: HttpErrorResponse) => {
        console.error('Error fetching employee details:', error);
        this.errorMessage = 'Failed to load employee details.';
      }
    );
  }

  fetchTaskData(): void {
    this.employeeService.getTaskCountByEmployeeId(this.employeeId).subscribe(
      (taskCount: number) => {
        this.totalTasks = taskCount || 0;
        this.fetchTaskStatusCount();
      },
      (error: HttpErrorResponse) => {
        console.error('Error fetching task count:', error);
        this.totalTasks = 0;
        this.errorMessage = 'Failed to load task data.';
      }
    );
  }

  fetchTaskStatusCount(): void {
    this.employeeService.getTaskStatusCountByEmployeeId(this.employeeId).subscribe(
      (taskStatusCount) => {
        this.completedTasks = taskStatusCount['completed'] || 0;
        this.incompleteTasks = taskStatusCount['incomplete'] || 0;
      },
      (error: HttpErrorResponse) => {
        console.error('Error fetching task status count:', error);
        this.errorMessage = 'Failed to load task status data.';
      }
    );
  }

fetchScreeningData(): void {
  this.isLoading = true;
  this.employeeService.getLatestPerformances(this.employeeId).subscribe(
    (data: any[]) => {
      if (data && data.length > 0) {
        const screening = data[0];
        this.latestScreening = {
          employeeName: `${screening.firstName || ''} ${screening.lastName || ''}`.trim(),
          performanceStatus: this.calculatePerformanceStatus(screening),
          screeningDate: screening.interviewTime || screening.screeningDate,
          status: screening.interviewStatus || screening.status,
          teamLeadName: screening.teamLeadName || 'N/A',
          jobRole: screening.jobRole || this.employee.jobRole || 'N/A',
          teamName: screening.teamName || this.employee.teamName || 'N/A',
          interviewMode: screening.interviewMode || 'Not specified'
        };
      } else {
        this.latestScreening = null;
      }
      this.isLoading = false;
    },
    (error: HttpErrorResponse) => {
      console.error('Error fetching screening details:', error);
      this.errorMessage = 'Failed to load screening data.';
      this.isLoading = false;
    }
  );
}

private calculatePerformanceStatus(screening: any): 'Good' | 'Average' | 'Bad' {
  // Implement your business logic here
  if (screening.deploymentStatus === 'Deployed') return 'Good';
  if (screening.deploymentStatus === 'Training') return 'Average';
  return 'Bad';
}

  // ✅ NEW: Calculate Attendance Percentage
  fetchMonthlyAttendance(): void {
    this.employeeService.getAttendanceByEmployeeId(this.employeeId).subscribe(
      (records: Attendance[]) => {
        this.attendanceList = records;
        const currentMonth = new Date().getMonth(); // 0-indexed (0 = Jan)
        const currentYear = new Date().getFullYear();

        // Filter for current month
        const monthlyRecords = this.attendanceList.filter((record) => {
          const recordDate = new Date(record.date);
          return (
            recordDate.getMonth() === currentMonth &&
            recordDate.getFullYear() === currentYear
          );
        });

        const presentDays = monthlyRecords.filter(
          (record) => record.attendanceStatus === 'Checked-out'
        ).length;

        const totalDays = monthlyRecords.length;

        this.attendancePercentage =
          totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
      },
      (error: HttpErrorResponse) => {
        console.error('Error fetching attendance for month:', error);
        this.attendancePercentage = 0;
      }
    );
  }

  navigateToTaskTrack(): void {
    this.router.navigate(['/Task-Track']);
  }

  navigateToAttendance(): void {
    this.router.navigate(['/attendance-Track']);
  }
}
