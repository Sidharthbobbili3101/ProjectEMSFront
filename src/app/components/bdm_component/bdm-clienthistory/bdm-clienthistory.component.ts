import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { BdmService } from '../bdm.service';
import { Employee } from 'src/app/Models/Employee';


@Component({
  selector: 'app-bdm-clienthistory',
  templateUrl: './bdm-clienthistory.component.html',
  styleUrls: ['./bdm-clienthistory.component.scss']
})
export class BdmClienthistoryComponent implements OnInit {

  deploymentData: any[] = []; // Holds the fetched data
  role: string = ''; 
  selectedEmployee: any = null;
  isModalOpen = false;
  

  constructor(private http: HttpClient,private bdmService: BdmService) {}

  ngOnInit(): void {
    // Optionally fetch default data on load
    this.fetchDeploymentData('Tester');
    // this.fetchDeploymentData('Developer');
  }

  openModal(emp: any): void {
  this.selectedEmployee = emp;
  this.isModalOpen = true;
}

  // Open modal to show employee details
    showEmployeeDetails(employee: any): void {
      this.selectedEmployee = employee;
      this.isModalOpen = true;
    }

    // Close the modal
  closeModal(): void {
    this.isModalOpen = false;
    this.selectedEmployee = null;
  }

  selectEmployee(emp: any): void {
  this.selectedEmployee = emp;
}


  fetchDeploymentData(role: string): void {
    this.role = role;

    this.bdmService.fetchDeploymentDataByRole(role).subscribe({
      next: (data) => {
        this.deploymentData = this.transformData(data);
        console.log(this.deploymentData);
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      }
    });
  }

  // transformData(data: any[]): any[] {
  //   // Transform data if necessary
  //   return data.map(client => ({
  //     clientName: client.clientName,
  //     dateOfJoin: client.dateOfJoin,
  //     employees: client.employees || [] // Default to empty array if undefined
  //   }));
  // }

  transformData(data: any[]): any[] {
    return data.map(client => ({
      clientName: client.clientName,
      employees: (client.employees || []).map((emp: any ) => ({
        // employeeName: emp.employeeName,
        ...emp,
        interviewStatus: emp.interviewStatus || "N/A", // Handle null or undefined interviewStatus
        interviewDate: emp.interviewDate || "N/A"
      }))
    }));
  }
  
  
}
