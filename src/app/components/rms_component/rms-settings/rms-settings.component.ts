
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { BdmClient } from 'src/app/Models/bdmClient';
import { Employee } from 'src/app/Models/Employee';

declare var bootstrap: any; // 👈 for Bootstrap modal

@Component({
  selector: 'app-rms-settings',
  templateUrl: './rms-settings.component.html',
  styleUrls: ['./rms-settings.component.scss']
})

export class RmsSettingsComponent implements OnInit {
  employeeForm: FormGroup;
  employeeId: string = '';
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      employeeEmail: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
    });

    this.employeeId = this.authService.getEmployeeId();
    this.loadEmployeeDetails();
  }

  loadEmployeeDetails() {
    this.employeeService.getEmployeeDetails(this.employeeId).subscribe({
      next: (data: Employee) => {
        this.employeeForm.patchValue({
          firstName: data.firstName,
          lastName: data.lastName,
          employeeEmail: data.employeeEmail,
          address: data.address,
          phoneNumber: data.phoneNumber
        });
      },
      error: () => {
        this.errorMessage = 'Failed to load employee details.';
      }
    });
  }

  onSubmit() {
    if (this.employeeForm.valid) {
      const updatedEmployee: Employee = this.employeeForm.value;
      this.employeeService.updateEmployeeDetails(this.employeeId, updatedEmployee).subscribe({
        next: () => {
          this.errorMessage = '';
          this.showSuccessModal();
        },
        error: () => {
          this.errorMessage = 'Failed to update details. Please try again.';
        }
      });
    }
  }

  showSuccessModal() {
    const modalElement = document.getElementById('successModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }
}


