import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/employee.service';
import { ClientHistory } from 'src/app/Models/ClientHistory';

@Component({
  selector: 'app-admin-client',
  templateUrl: './admin-client.component.html',
  styleUrls: ['./admin-client.component.scss']
})
export class AdminClientComponent implements OnInit {
  clients: ClientHistory[] = [];
  hoveredEmployee: any = null;
  hoverPosition = { x: 0, y: 0 };
  isLoadingEmployee = false;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.fetchClients();
  }

  fetchClients(): void {
    this.employeeService.getAllClients().subscribe({
      next: (data) => {
        this.clients = data;
      },
      error: (err) => {
        console.error('Error fetching clients:', err);
      }
    });
  }

  onEmployeeClick(employeeName: string, event: MouseEvent): void {
// <<<<<<< HEAD
  if (this.hoveredEmployee?.fullName === employeeName) {
    this.hoveredEmployee = null;
    return;
  }

  this.hoverPosition = { x: event.clientX, y: event.clientY };
  this.isLoadingEmployee = true;

  const nameParts = employeeName.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  this.employeeService.getEmployeeByName(firstName, lastName).subscribe({
    next: (employee) => {
      const roleFromArray = employee.roles?.length ? employee.roles[0].roleName : null;

      this.hoveredEmployee = {
        ...employee,
        role: roleFromArray || employee.role || 'Not assigned',
        fullName: employeeName
      };
      this.isLoadingEmployee = false;
    },
    error: (err) => {
      console.error('Error fetching employee details:', err);
      this.hoveredEmployee = {
        fullName: employeeName,
        firstName,
        lastName,
        error: 'Details not available'
      };
      this.isLoadingEmployee = false;
    }
  });
// =======
    // Toggle off if same employee clicked again
  //   if (this.hoveredEmployee?.fullName === employeeName) {
  //     this.hoveredEmployee = null;
  //     return;
  //   }

  //   this.hoverPosition = { x: event.clientX, y: event.clientY };
  //   this.isLoadingEmployee = true;

  //   const nameParts = employeeName.split(' ');
  //   const firstName = nameParts[0];
  //   const lastName = nameParts.slice(1).join(' ');

  //   this.employeeService.getEmployeeByName(firstName, lastName).subscribe({
  //     next: (employee) => {
  //       this.hoveredEmployee = { ...employee, fullName: employeeName };
  //       this.isLoadingEmployee = false;
  //     },
  //     error: (err) => {
  //       console.error('Error fetching employee details:', err);
  //       this.hoveredEmployee = {
  //         fullName: employeeName,
  //         firstName,
  //         lastName,
  //         error: 'Details not available'
  //       };
  //       this.isLoadingEmployee = false;
  //     }
  //   });
  // }

  // formatPhoneNumber(phone: string | number): string {
  //   const num = phone.toString();
  //   return num.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  // }
// >>>>>>> 36abd1b798fde905289a15073290cfe09243b1d2
}
}