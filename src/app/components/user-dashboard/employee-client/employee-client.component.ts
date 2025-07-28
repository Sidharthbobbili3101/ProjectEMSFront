import { Component, OnInit } from '@angular/core';
import { BdmService } from '../../bdm_component/bdm.service';

@Component({
  selector: 'app-employee-client',
  templateUrl: './employee-client.component.html',
  styleUrls: ['./employee-client.component.scss']
})
export class EmployeeClientComponent implements OnInit {

  clientHistoryData: any[] = [];

  constructor(private bdmService: BdmService) {}

  ngOnInit(): void {
    this.getClientHistory();
  }

  getClientHistory(): void {
    this.bdmService.getItems().subscribe(
      (data: any[]) => {
        this.clientHistoryData = data.map(client => ({
          companyName: client.companyName,
          employees: client.employees?.map((emp: any) => ({
            employeeName: emp.employeeName,
            interviewStatus: emp.interviewStatus,
            dateOfJoin: emp.dateOfJoin
          })) || []
        }));
        console.log('Transformed Client History Data:', this.clientHistoryData);
      },
      (error: any) => {
        console.error('Error fetching client history:', error);
      }
    );
  }
}
