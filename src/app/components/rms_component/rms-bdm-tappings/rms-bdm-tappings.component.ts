import { Component, OnInit } from '@angular/core';
import { BdmTappedClient } from 'src/app/Models/bdmtappedclient';
import { RmsServiceService } from '../rms-service.service';

@Component({
  selector: 'app-rms-bdm-tappings',
  templateUrl: './rms-bdm-tappings.component.html',
  styleUrls: ['./rms-bdm-tappings.component.scss']
})
export class RmsBDMTappingsComponent implements OnInit {
  bdmClients: BdmTappedClient[] = [];
  filteredClients: BdmTappedClient[] = [];
  selectedFilter: string = '';

  constructor(private rmsService: RmsServiceService) {}

  ngOnInit(): void {
    this.rmsService.getAllBdmTappings().subscribe((data) => {
      this.bdmClients = data;
      this.filteredClients = data;
    });
  }

  filterClients() {
    const today = new Date();
    if (this.selectedFilter === 'daily') {
      this.filteredClients = this.bdmClients.filter((client) => {
        const clientDate = new Date(client.date);
        return clientDate.toDateString() === today.toDateString();
      });
    } else if (this.selectedFilter === 'weekly') {
      const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
      const endOfWeek = new Date(today.setDate(startOfWeek.getDate() + 6));
      this.filteredClients = this.bdmClients.filter((client) => {
        const clientDate = new Date(client.date);
        return clientDate >= startOfWeek && clientDate <= endOfWeek;
      });
    } else if (this.selectedFilter === 'monthly') {
      const currentMonth = today.getMonth();
      const currentYear = today.getFullYear();
      this.filteredClients = this.bdmClients.filter((client) => {
        const clientDate = new Date(client.date);
        return clientDate.getMonth() === currentMonth && clientDate.getFullYear() === currentYear;
      });
    } else {
      this.filteredClients = this.bdmClients;
    }
  }
}
