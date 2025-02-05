import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { Employee } from 'src/app/Models/Employee';
import { TitleService } from 'src/app/title.service';

@Component({
  selector: 'app-rms-navbar',
  templateUrl: './rms-navbar.component.html',
  styleUrls: ['./rms-navbar.component.scss']
})
export class RmsNavbarComponent implements OnInit {
  employeeId: string;
  isLoading: boolean | undefined;
  currentTime: string = '';
  switcherClassApplied = false;
  sidebarSwitcherClassApplied = false;
  photoUrl: string | null = null; // Initialize as null

  // Track individual submenu states
  deploymentSubmenuOpen = false; // Default is closed
  employeesSubmenuOpen = false;  // Default is closed
  detailsSubmenuOpen = false;    // Default is closed (new Details submenu)

  constructor(
    private auth: AuthService,
    private employeeService: EmployeeService,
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

  logout(): void {
    this.auth.userLogout();
  }

  switcherToggleClass() {
    this.switcherClassApplied = !this.switcherClassApplied;
  }

  sidebarSwitcherToggleClass() {
    this.sidebarSwitcherClassApplied = !this.sidebarSwitcherClassApplied;
  }

  loadPhoto(): void {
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
      }
    );
  }

  private updateTime(): void {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString();
  }

  checkActiveRoute() {
    const url = this.router.url;

    // Check for Deployment submenu routes
    if (
      url.includes('/rms-onboarding') ||
      url.includes('/rms-verification') ||
      url.includes('/gen-offer')
    ) {
      this.deploymentSubmenuOpen = true;
    } else {
      this.deploymentSubmenuOpen = false;
    }

    // Check for Employees submenu routes
    if (
      url.includes('/rms-employee-list') ||
      url.includes('/pay-slips') ||
      url.includes('/app-rms-leaves') ||
      url.includes('/pay-increment') ||
      url.includes('/leave-candidate')
    ) {
      this.employeesSubmenuOpen = true;
    } else {
      this.employeesSubmenuOpen = false;
    }

    // Check for Details submenu routes (new submenu)
    if (
      url.includes('/employee-details') ||
      url.includes('/screenings') ||
      url.includes('/rms-leaves') ||
      url.includes('/relieving') ||
      url.includes('/relieved-candidate')
    ) {
      this.detailsSubmenuOpen = true;
    } else {
      this.detailsSubmenuOpen = false;
    }
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      if (file.type === 'image/jpeg' || file.type === 'image/png') {
        const reader = new FileReader();
        reader.onload = () => {
          this.photoUrl = reader.result as string;
          localStorage.setItem('photoUrl', this.photoUrl); // Update cache with new photo URL
        };
        reader.readAsDataURL(file);
        this.uploadFile(file);
      } else {
        alert('Only JPEG and PNG files are allowed.');
      }
    } else {
      console.error('No file selected.');
      this.photoUrl = null; // Clear photo URL if no file is selected
      alert('No file selected.');
    }
  }

  uploadFile(file: File) {
    this.isLoading = true;
    this.employeeService.uploadFile(this.employeeId, file).subscribe(
      (response) => {
        console.log('Upload successful: ', response);
        this.isLoading = false;
      },
      (error) => {
        console.error('Upload failed: ', error);
        alert('Upload failed!');
        this.isLoading = false;
      }
    );
  }

  // Toggle Deployment submenu
  toggleDeploymentSubMenu(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.deploymentSubmenuOpen = !this.deploymentSubmenuOpen;

    if (this.deploymentSubmenuOpen) {
      this.employeesSubmenuOpen = false;
      this.detailsSubmenuOpen = false;
    }

    console.log('Deployment submenu toggled:', this.deploymentSubmenuOpen);
  }

  // Toggle Employees submenu
  toggleEmployeesSubMenu(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.employeesSubmenuOpen = !this.employeesSubmenuOpen;

    if (this.employeesSubmenuOpen) {
      this.deploymentSubmenuOpen = false;
      this.detailsSubmenuOpen = false;
    }

    console.log('Employees submenu toggled:', this.employeesSubmenuOpen);
  }

  // Toggle Details submenu (new functionality)
  toggleDetailsSubMenu(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.detailsSubmenuOpen = !this.detailsSubmenuOpen;

    if (this.detailsSubmenuOpen) {
      this.deploymentSubmenuOpen = false;
      this.employeesSubmenuOpen = false;
    }

    console.log('Details submenu toggled:', this.detailsSubmenuOpen);
  }
}
