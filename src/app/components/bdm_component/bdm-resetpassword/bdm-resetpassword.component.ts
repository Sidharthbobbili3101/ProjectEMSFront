import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { notSameAsPreviousValidator } from '../bdm-setting/bdm-setting.component';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AuthService } from 'src/app/auth/auth.service';
import { EmployeeService } from 'src/app/employee.service';
import { Employee } from 'src/app/Models/Employee';

@Component({
  selector: 'app-bdm-resetpassword',
  templateUrl: './bdm-resetpassword.component.html',
  styleUrls: ['./bdm-resetpassword.component.scss']
})




export class BdmResetpasswordComponent implements OnInit{

employeeForm: FormGroup;
resetPasswordForm: FormGroup;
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
   this.resetPasswordForm = this.fb.group(
        {
          currentPassword: [
            '',
            [
              Validators.required,
              Validators.minLength(1)
            ]
          ],
          newPassword: [
            '',
            [
              Validators.required,
              Validators.minLength(8),
              Validators.pattern('^(?=.*[A-Z])(?=.*\\d).+$')
            ]
          ],
          confirmPassword: [
            '',
            [
              Validators.required
            ]
          ]
        },
        {
          // validators: this.passwordMatchValidator
          validators: [
            this.passwordMatchValidator,
            notSameAsPreviousValidator()]
        }
      );

      this.employeeId = this.auth.getEmployeeId();
    }

    


  resetPassword(): void {
    if (this.resetPasswordForm.valid) {
      const { currentPassword, newPassword, confirmPassword } = this.resetPasswordForm.value;
      if (newPassword === confirmPassword) {
        this.employeeService.resetPassword(this.employeeId, currentPassword, newPassword).subscribe(
          () => {
            this.showSuccess('Password has been reset successfully.');

            // Reset the form after success
            this.resetPasswordForm.reset();  // This will reset the form to its initial state

            // Optionally, you can also reset form control statuses (untouched, pristine)
            this.resetPasswordForm.markAsPristine();
            this.resetPasswordForm.markAsUntouched();
          },
          (error) => {
            if (error.status === 401) {
              this.showError('Current password is incorrect. Please try again.');
            } else {
              this.showError('Failed to reset password. Please try again later.');
            }
          }
        );
      } else {
        this.showError('New password and Confirm password must be the same');
      }
    } else {
      this.showError('Reset form values are invalid, please fill out correctly');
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
      if (this.popupMessage === 'Your Password has been successfully updated , Thanks!') {
        this.resetPasswordForm.reset();
      }
      this.popupMessage = null;
    }
  
    private passwordMatchValidator(control: AbstractControl) {
      const newPassword = control.get('newPassword');
      const confirmPassword = control.get('confirmPassword');
      if (!newPassword || !confirmPassword) {
        return null;
      }
      return newPassword.value === confirmPassword.value
        ? null
        : { mismatch: true };
    }



}
