import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';

@Component({
  selector: 'app-instructor-navbar',
  templateUrl: './instructor-navbar.component.html',
  styleUrls: ['./instructor-navbar.component.scss'],
})
export class InstructorNavbarComponent implements OnInit {
  employeeId: string;
  error!: string;
  photoUrl: string | null = null;
  isLoading: boolean = false;
  currentTime: string = '';
  submenuOpen = false;
  switcherClassApplied = false;
  sidebarSwitcherClassApplied = false;


   isModalOpen = false;  // Modal open state
  isSidebarCollapsed = false;

  teamsCoursesOpen = false;
  requestsOpen = false;
  

  constructor(
    private auth: AuthService,
    private employeeService: EmployeeService,
    private router: Router
  ) {}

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
  }

  hoverMenu: string = '';

toggleTeamsCourses() {
  this.teamsCoursesOpen = !this.teamsCoursesOpen;
}


  updateTime(): void {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString();
  }

  
   toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
    this.sidebarSwitcherClassApplied = !this.isSidebarCollapsed;
  }


  toggleSubMenu(event: Event): void {
    event.preventDefault();
    this.submenuOpen = !this.submenuOpen;
  }

  // toggleTeamsCourses(): void {
  //   this.teamsCoursesOpen = !this.teamsCoursesOpen;
  // }

  toggleRequests(): void {
    this.requestsOpen = !this.requestsOpen;
  }

  isActiveRoute(routes: string[]): boolean {
    return routes.some(route => this.router.isActive(route, false));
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
  switcherToggleClass(): void {
    this.switcherClassApplied = !this.switcherClassApplied;
  }

  sidebarSwitcherToggleClass(): void {
    this.sidebarSwitcherClassApplied = !this.sidebarSwitcherClassApplied;
  }

  onFileSelected(event: any): void {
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
      this.photoUrl = null;
      alert('No file selected.');
    }
  }

  uploadFile(file: File): void {
    this.isLoading = true;
    this.employeeService.uploadFile(this.employeeId, file).subscribe(
      (response) => {
        console.log('Upload successful:', response);
        this.isLoading = false;
      },
      (error) => {
        console.error('Upload failed:', error);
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
      (error: any) => {
        console.error('Error loading photo:', error);
        this.photoUrl = null;
        this.isLoading = false;
      }
    );
  }
  
  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

}
