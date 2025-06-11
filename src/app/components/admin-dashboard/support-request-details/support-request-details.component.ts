import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from 'src/app/employee.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-support-request-details',
  templateUrl: './support-request-details.component.html',
  styleUrls: ['./support-request-details.component.scss']
})
export class SupportRequestDetailsComponent implements OnChanges {
  @Input() ticketId!: number;
  @Output() close = new EventEmitter<void>();

  supportRequest: any;
  myForm: FormGroup;
  popupMessage: string | null = null;
  textColor: string = '';
  popupIcon: SafeHtml = '';
  popupTitle = '';
  popupType = '';
  isSuccess = false;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private sanitizer: DomSanitizer,
    private datePipe: DatePipe
  ) {
    this.myForm = this.fb.group({
      message: ['', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.ticketId && this.ticketId) {
      this.getSupportRequest(this.ticketId);
    }
  }

  getSupportRequest(ticketId: number): void {
    this.employeeService.getSupportRequestById(ticketId).subscribe(data => {
      this.supportRequest = data;
      this.supportRequest.dateTime = this.datePipe.transform(data.dateTime, 'dd-MM-yyyy HH:mm:ss');
    });
  }

  sendMsg(): void {
    if (this.myForm.invalid || !this.supportRequest) return;

    const replyMessage = this.myForm.get('message')?.value;

    const updatedRequest = {
      description: this.supportRequest.description,
      status: this.supportRequest.status,
      dateTime: this.supportRequest.dateTime,
      postedBy: this.supportRequest.postedBy,
    };

    this.employeeService.updateSupportRequest(this.ticketId, updatedRequest).subscribe(() => {
      this.showSuccess("Request Updated Successfully");
      this.employeeService.sendRequestReply(this.ticketId, this.supportRequest.postedBy, replyMessage).subscribe();
    });
  }

  showSuccess(message: string): void {
    this.popupType = 'success';
    this.popupIcon = this.sanitizer.bypassSecurityTrustHtml('&#x2713;');
    this.popupTitle = 'Success';
    this.popupMessage = message;
    this.textColor = '#1bbf72';
    this.isSuccess = true;
  }

  closePopup(): void {
    this.popupMessage = null;
  }
}
