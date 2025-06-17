import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { Employee } from 'src/app/Models/Employee';

@Component({
  selector: 'app-bdm-updateprofile',
  templateUrl: './bdm-updateprofile.component.html',
  styleUrls: ['./bdm-updateprofile.component.scss']
})
export class BdmUpdateprofileComponent implements OnInit{
employeeForm: FormGroup;
employee: Employee;
employeeId: string;
textcolor: string;
popupMessage: string | null = null;
popupIcon: SafeHtml;
popupTitle: string = '';
popupType: string = '';
tickIcon: SafeHtml;
errorIcon: SafeHtml;
isSuccess: boolean;
originalValues: any;

constructor(
    private auth: AuthService,
    private employeeService: EmployeeService,
    private fb: FormBuilder,
    private sanitizer: DomSanitizer
  ) {
    this.tickIcon = this.sanitizer.bypassSecurityTrustHtml('&#x2713;');
    this.errorIcon = this.sanitizer.bypassSecurityTrustHtml('&#10008;');
  }

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      firstName: [
        '',
        [
          Validators.required,
          Validators.minLength(4),
          Validators.pattern('^[a-zA-Z]+$')
        ]
      ],
      lastName: [
        '',
        [
          Validators.required,
          Validators.minLength(4),
          Validators.pattern('^[a-zA-Z]+$')
        ]
      ],
      address: [
        '',
        [
          Validators.required,
          Validators.minLength(4)
        ]
      ],
      employeeEmail: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],
      phoneNumber: [
        '',
        [
          Validators.required,
          // Validators.minLength(4),
          // Validators.pattern('^[0-9]+$')
          Validators.pattern(/^\d{10}$/) // Regex for exactly 10 digits

        ]
      ],
    });

    this.employeeId = this.auth.getEmployeeId();
    this.getEmployeeDetails();
  }


  getEmployeeDetails() {
    this.employeeService.getEmployeeDetails(this.employeeId).subscribe(
      (res: Employee) => {
        this.employee = res;
        this.originalValues = { ...this.employee }; // Store original values
        this.employeeForm.patchValue({
          firstName: this.employee.firstName,
          lastName: this.employee.lastName,
          address: this.employee.address,
          employeeEmail: this.employee.employeeEmail,
          phoneNumber: this.employee.phoneNumber,
        });

        // Monitor form value changes
        this.employeeForm.valueChanges.subscribe(() => {
          this.checkForChanges();
        });
      },
      (error: any) => {
        console.log(error);
        this.showError('Failed to load employee details.');
      }
    );
  }

  updateEmployee() {
    if (this.employeeForm.valid) {
      this.employee = this.employeeForm.value;
      this.employeeService.updateEmployeeDetails(this.employeeId, this.employee).subscribe(
        (res: any) => {
          this.employee = res;
          console.log('BDM Employee Details', this.employee);
          this.showSuccess('Profile updated successfully..!!');
          console.log("Updated Successfully");
          // window.location.reload();
        },
        (error: any) => {
          console.log(error);
          this.showError('Failed to update profile..!!');
          console.log("Update Failed");
        }
      );
    } else {
      this.showError('Enter Valid Data To Update');
    }
  }

  private checkForChanges() {
    const formValues = this.employeeForm.value;
    const isChanged = Object.keys(this.originalValues).some(key => {
      return formValues[key] !== this.originalValues[key];
    });
    // Enable or disable the update button based on whether there are changes
    const updateButton = document.getElementById('updateButton') as HTMLButtonElement;
    if (updateButton) {
      updateButton.disabled = !isChanged;
    }
  }

  showError(message: string) {
    this.popupType = 'error';
    this.popupIcon = this.errorIcon;
    this.popupTitle = 'Error';
    this.popupMessage = message;
    this.textcolor = 'red';
    this.isSuccess = false;
  }

  showSuccess(message: string) {
    this.popupType = 'success';
    this.popupIcon = this.tickIcon;
    this.popupTitle = 'Success';
    this.popupMessage = message;
    this.textcolor = '#1bbf72';
    this.isSuccess = true;
  }

  closePopup() {
    if (this.popupMessage === 'Your Details have been successfully updated, Thanks!') {
      this.employeeForm.reset();

    }
    this.popupMessage = null;
  }

}
