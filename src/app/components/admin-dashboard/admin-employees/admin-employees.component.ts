import { Component, OnInit } from '@angular/core';
import { Employee, EmployeeDto } from 'src/app/Models/Employee';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { BrowserModule } from '@angular/platform-browser';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { EmployeeScreeningReport } from 'src/app/Models/Team';
import { TeamScreeningDto } from '../admin-reportcard/admin-reportcard.component';
@Component({
  selector: 'app-admin-employees',
  templateUrl: './admin-employees.component.html',
  styleUrls: ['./admin-employees.component.scss']
})
export class AdminEmployeesComponent implements OnInit {
  employeeId: string;
  photo: any;
  // photoUrl: string | undefined;
  photoUrl: string = '/assets/images/humaaan-3.png';
  isLoading: boolean | undefined;
  employeeList: Employee[];
  employees: Employee[];
  selectedEmployee: any;
  constructor(private employeeService: EmployeeService, private authService: AuthService,
    private router: Router) { }
  ngOnInit(): void {
    this.getAllEmployeeDetails();

  }
  // showEmployeeDetails(employee: any) {
  //   this.selectedEmployee = employee;
  // }

  hideEmployeeDetails() {
    this.selectedEmployee = null;
  }

  switcherClassApplied = false;
  switcherToggleClass() {
    this.switcherClassApplied = !this.switcherClassApplied;
  }

  sidebarSwitcherClassApplied = false;
  sidebarSwitcherToggleClass() {
    this.sidebarSwitcherClassApplied = !this.sidebarSwitcherClassApplied;
  }
  isActive(route: string): boolean {
    return this.router.url.includes(route);
  }


  gotoDeveloper() {
    this.router.navigate(['/developer-employees']);
  }
  gotoTeamLead() {
    this.router.navigate(['/teamlead-employees']);
  }
  gotoTester() {
    this.router.navigate(['/tester-employees']);
  }
  getAllEmployeeDetails() {

    this.employeeService.getEmployeesNotAdmin().subscribe(
      (res: Employee[]) => {
        this.employeeList = res;
        this.employees = this.employeeList.filter(employee =>
          employee.roles.some(role =>
            role.roleName === 'Developer' || role.roleName === 'Tester' || role.roleName === 'TeamLead'
          )
        );
        console.log(" no of employees", this.employees.length);
        this.employees.forEach(employee => {
          this.loadPhoto(employee);
        });

        console.log("employee details", this.employees.length);
      },
      (error: any) => {
        console.log("error in fetching employees ", error);

      }
    );
  }

  getEmployeesByRole(roleName: string): void {
    this.employeeService.getEmployeesByRole(roleName).subscribe(
      (data: Employee[]) => {
        this.employees = data;

      },
      (error) => {
        console.error('Error fetching employees', error);
      }
    );
  }


  loadPhoto(employee: Employee): void {
    this.employeeService.getPhotoAdmin(employee.employeeId).subscribe(
      (data: Blob) => {
        console.log('Photo data:', data);

        const reader = new FileReader();
        reader.onload = () => {
          employee.photoUrl = reader.result as string;
          console.log('Photo URL:', this.photoUrl);
          this.isLoading = false;
        };
        reader.readAsDataURL(data);
      },
      (error: any) => {
        console.error('Error loading photo:', error);
        this.isLoading = false;
      }
    );
  }

showEmployeeDetails(emp: any) {
  this.employeeService.getLatestEmployeePerformances(emp.employeeId).subscribe(
    (data: EmployeeDto[]) => {
      if (!data || data.length === 0) {
        // Handle empty array: show only basic employee info
        Swal.fire({
          title: 'Employee Details',
          html: `
            <div style="text-align: left;">
              <p><strong>Employee ID:</strong> ${emp.employeeId}</p>
              <p><strong>Name:</strong> ${emp.firstName} ${emp.lastName}</p>
              <p><strong>Email:</strong> ${emp.employeeEmail}</p>
              <p><strong>Phone:</strong> ${emp.phoneNumber}</p>
              <p><strong>Team:</strong> ${emp.team?.teamName || 'N/A'}</p>
              <p><strong>Role:</strong> ${emp.roles?.map((r: any) => r.roleName).join(', ')}</p>
              <hr>
              <h5>No screening report available.</h5>
            </div>
          `,
          showCloseButton: true,
          confirmButtonText: 'Close',
          customClass: {
            popup: 'custom-popup',
          }
        });
        return;
      }

      const performanceData = data[0];
      const hasPerformanceData =
        performanceData.deploymentStatus !== null &&
        performanceData.interviewTime !== null;

      let htmlContent = `
        <div style="text-align: left;">
          <p><strong>Employee ID:</strong> ${performanceData.employeeId}</p>
          <p><strong>Name:</strong> ${performanceData.firstName} ${performanceData.lastName}</p>
          <p><strong>Email:</strong> ${performanceData.employeeEmail}</p>
          <p><strong>Phone:</strong> ${performanceData.phoneNumber}</p>
          <p><strong>Team:</strong> ${performanceData.teamName || 'N/A'}</p>
          <p><strong>Job Role:</strong> ${performanceData.jobRole}</p>
      `;

      if (hasPerformanceData) {
        htmlContent += `
          <hr>
          <h5>Latest Screening Report</h5>
          <p><strong>Deployment Status:</strong> ${performanceData.deploymentStatus}</p>
          <p><strong>Screening Date:</strong> ${performanceData.interviewTime?.split('T')[0]}</p>
          <p><strong>Status:</strong> ${performanceData.status}</p>
        `;
      }

      htmlContent += `</div>`;

      Swal.fire({
        title: 'Employee Details',
        html: htmlContent,
        showCloseButton: true,
        confirmButtonText: 'Close',
        customClass: {
          popup: 'custom-popup',
        }
      });
    },
    (error) => {
      console.error('Error fetching performance data:', error);
      Swal.fire('Error', 'Could not load performance details.', 'error');
    }
  );
}
}