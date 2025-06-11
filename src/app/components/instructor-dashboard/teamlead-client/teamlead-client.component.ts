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
  errorMessage: string = '';

  constructor(
    private auth: AuthService,
    private employeeService: EmployeeService
  ) {}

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
        console.log("📦 TeamLead Clients: ", this.clients);
      },
      error: (err) => {
        this.errorMessage = 'Error fetching clients.';
        console.error('❌ Error:', err);
      }
    });
  }
}
