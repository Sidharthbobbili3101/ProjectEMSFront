import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { Employee } from 'src/app/Models/Employee';
 
@Component({
  selector: 'app-admin-navbar',
  templateUrl: './admin-navbar.component.html',
  styleUrls: ['./admin-navbar.component.scss']
})
export class AdminNavbarComponent implements OnInit {
  [x: string]: any;
  employeeId: string;
  error!: string;
  photoUrl: string = '/assets/images/w3logo.png';
  isLoading: boolean = false;
  currentTime: string = '';
  isModalOpen = false;
  screeningSubmenuOpen = false;
  settingsSubmenuOpen = false;
  switcherClassApplied = false;
  sidebarSwitcherClassApplied = false;
  fullName: string = '';
  employee: Partial<Employee> = {};
 
  constructor(
    private auth: AuthService,
    private employeeService: EmployeeService,
    private router: Router
  ) {}  
 
  @Input() isSidebarVisible: boolean = true;
  @Input() isCollapsed: boolean = false;
 
  @Input() isSidebarCollapsed: boolean = false;
  @Output() sidebarToggled = new EventEmitter<boolean>();
 
  ngOnInit(): void {
    this.employeeId = this.auth.getEmployeeId();
    this.updateTime();
    setInterval(() => this.updateTime(), 1000);
 
    const cachedPhotoUrl = localStorage.getItem('photoUrl');
    if (cachedPhotoUrl) {
      this.photoUrl = cachedPhotoUrl;
    } else {
      this.loadPhoto();
    }
 
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkActiveRoute();
      }
    });
 
    // Open submenu if current route matches
    this.screeningSubmenuOpen = this.isActiveRoute(['/admin-inter', '/admin-reportcard']);
    this.settingsSubmenuOpen = this.isActiveRoute(['/admin-update-profile', '/admin-reset-password']);
 
    this.getEmployeeDetails();
  }
 
  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
    this.sidebarToggled.emit(this.isSidebarCollapsed);
  }
 
  toggleScreeningSubMenu(event: Event) {
    event.preventDefault();
    this.screeningSubmenuOpen = !this.screeningSubmenuOpen;
  }
 
  toggleSettingsSubMenu(event: Event) {
    event.preventDefault();
    this.settingsSubmenuOpen = !this.settingsSubmenuOpen;
  }
 
  logout(): void {
    this.auth.userLogout();
    localStorage.removeItem('photoUrl');
  }
 
  confirmLogout() {
    this.auth.userLogout();
    this.router.navigate(['/login']);
    this.isModalOpen = false;
  }
 
  isActiveRoute(routes: string[]): boolean {
    return routes.some(route => this.router.url.includes(route));
  }
 
  switcherToggleClass() {
    this.switcherClassApplied = !this.switcherClassApplied;
  }
 
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isSidebarVisible']) {
      this.sidebarSwitcherClassApplied = this.isSidebarVisible;
    }
  }
 
  sidebarSwitcherToggleClass() {
    this.sidebarSwitcherClassApplied = !this.sidebarSwitcherClassApplied;
  }
 
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      if (file.type === 'image/jpeg' || file.type === 'image/png') {
        const reader = new FileReader();
        reader.onload = () => {
          this.photoUrl = reader.result as string;
          localStorage.setItem('photoUrl', this.photoUrl);
        };
        reader.readAsDataURL(file);
        this.uploadFile(file);
      } else {
        alert('Only JPEG and PNG files are allowed.');
      }
    } else {
      alert('No file selected.');
    }
  }
 
  uploadFile(file: File) {
    this.isLoading = true;
    this.employeeService.uploadFile(this.employeeId, file).subscribe(
      response => {
        console.log('Upload successful: ', response);
        this.isLoading = false;
      },
      error => {
        console.error('Upload failed: ', error);
        alert('Upload failed!');
        this.isLoading = false;
      }
    );
  }
 
  loadPhoto(): void {
    this.isLoading = true;
    this.employeeService.getPhoto(this.employeeId).subscribe(
      (data: Blob) => {
        const reader = new FileReader();
        reader.onload = () => {
          this.photoUrl = reader.result as string;
          localStorage.setItem('photoUrl', this.photoUrl);
          this.isLoading = false;
        };
        reader.readAsDataURL(data);
      },
      error => {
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
    this.screeningSubmenuOpen = this.router.url.includes('/admin-inter') || this.router.url.includes('/admin-reportcard');
    this.settingsSubmenuOpen = this.router.url.includes('/admin-update-profile') || this.router.url.includes('/admin-reset-password');
  }
 
  openModal() {
    this.isModalOpen = true;
  }
 
  closeModal() {
    this.isModalOpen = false;
  }
 
  getEmployeeDetails() {
    this.employeeService.getEmployeeDetails(this.employeeId).subscribe(
      (res: Employee) => {
        const firstName = res.firstName;
        const lastName = res.lastName;
        const empId = res.employeeId;
 
        this.employee = { firstName, lastName };
        this.fullName = `${firstName} ${lastName}`;
        this.employeeId = `${empId}`;
      },
      (error: any) => {
        console.log(error);
        this.error = 'Failed to load employee details.';
      }
    );
  }
}
 