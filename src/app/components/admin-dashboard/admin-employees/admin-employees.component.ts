import { Component, OnInit } from '@angular/core';
import { Employee, EmployeeDto } from 'src/app/Models/Employee';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { BrowserModule } from '@angular/platform-browser';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { EmployeeScreeningReport } from 'src/app/Models/Team';
@Component({
  selector: 'app-admin-employees',
  templateUrl: './admin-employees.component.html',
  styleUrls: ['./admin-employees.component.scss']
})
export class AdminEmployeesComponent implements OnInit {
  employeeList: Employee[] = [];
  employees: Employee[] = [];
  photoUrl: string = '/assets/images/humaaan-3.png';

  // Pagination logic
  currentPage: number = 1;
  itemsPerPage: number = 5;

  constructor(
    private employeeService: EmployeeService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getAllEmployeeDetails();
  }

  get paginatedEmployees(): Employee[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.employees.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.employees.length / this.itemsPerPage);
  }

  goToPage(page: number): void {
    this.currentPage = page;
  }

  getAllEmployeeDetails(): void {
    this.employeeService.getEmployeesNotAdmin().subscribe(
      (res: Employee[]) => {
        this.employeeList = res;
        console.log("Raw response:", res);
        this.employees = this.employeeList.filter(employee =>
          employee.roles.some(role =>
            ['Developer', 'Tester', 'TeamLead'].includes(role.roleName)
          )
        );

        this.employees.forEach(employee => this.loadPhoto(employee));
      },
      (error: any) => {
        console.error("Error fetching employees: ", error);
      }
    );
  }

  loadPhoto(employee: Employee): void {
    this.employeeService.getPhotoAdmin(employee.employeeId).subscribe(
      (data: Blob) => {
        const reader = new FileReader();
        reader.onload = () => {
          employee.photoUrl = reader.result as string;
        };
        reader.readAsDataURL(data);
      },
      (error: any) => {
        console.error("Error loading photo:", error);
      }
    );
  }

  showEmployeeDetails(emp: Employee): void {
    this.employeeService.getLatestEmployeePerformances(emp.employeeId).subscribe(
      (data: EmployeeDto[]) => {
        if (!data || data.length === 0) {
          Swal.fire({
            title: 'Employee Details',
            html: `
              <div style="text-align: left;">
                <p><strong>Employee ID:</strong> ${emp.employeeId}</p>
                <p><strong>Name:</strong> ${emp.firstName} ${emp.lastName}</p>
                <p><strong>Email:</strong> ${emp.employeeEmail}</p>
                <p><strong>Phone:</strong> ${emp.phoneNumber}</p>
                <p><strong>Team:</strong> ${emp.team?.teamName || 'N/A'}</p>
                <p><strong>Role:</strong> ${emp.roles?.map(r => r.roleName).join(', ')}</p>
                <hr>
                <h5>No screening report available.</h5>
              </div>
            `,
            showCloseButton: true,
            confirmButtonText: 'Close'
          });
          return;
        }

        const perf = data[0];
        const htmlContent = `
          <div style="text-align: left;">
            <p><strong>Employee ID:</strong> ${perf.employeeId}</p>
            <p><strong>Name:</strong> ${perf.firstName} ${perf.lastName}</p>
            <p><strong>Email:</strong> ${perf.employeeEmail}</p>
            <p><strong>Phone:</strong> ${perf.phoneNumber}</p>
            <p><strong>Team:</strong> ${perf.teamName || 'N/A'}</p>
            <p><strong>Job Role:</strong> ${perf.jobRole}</p>
            <hr>
            <h5>Latest Screening Report</h5>
            <p><strong>Deployment Status:</strong> ${perf.deploymentStatus}</p>
            <p><strong>Screening Date:</strong> ${perf.interviewTime?.split('T')[0]}</p>
            <p><strong>Status:</strong> ${perf.status}</p>
          </div>
        `;

        Swal.fire({
          title: 'Employee Details',
          html: htmlContent,
          showCloseButton: true,
          confirmButtonText: 'Close'
        });
      },
      error => {
        console.error("Error fetching performance data:", error);
        Swal.fire('Error', 'Could not load performance details.', 'error');
      }
    );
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
}
