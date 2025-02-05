import { Component } from '@angular/core';

@Component({
  selector: 'app-rms-screenings',
  templateUrl: './rms-screenings.component.html',
  styleUrls: ['./rms-screenings.component.scss']
})
export class RmsScreeningsComponent {

  isPopupVisible: boolean = false;
  selectedTeam: any = null;

  teams = [
    
    
      {
        teamId: 'TM-101',
        employees: [
          { id: 'EMP-1', communication: 'Good', manual: 'Average', java: 'Good', Selenium: 'Poor', overall: 'Good' },
          { id: 'EMP-2', communication: 'Average', manual: 'Good', java: 'Poor', Selenium: 'Good', overall: 'Average' },
          { id: 'EMP-3', communication: 'Poor', manual: 'Average', java: 'Good', Selenium: 'Average', overall: 'Poor' },
          { id: 'EMP-4', communication: 'Good', manual: 'Good', java: 'Good', Selenium: 'Average', overall: 'Good' },
          { id: 'EMP-5', communication: 'Average', manual: 'Poor', java: 'Average', Selenium: 'Good', overall: 'Average' },
          { id: 'EMP-6', communication: 'Poor', manual: 'Good', java: 'Average', Selenium: 'Poor', overall: 'Poor' }
        ]
      },
      {
        teamId: 'TM-104',
        employees: [
          { id: 'EMP-7', communication: 'Good', manual: 'Average', java: 'Poor', Selenium: 'Good', overall: 'Average' },
          { id: 'EMP-8', communication: 'Average', manual: 'Poor', java: 'Average', Selenium: 'Average', overall: 'Average' },
          { id: 'EMP-9', communication: 'Poor', manual: 'Good', java: 'Good', Selenium: 'Average', overall: 'Good' },
          { id: 'EMP-10', communication: 'Good', manual: 'Average', java: 'Poor', Selenium: 'Good', overall: 'Good' },
          { id: 'EMP-11', communication: 'Average', manual: 'Good', java: 'Average', Selenium: 'Poor', overall: 'Average' },
          { id: 'EMP-12', communication: 'Poor', manual: 'Good', java: 'Good', Selenium: 'Good', overall: 'Good' }
        ]
      },
      {
        teamId: 'TM-108',
        employees: [
          { id: 'EMP-13', communication: 'Good', manual: 'Poor', java: 'Average', Selenium: 'Good', overall: 'Good' },
          { id: 'EMP-14', communication: 'Average', manual: 'Average', java: 'Good', Selenium: 'Poor', overall: 'Average' },
          { id: 'EMP-15', communication: 'Poor', manual: 'Good', java: 'Good', Selenium: 'Good', overall: 'Good' },
          { id: 'EMP-16', communication: 'Good', manual: 'Average', java: 'Poor', Selenium: 'Average', overall: 'Good' },
          { id: 'EMP-17', communication: 'Average', manual: 'Good', java: 'Average', Selenium: 'Poor', overall: 'Average' },
          { id: 'EMP-18', communication: 'Poor', manual: 'Poor', java: 'Good', Selenium: 'Good', overall: 'Good' }
        ]
      }
    
    
    
  ];

  viewPerformance(teamId: string) {
    this.selectedTeam = this.teams.find(team => team.teamId === teamId);
    this.isPopupVisible = true;
  }

  closePopup() {
    this.isPopupVisible = false;
    this.selectedTeam = null;
  }
}
