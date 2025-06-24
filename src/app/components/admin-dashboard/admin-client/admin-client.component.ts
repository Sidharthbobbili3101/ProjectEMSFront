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
  filteredClients: ClientHistory[] = [];
  hoveredEmployee: any = null;
  hoverPosition = { x: 0, y: 0 };
  isLoadingEmployee = false;
  isFiltering = false;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.fetchClients();
  }

  fetchClients(): void {
    this.employeeService.getAllClients().subscribe({
      next: (data) => {
        this.clients = data;
        this.filteredClients = data;
        console.log("data : ", data);
      },
      error: (err) => {
        console.error('Error fetching clients:', err);
      }
    });
  }

  onEmployeeClick(employeeName: string, event: MouseEvent): void {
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
        this.hoveredEmployee = {
          ...employee,
          role: employee.roleName || employee.role || (employee.roles?.length ? employee.roles[0].roleName : 'Not assigned'),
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
          jobRole: 'Not available',
          error: 'Details not available'
        };
        this.isLoadingEmployee = false;
      }
    });
  }

  filterByRole(targetRole: string): void {
    this.isFiltering = true;
    const matchedClients: ClientHistory[] = [];

    const fetches = this.clients.map(client => {
      const empNames = client.employeeNames || [];

      const roleChecks = empNames.map(empName => {
        const [firstName, ...rest] = empName.split(' ');
        const lastName = rest.join(' ');

        return this.employeeService.getEmployeeByName(firstName, lastName).toPromise().then(employee => {
          const role = (employee.roleName || employee.role || (employee.roles?.length ? employee.roles[0].roleName : '')).toLowerCase();
          return role === targetRole.toLowerCase();
        }).catch(() => false);
      });

      return Promise.all(roleChecks).then(results => {
        if (results.includes(true)) {
          matchedClients.push(client);
        }
      });
    });

    Promise.all(fetches).then(() => {
      this.filteredClients = matchedClients;
      this.isFiltering = false;
    });
  }

  resetFilter(): void {
    this.filteredClients = [...this.clients];
  }
}
