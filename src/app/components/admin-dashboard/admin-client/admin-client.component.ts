import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/employee.service';
import { ClientHistory } from 'src/app/Models/ClientHistory';
 // path should match your file

@Component({
  selector: 'app-admin-client',
  templateUrl: './admin-client.component.html',
  styleUrls: ['./admin-client.component.scss']
})
export class AdminClientComponent implements OnInit {

  clients: ClientHistory[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.fetchClients();
  }

  fetchClients(): void {
    this.employeeService.getAllClients().subscribe({
      next: (data) => {
        this.clients = data;
        console.log("data :", this.clients);
      },
      error: (err) => {
        console.error('Error fetching clients:', err);
      }
    });
  }
}
