import { Component, OnInit } from '@angular/core';
import { TaskDto } from 'src/app/Models/TaskDto';
import { RmsServiceService } from '../rms-service.service';

@Component({
  selector: 'app-rms-daily-status',
  templateUrl: './rms-daily-status.component.html',
  styleUrls: ['./rms-daily-status.component.scss']
})
export class RmsDailyStatusComponent implements OnInit {

  selectedTable: string = 'developer';
  allTasks: TaskDto[] = [];
  selectedDate: string = ''; // Format: 'YYYY-MM-DD'

  constructor(private rmsService: RmsServiceService) {}

 ngOnInit(): void {
  this.rmsService.getAllTasks().subscribe(data => {
    this.allTasks = data;
    console.log("Roles from backend:", this.allTasks.map(task => task.role));
  });
}


  showTable(table: string): void {
    this.selectedTable = table;
  }

 getTasksByRole(role: string): TaskDto[] {
  return this.allTasks.filter(task => {
    const taskRole = task.role?.toLowerCase() || 'unknown'; // fallback to 'unknown'
    const roleMatch = taskRole === role.toLowerCase();
    const dateMatch = this.selectedDate
      ? new Date(task.date).toISOString().slice(0, 10) === this.selectedDate
      : true;
    return roleMatch && dateMatch;
  });
}

}
