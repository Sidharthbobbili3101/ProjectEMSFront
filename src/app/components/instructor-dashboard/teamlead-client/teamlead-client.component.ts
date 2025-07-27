import { Component, OnInit } from '@angular/core';
import { ClientHistory } from 'src/app/Models/ClientHistory';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';

@Component({
  selector: 'app-teamlead-client',
  templateUrl: './teamlead-client.component.html',
  styleUrls: ['./teamlead-client.component.scss']
})
export class TeamleadClientComponent implements OnInit {
  clients: ClientHistory[] = [];
  filteredClients: ClientHistory[] = [];
  hoveredEmployee: any = null;
  isLoadingEmployee = false;
  isFiltering = false;
  errorMessage: string = '';

  constructor(private auth: AuthService, private employeeService: EmployeeService) {}

  ngOnInit(): void {
    const employeeId = this.auth.getEmployeeId();
    if (employeeId) {
      this.fetchClients(employeeId);
    } else {
      this.errorMessage = 'Employee ID not found.';
    }
  }

  fetchClients(employeeId: string): void {
    this.employeeService.getAllClientsbyTeamlead(employeeId).subscribe({
      next: (data) => {
        this.clients = data;
        this.filteredClients = [...data]; // initialize filtered list
      },
      error: (err) => {
        this.errorMessage = 'Error fetching clients.';
        console.error('❌ Error:', err);
      }
    });
  }

  onEmployeeClick(employeeName: string): void {
    if (this.hoveredEmployee?.fullName === employeeName) {
      this.hoveredEmployee = null;
      return;
    }

    this.isLoadingEmployee = true;
    const nameParts = employeeName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ');

    this.employeeService.getEmployeedetailsByName(firstName, lastName).subscribe({
      next: (employee) => {
        this.hoveredEmployee = {
          ...employee,
          role: employee.roleName || employee.role || (employee.roles?.length ? employee.roles[0].roleName : 'Not assigned'),
          fullName: employeeName
        };
        this.isLoadingEmployee = false;
      },
      error: () => {
        this.hoveredEmployee = {
          fullName: employeeName,
          firstName,
          lastName,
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

      const checks = empNames.map(emp => {
        const [firstName, ...rest] = emp.split(' ');
        const lastName = rest.join(' ');

        return this.employeeService.getEmployeedetailsByName(firstName, lastName).toPromise().then(employee => {
          const role = (employee.roleName || employee.role || (employee.roles?.length ? employee.roles[0].roleName : '')).toLowerCase();
          return role === targetRole.toLowerCase();
        }).catch(() => false);
      });

      return Promise.all(checks).then(results => {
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
