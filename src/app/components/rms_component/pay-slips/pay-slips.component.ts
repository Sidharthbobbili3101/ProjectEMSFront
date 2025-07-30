import { Component, OnInit } from '@angular/core';
import { Leave } from 'src/app/Models/Leave';
import { RmsServiceService } from '../rms-service.service';

@Component({
  selector: 'app-pay-slips',
  templateUrl: './pay-slips.component.html',
  styleUrls: ['./pay-slips.component.scss']
})
export class PaySlipsComponent implements OnInit {
  leave: Leave[] = [];
  payslipRequest: Leave = this.initPayslip();
  showPayslipForm: boolean = false;
  showEmailPopup: boolean = false;
    currentPage: number = 1; // 👈 Add this line


  constructor(private rmsservice: RmsServiceService) {}

  ngOnInit(): void {
    this.fetchPayslips();
  }

  fetchPayslips(): void {
    this.rmsservice.getPaySlipRequests().subscribe({
      next: (data: Leave[]) => {
        this.leave = data;
      },
      error: (err: any) => {
        console.error('Error fetching payslips:', err);
      }
    });
  }

  openPayslipForm(): void {
    this.payslipRequest = this.initPayslip();
    this.showPayslipForm = true;
  }

  closeModal(): void {
    this.showPayslipForm = false;
  }

  closeEmailPopup(): void {
    this.showEmailPopup = false;
  }

  submitPayslipForm(): void {
    this.rmsservice.generatePayslip(this.payslipRequest).subscribe({
      next: () => {
        alert('Payslip generated successfully');
        this.showPayslipForm = false;
        this.showEmailPopup = true; // Show email popup now
        this.fetchPayslips();
      },
      error: (err) => {
        console.error('Error generating payslip:', err);
        alert('Failed to generate payslip');
      }
    });
  }

  sendEmail(): void {
    this.rmsservice.sendPayslipToEmail(this.payslipRequest).subscribe({
      next: () => {
        alert('✅ Payslip email sent successfully!');
        this.showEmailPopup = false;
      },
      error: (err) => {
        console.error('❌ Error sending payslip email:', err);
        alert('Failed to send payslip email.');
      }
    });
  }

  private initPayslip(): Leave {
    return {
      employeeId: '',
      employeeName: '',
      leaveType: 'Payslip',
      customLeaveType: '',
      leaveStatus: 'Generated',
      leaveId: 0,
      startDate: '',
      endDate: '',
      reason: '',
      status: 'Generated',
      replyMsg: '',
      fromDate: '',
      toDate: '',
      totalDays: ''
    };
  }
}
