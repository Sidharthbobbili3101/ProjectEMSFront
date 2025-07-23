import { Component, OnInit } from '@angular/core';
import { BdmClient } from 'src/app/Models/bdmClient';
import { RmsServiceService } from '../rms-service.service';


@Component({
  selector: 'app-rms-client-details',
  templateUrl: './rms-client-details.component.html',
  styleUrls: ['./rms-client-details.component.scss']
})
export class RmsClientDetailsComponent implements OnInit {
  clients: BdmClient[] = [];
        currentPage: number = 1; // 👈 Add this line


  constructor(private rmsService: RmsServiceService) {}

  ngOnInit(): void {
    this.rmsService.getAllClients().subscribe({
      next: (data: BdmClient[]) => {
        this.clients = data;
      },
      error: (err: any) => {
        console.error('Error fetching clients', err);
      }
    });
  }
}
