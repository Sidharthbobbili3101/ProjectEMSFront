import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { RmsServiceService } from '../../rms_component/rms-service.service';

@Component({
  selector: 'app-document-verification-form',
  templateUrl: './document-verification-form.component.html',
  styleUrls: ['./document-verification-form.component.scss']
})
export class DocumentVerificationFormComponent {
  documentForm!: FormGroup;

  constructor(private fb: FormBuilder, private rmsService: RmsServiceService) {
    this.documentForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]], // Only alphabets
      lastName: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]], // Only alphabets
      email: ['', [Validators.required, Validators.email]], // Email validation
      address: ['', Validators.required], // Address is required
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]], // Indian mobile number validation
      collegeName: ['', Validators.required], // Required field
      fieldOfStudy: ['', Validators.required], // Required field
      overallCgpa: [null, [Validators.required, Validators.min(0), Validators.max(10)]], // CGPA range 0-10
      degreeCertificate: [null, Validators.required], // Required file upload
      twelthCertificate: [null, Validators.required], // Required file upload
      tenthCertificate: [null, Validators.required], // Required file upload
      aadhaar: [null, [Validators.required, this.fileTypeValidator(/\.pdf$/)]], // Aadhaar must be a PDF
      pan: [null, [Validators.required, this.fileTypeValidator(/\.pdf$/)]], // PAN must be a PDF
      confirmation: ['', Validators.required] // Required field
    });
  }

  // Function to validate file type
  fileTypeValidator(allowedExtensions: RegExp) {
    return (control: AbstractControl) => {
      const file = control.value;
      if (file && file.name) {
        return allowedExtensions.test(file.name) ? null : { invalidFileType: true };
      }
      return null;
    };
  }

  // Handle form submission
  submitForm() {
    if (!this.documentForm.valid) {
      console.log('Form is not valid');
      alert('Please fill out all required fields correctly before submitting.');
      this.highlightInvalidControls();
      return;
    }

    const formData = new FormData();
    Object.keys(this.documentForm.controls).forEach(key => {
      const controlValue = this.documentForm.get(key)?.value;
      if (controlValue) {
        if (controlValue instanceof File) {
          formData.append(key, controlValue);
        } else {
          formData.append(key, controlValue.toString());
        }
      }
    });

    this.rmsService.submitApplicantForm(formData).subscribe({
      next: (response) => {
        console.log('Form submitted successfully:', response);
        alert('Form submitted successfully');
        this.documentForm.reset();
        this.resetFileInputs();
      },
      error: (error) => {
        console.error('Error submitting form:', error);
        alert('Error submitting the form. Please try again.');
      }
    });
  }

  // Handle file input
  handleFileInput(event: any, fieldName: string): void {
    const file: File = event.target.files[0];
    if (file) {
      this.documentForm.get(fieldName)?.setValue(file);
    }
  }

  // Function to reset file input controls
  private resetFileInputs() {
    this.documentForm.patchValue({
      degreeCertificate: null,
      twelthCertificate: null,
      tenthCertificate: null,
      aadhaar: null,
      pan: null
    });
  }

  // Function to highlight invalid controls
  private highlightInvalidControls() {
    Object.keys(this.documentForm.controls).forEach(key => {
      const control = this.documentForm.get(key);
      if (control && control.invalid) {
        console.error(`Invalid control: ${key}`, control.errors);
      }
    });
  }
}
