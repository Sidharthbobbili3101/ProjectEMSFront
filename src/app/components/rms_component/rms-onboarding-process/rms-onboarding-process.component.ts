import { Component } from '@angular/core';

@Component({
  selector: 'app-rms-onboarding-process',
  templateUrl: './rms-onboarding-process.component.html',
  styleUrls: ['./rms-onboarding-process.component.scss']
})
export class RmsOnboardingProcessComponent {
  employees = [
    { name: 'John Doe', email: 'john@example.com', status: 'Shortlisted', interviewDate: new Date() },
    { name: 'Jane Smith', email: 'jane@example.com', status: 'Shortlisted', interviewDate: new Date() }
  ];
          currentPage: number = 1; // 👈 Add this line


  showPopup: boolean = false;
  showDocumentPopup = false;
  selectedEmployee: any = null;
  openEditPopup(employee: any) {
    this.selectedEmployee = employee;
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
    this.selectedEmployee = null;
  }

  documents = {
    panCard: false,
    aadharCard: false,
    educationCertificates: false,
  };

  approveAction() {
  alert("Confirmation mail sent");    
  }

  rejectAction() {
    alert("Offer Letter mail sent");    
  }

  closeDocumentPopup() {
    this.showDocumentPopup = false;
  }

  selectAllDocuments() {
    this.documents.panCard = true;
    this.documents.aadharCard = true;
    this.documents.educationCertificates = true;
  }

  submitDocuments() {
    // Handle document submission logic
    console.log('Selected documents:', this.documents);
    this.closeDocumentPopup();
  }

  uploadedFiles: { [email: string]: any } = {};
onFileSelected(event: any, employee: any, documentType: string) {
  const file = event.target.files[0];
  if (file) {
    if (!this.uploadedFiles[employee.email]) {
      this.uploadedFiles[employee.email] = {};
    }
    this.uploadedFiles[employee.email][documentType] = file;

    console.log(`Uploaded ${documentType} for ${employee.name}:`, file);

    alert(`${documentType.replace(/([A-Z])/g, ' $1')} uploaded successfully for ${employee.name}`);
  }
}

}