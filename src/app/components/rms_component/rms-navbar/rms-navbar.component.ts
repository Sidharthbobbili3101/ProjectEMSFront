import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { RmsServiceService } from '../rms-service.service';

@Component({
  selector: 'app-rms-navbar',
  templateUrl: './rms-navbar.component.html',
  styleUrls: ['./rms-navbar.component.scss']
})
export class RmsNavbarComponent implements OnInit {
  employeeId: string = '';
  isLoading = false;
  photoUrl: string | null = null;
  currentTime = '';

  deploymentSubmenuOpen = false;
  employeesSubmenuOpen = false;
  detailsSubmenuOpen = false;
  interviewsSubmenuOpen = false;
  switcherClassApplied = false;
  sidebarSwitcherClassApplied = false;

  constructor(
    private auth: AuthService,
    private employeeService: RmsServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.employeeId = this.auth.getEmployeeId();
    this.loadPhoto();
    this.updateTime();
    setInterval(() => this.updateTime(), 1000);

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkActiveRoute();
      }
    });
  }

  loadPhoto(): void {
    this.isLoading = true;
    this.employeeService.getPhoto(this.employeeId).subscribe(
      (data: Blob) => {
        const reader = new FileReader();
        reader.onload = () => {
          this.photoUrl = reader.result as string;
          this.isLoading = false;
        };
        reader.readAsDataURL(data);
      },
      (error: any) => {
        console.error('Error loading photo:', error);
        this.isLoading = false;
        this.photoUrl = null;
      }
    );
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (!file) {
      alert('No file selected.');
      return;
    }

    if (file.type !== 'image/jpeg' && file.type !== 'image/png') {
      alert('Only JPEG and PNG files are allowed.');
      return;
    }

    this.uploadFile(file);
  }

  uploadFile(file: File): void {
    this.isLoading = true;
    this.employeeService.uploadFile(this.employeeId, file).subscribe(
      (response: any) => {
        console.log('Upload successful:', response);
        this.loadPhoto(); // Refresh photo
        this.isLoading = false;
      },
      (error: any) => {
        console.error('Upload failed:', error);
        alert('Upload failed!');
        this.isLoading = false;
      }
    );
  }

  logout(): void {
    this.auth.userLogout();
  }

  switcherToggleClass(): void {
    this.switcherClassApplied = !this.switcherClassApplied;
  }

  sidebarSwitcherToggleClass(): void {
    this.sidebarSwitcherClassApplied = !this.sidebarSwitcherClassApplied;
  }

  private updateTime(): void {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString();
  }

  checkActiveRoute(): void {
    const url = this.router.url;

    this.deploymentSubmenuOpen = url.includes('/rms-onboarding') || url.includes('/rms-verification') || url.includes('/gen-offer');
    this.employeesSubmenuOpen = url.includes('/rms-employee-list') || url.includes('/pay-slips') || url.includes('/app-rms-leaves') || url.includes('/pay-increment') || url.includes('/leave-candidate');
    this.detailsSubmenuOpen = url.includes('/employee-details') || url.includes('/screenings') || url.includes('/rms-leaves') || url.includes('/relieving') || url.includes('/relieved-candidate');
  }

  toggleDeploymentSubMenu(event: MouseEvent): void {
    event.preventDefault();
    this.deploymentSubmenuOpen = !this.deploymentSubmenuOpen;
    if (this.deploymentSubmenuOpen) {
      this.employeesSubmenuOpen = false;
      this.detailsSubmenuOpen = false;
    }
  }

  toggleEmployeesSubMenu(event: MouseEvent): void {
    event.preventDefault();
    this.employeesSubmenuOpen = !this.employeesSubmenuOpen;
    if (this.employeesSubmenuOpen) {
      this.deploymentSubmenuOpen = false;
      this.detailsSubmenuOpen = false;
    }
  }

  toggleDetailsSubMenu(event: MouseEvent): void {
    event.preventDefault();
    this.detailsSubmenuOpen = !this.detailsSubmenuOpen;
    if (this.detailsSubmenuOpen) {
      this.deploymentSubmenuOpen = false;
      this.employeesSubmenuOpen = false;
    }
  }

  toggleInterviewsSubMenu(event: MouseEvent): void {
    event.preventDefault();
    this.interviewsSubmenuOpen = !this.interviewsSubmenuOpen;
    if (this.interviewsSubmenuOpen) {
      this.deploymentSubmenuOpen = false;
      this.employeesSubmenuOpen = false;
      this.detailsSubmenuOpen = false;
    }
  }
}
