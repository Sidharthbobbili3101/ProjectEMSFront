import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from 'src/app/employee.service';
import { EmployeeDTO } from 'src/app/Models/EmployeeDTO';

@Component({
  selector: 'app-rms-employee-list',
  templateUrl: './rms-employee-list.component.html',
  styleUrls: ['./rms-employee-list.component.scss']
})
export class RmsEmployeeListComponent implements OnInit {
  employees: EmployeeDTO[] = [];
  filteredEmployees: EmployeeDTO[] = [];
  selectedEmployee: EmployeeDTO | null = null;
  isLoading: boolean = false;
  activeRole: string = 'All';
  currentPage: number = 1;

  constructor(private employeeService: EmployeeService, private router: Router) {}

  ngOnInit(): void {
    this.getAllRMSEmployees();
  }

  getAllRMSEmployees(): void {
    this.isLoading = true;
    this.employeeService.getAllRMSEmployees().subscribe(
      (res: EmployeeDTO[]) => {
        this.employees = res;
        this.filteredEmployees = res;
        this.employees.forEach(employee => this.loadPhoto(employee));
        this.isLoading = false;
      },
      (error) => {
        console.error('Error fetching employees:', error);
        this.isLoading = false;
      }
    );
  }

  filterByRole(role: string): void {
    this.activeRole = role;
    if (role === 'All') {
      this.filteredEmployees = this.employees;
    } else {
      this.filteredEmployees = this.employees.filter(emp => emp.roleName === role);
    }
  }

  isActive(role: string): boolean {
    return this.activeRole === role;
  }

  showEmployeeDetails(employee: EmployeeDTO): void {
    this.selectedEmployee = employee;
  }

  hideEmployeeDetails(): void {
    this.selectedEmployee = null;
  }

  loadPhoto(employee: EmployeeDTO): void {
    this.employeeService.getPhotoAdmin(employee.employeeId).subscribe(
      (data: Blob) => {
        const reader = new FileReader();
        reader.onload = () => {
          employee.photoUrl = reader.result as string;
        };
        reader.readAsDataURL(data);
      },
      (error) => {
        console.error('Error loading photo:', error);
        employee.photoUrl = 'assets/default-profile.png';
      }
    );
  }
}
