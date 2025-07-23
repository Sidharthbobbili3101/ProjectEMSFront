import { Component, OnInit } from '@angular/core';
import { RmsServiceService } from '../../rms_component/rms-service.service';
import { Applicant } from 'src/app/Models/applicant';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HttpResponse } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-rms-verification',
  templateUrl: './rms-verification.component.html',
  styleUrls: ['./rms-verification.component.scss']
})
export class RmsVerificationComponent implements OnInit {
  applicants: Applicant[] = [];
  showDocumentVerificationPopup = false;
  selectedApplicant: Applicant | null = null;
  documentChecklist: { name: string; isVerified: boolean }[] = [];
  pdfUrl: SafeResourceUrl | null = null;
      currentPage: number = 1; // 👈 Add this line


  constructor(private rmsService: RmsServiceService,   private sanitizer: DomSanitizer  // <- import this
,   private http: HttpClient  // <-- Inject HttpClient here
) {}

  ngOnInit(): void {
    this.fetchApplicants();
  }

  fetchApplicants(): void {
    this.rmsService.getApplicants().subscribe(
      (data: Applicant[]) => {
        this.applicants = data;
      },
      error => {
        console.error('Error fetching applicants:', error);
      }
    );
  }

  onDocumentUpload(event: any, applicant: Applicant, docType: string): void {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('document', file);
    formData.append('type', docType);

    this.rmsService.uploadDocument(applicant.id, formData).subscribe(
      () => {
        alert(`${this.getReadableName(docType)} uploaded successfully for ${applicant.firstName}`);
      },
      error => {
        console.error('Upload error:', error);
        alert('Upload failed.');
      }
    );
  }

  openDocumentVerificationPopup(applicant: Applicant): void {
    this.selectedApplicant = applicant;
    this.showDocumentVerificationPopup = true;

    this.documentChecklist = [
      { name: 'PAN Card', isVerified: false },
      { name: 'Aadhar Card', isVerified: false },
      { name: 'Degree Certificate', isVerified: false }
    ];
  }

  closeDocumentVerificationPopup(): void {
    this.showDocumentVerificationPopup = false;
    this.selectedApplicant = null;
  }

  allDocumentsVerified(): boolean {
    return this.documentChecklist.every(doc => doc.isVerified);
  }

  anyDocumentsUnverified(): boolean {
    return this.documentChecklist.some(doc => !doc.isVerified);
  }

  reconfirmDocument(): void {
    const unchecked = this.documentChecklist
      .filter(doc => !doc.isVerified)
      .map(doc => doc.name);

    if (unchecked.length > 0 && this.selectedApplicant) {
      alert(`Reconfirmation mail sent for: ${unchecked.join(', ')}`);
      this.rmsService.updateReconfirmationStatus(
        this.selectedApplicant.id,
        'Re-confirmation Mail Sent',
        unchecked.join(', ')
      ).subscribe(
        () => this.selectedApplicant!.status = 'Re-confirmation Mail Sent',
        error => console.error('Error updating reconfirmation status:', error)
      );
    } else {
      alert('All documents are verified.');
    }
  }

  generateOfferLetter(): void {
    if (this.selectedApplicant) {
      this.rmsService.updateOfferLetterStatus(this.selectedApplicant.id, 'Offer Letter Generated')
        .subscribe(
          () => {
            this.selectedApplicant!.status = 'Offer Letter Generated';
            alert('Offer letter generated successfully!');
          },
          error => console.error('Error generating offer letter:', error)
        );
    }
  }

  getReadableName(docType: string): string {
    const names: { [key: string]: string } = {
      pan: 'PAN Card',
      aadhaar: 'Aadhar Card',
      degreeCertificate: 'Degree Certificate'
    };
    return names[docType] || docType;
  }

//code to download the document
// viewDocument(applicantId: number, docType: string): void {
//   this.rmsService.downloadDocument(applicantId, docType).subscribe(
//     (response: HttpResponse<Blob>) => {
//       const blob = response.body!;
//       let filename = `${docType}.pdf`; // fallback

//       // ✅ Extract filename from Content-Disposition
//       const contentDisposition = response.headers.get('content-disposition');
//       if (contentDisposition) {
//         const matches = /filename="(.+)"/.exec(contentDisposition);
//         if (matches != null && matches[1]) {
//           filename = matches[1];
//         }
//       }

//       // ✅ Create link and trigger download
//       const blobUrl = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = blobUrl;
//       link.setAttribute('download', filename); // <-- Sets desired name
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       window.URL.revokeObjectURL(blobUrl); // Clean up
//     },
//     error => {
//       console.error('Error downloading document:', error);
//       alert('Failed to download document.');
//     }
//   );
// }

//CODE TO VIEW PDF ON ANOTHER TAB
// viewDocument(applicantId: number, docType: string): void {
//   this.rmsService.downloadDocument(applicantId, docType).subscribe(
//     (response: HttpResponse<Blob>) => {
//       const blob = response.body!;
//       const blobUrl = URL.createObjectURL(blob);
//       window.open(blobUrl, '_blank');  // 👈 Opens in a new tab as a PDF viewer
//     },
//     error => {
//       console.error('Error viewing document:', error);
//       alert('Failed to view document.');
//     }
//   );
// }


//CODE TO VIEW PDF ON SAME PAGE
// viewDocument(applicantId: number, docType: string): void {
//   this.rmsService.downloadDocument(applicantId, docType).subscribe(
//     (response: HttpResponse<Blob>) => {
//       const blob = new Blob([response.body!], { type: 'application/pdf' });
//       const blobUrl = URL.createObjectURL(blob);

//       // Show in iframe
//       this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);
//     },
//     error => {
//       console.error('Error viewing document:', error);
//       alert('Failed to view document.');
//     }
//   );
// }

viewDocument(applicantId: number, docType: string): void {
  this.rmsService.downloadDocument(applicantId, docType).subscribe(
    (response: HttpResponse<Blob>) => {
      const blob = new Blob([response.body!], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);

      // Show Bootstrap modal
      const modalElement = document.getElementById('pdfPreviewModal');
      if (modalElement) {
        const modal = new (window as any).bootstrap.Modal(modalElement);
        modal.show();
      }
    },
    error => {
      console.error('Error viewing document:', error);
      alert('Failed to view document.');
    }
  );
}


getExtensionFromMime(mime: string): string {
  switch (mime) {
    case 'application/pdf': return '.pdf';
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': return '.docx';
    case 'image/png': return '.png';
    case 'image/jpeg': return '.jpg';
    default: return '.bin';
  }
}


closePdfViewer(): void {
  this.pdfUrl = null;
}


}
