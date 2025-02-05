import { Component } from '@angular/core';

@Component({
  selector: 'app-rms-daily-status',
  templateUrl: './rms-daily-status.component.html',
  styleUrls: ['./rms-daily-status.component.scss']
})
export class RmsDailyStatusComponent {
  selectedTable: string = 'developer'; // Default table to display

  showTable(table: string) {
    this.selectedTable = table;
  }
}