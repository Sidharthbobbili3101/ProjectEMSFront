import { Injectable } from '@angular/core';
import { Employee } from 'src/app/Models/Employee';
import { EmployeeInterviewDetailsDto } from 'src/app/Models/Rms_EmployeeInterviewDetails';
import { Rms_Interview } from 'src/app/Models/Rms_Interview';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { EmailConfirmationDto } from 'src/app/Models/email-confirmation-dto';
import { Applicant } from 'src/app/Models/applicant';
import { Leave } from 'src/app/Models/Leave';
import { BdmClient } from 'src/app/Models/bdmClient';
import { EmployeeTeamDto } from 'src/app/Models/EmployeeTeamDto';
import { TaskDto } from 'src/app/Models/TaskDto';
import { BdmTappedClient } from 'src/app/Models/bdmtappedclient';
import { RelievingCandidate } from 'src/app/Models/RelievingCandidate';
import { PayslipRequest } from 'src/app/Models/PayslipRequest';


@Injectable({
  providedIn: 'root',
})
export class RmsServiceService {
  

   private baseurl = 'http://localhost:8082';

  // private baseurl = 'https:///lms-backend-5e890b1bbe26.herokuapp.com';

  constructor(private http: HttpClient) {}

  getTeamLeads(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseurl}/getTeamLeads`);
  }

  scheduleInterview(
    interview: Rms_Interview,
    teamLeadId: string
  ): Observable<Rms_Interview> {
    return this.http.post<Rms_Interview>(
      `${this.baseurl}/scheduleInterview/${teamLeadId}`,
      interview
    );
  }
  getAllEmployeeInterviewDetails(): Observable<EmployeeInterviewDetailsDto[]> {
    return this.http.get<EmployeeInterviewDetailsDto[]>(
      `${this.baseurl}/getAllEmployeeInterviewDetails`
    );
  }

  // updateInterviewStatus(
  //   interviewId: number,
  //   status: string
  // ): Observable<Rms_Interview> {
  //   const url = `${this.baseurl}/updateInterviewStatus/${interviewId}/${status}`; // Use correct path variables

  //   return this.http.put<Rms_Interview>(url, null, {
  //     headers: new HttpHeaders({
  //       'Content-Type': 'application/json',
  //     }),
  //   });
  // }
  submitApplicantForm(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseurl}/applicantForm`, formData);
  }

  // getApplicant(id: number): Observable<Applicant> {
  //   return this.http.get<Applicant>(`${this.baseurl}/getApplicant/${id}`);
  // }
  // getApplicants(): Observable<Applicant[]> {
  //   return this.http.get<Applicant[]>(`${this.baseurl}/getAllApplicantDetails`);
  // }
  getApplicantsletter(): Observable<Applicant[]> {
    return this.http.get<Applicant[]>(`${this.baseurl}/getApplicantLetter`);
  }
 
  // getAllEmployeeInterviewDetails(): Observable<EmployeeInterviewDetailsDto[]> {
  //   return this.http.get<EmployeeInterviewDetailsDto[]>(
  //     `${this.baseurl}/getAllEmployeeInterviewDetails`
  //   );
  // }
  // updateReconfirmationStatus(id: number, status: string, uncheckedList: string): Observable<Applicant> {
  //   return this.http.put<Applicant>(`${this.baseurl}/updateReconfirmationStatus/{id}/{status}/{uncheckedList}`, {});
  // }

  // updateReconfirmationStatus(
  //   id: number,
  //   status: string,
  //   uncheckedList: string
  // ): Observable<any> {
  //   return this.http.put<any>(
  //     `${this.baseurl}/updateReconfirmationStatus/${id}/${status}/${uncheckedList}`,
  //     {}
  //   );
  // }
  // updateOfferLetterStatus(id: number, status: string): Observable<any> {
  //   return this.http.put<any>(
  //     `${this.baseurl}/updateGenerateOfferLetterStatus/${id}/${status}`,
  //     {}
  //   );
  // }

  updateInterviewDetails(
    interviewId: number,
    updatedDetails: EmailConfirmationDto
  ): Observable<Rms_Interview> {
    return this.http.put<Rms_Interview>(
      `${this.baseurl}/updateInterviewEmployee/${interviewId}/${updatedDetails.recipientEmail}/${updatedDetails.jobRole}/${updatedDetails.interviewPackage}`,
      {}
    );
  }

  // Update Employee Package
  updateEmployeePackage(
    interviewId: number,
    employeePackage: string
  ): Observable<any> {
    return this.http.put(
      `${this.baseurl}/updateEmployeePackage/${interviewId}/${employeePackage}`,
      {}
    );
  }


  rmsGeneratePayslip(leave: Leave, employeeId: string): Observable<Leave> {
    return this.http.post<Leave>(`${this.baseurl}/rmsGeneratePayslip?employeeId=${employeeId}`, leave);
  }
  updateLeavesDetails(leaveId: number, leaveDetails: Leave): Observable<Leave> {
    return this.http.put<Leave>(`${this.baseurl}/${leaveId}`, leaveDetails);
  }
  
 getAllClients(): Observable<BdmClient[]> {
  return this.http.get<BdmClient[]>(`${this.baseurl}/getAllClient`);
}

 getAllLeaves(): Observable<Leave[]> {
  return this.http.get<Leave[]>(`${this.baseurl}/getAllLeaves`);
}

getTeamLeadDetails(): Observable<EmployeeTeamDto[]> {
  return this.http.get<EmployeeTeamDto[]>(`${this.baseurl}/getTeamLeadDetails`);
}

getAllTasks(): Observable<TaskDto[]> {
  return this.http.get<TaskDto[]>(`${this.baseurl}/getAllTasksOfEmployees`);
}

// Add this to RmsServiceService
getAllBdmTappings(): Observable<BdmTappedClient[]> {
  return this.http.get<BdmTappedClient[]>(`${this.baseurl}/getAllBdmTappings`);
}

getEmployeeDetails(employeeId: string): Observable<Employee> {
  return this.http.get<Employee>(`http://localhost:8082/getAdmin/${employeeId}`);
}

updateEmployeeDetails(employeeId: string, employee: Employee): Observable<Employee> {
  return this.http.put<Employee>(`http://localhost:8082/updateAdmin/${employeeId}`, employee);
}

getRelievedCandidates(): Observable<RelievingCandidate[]> {
  return this.http.get<RelievingCandidate[]>(`${this.baseurl}/getAllRelievedEmployees`);
}

getPendingRelieveRequests(): Observable<RelievingCandidate[]> {
  return this.http.get<RelievingCandidate[]>(`${this.baseurl}/pendingRelieveRequests`);
}

updateRelieveStatus(relieveId: number, status: string): Observable<any> {
  const url = `${this.baseurl}/updateRelieveStatus/${relieveId}?status=${status}`;
  return this.http.put(url, {});  // Sending an empty body is fine for status update
}

updateInterviewStatus(interviewId: number, status: string): Observable<any> {
  const encodedStatus = encodeURIComponent(status);  // Encode the status
  const url = `http://localhost:8082/interviews/${interviewId}/status?status=${encodedStatus}`;
  return this.http.put(url, null);  // No body, just query param
}

getShortlistedInterviews(): Observable<Rms_Interview[]> {
  return this.http.get<Rms_Interview[]>(`${this.baseurl}/interviews/shortlisted`);
}

getPaySlipRequests(): Observable<Leave[]> {
    return this.http.get<Leave[]>(`${this.baseurl}/GetPaySlipRequests`);
  }

// rms-service.service.ts
generatePayslip(payload: PayslipRequest): Observable<any> {
  return this.http.post(`${this.baseurl}/generate-payslip`, payload, { responseType: 'text' });
}


// generatePayslip(payslipData: any): Observable<any> {
//   return this.http.post(`${this.baseurl}/payslips/generate`, payslipData);
// }
// ✅ Add this method for updating payslip status
  updatePayslipStatus(request: Leave): Observable<any> {
    return this.http.put(`${this.baseurl}/payslips/${request.leaveId}/status`, request);
  }
//    generatePayslip(leave: Leave, employeeId: string): Observable<Leave> {
//   const params = new HttpParams().set('employeeId', employeeId);
//   return this.http.post<Leave>(`${this.baseurl}/rmsGeneratePayslip`, leave, { params });
// }

//  getApplicants(): Observable<Applicant[]> {
//     return this.http.get<Applicant[]>(`${this.baseurl}`);
//   }

//  uploadDocument(applicantId: number, formData: FormData): Observable<any> {
//   return this.http.post(`${this.baseurl}/${applicantId}/upload`, formData, {
//     responseType: 'text' // 👈 tell Angular to treat it as plain text
//   });
// }

// getDocumentUrl(applicantId: string, docType: string): Observable<string> {
//   return this.http.get<string>(`/api/documents/${applicantId}/${docType}`);
// }

getDocumentUrl(applicantId: number, docType: string): Observable<Blob> {
  return this.http.get(`${this.baseurl}/${applicantId}/document/${docType}`, {
    responseType: 'blob'
  });
}

  updateReconfirmationStatus(applicantId: number, status: string, uncheckedList: string): Observable<any> {
    return this.http.put(`${this.baseurl}/${applicantId}/reconfirm`, { status, uncheckedList });
  }

  updateOfferLetterStatus(applicantId: number, status: string): Observable<any> {
    return this.http.put(`${this.baseurl}/${applicantId}/offer`, { status });
  }

  
  getApplicants(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseurl}`);
  }

 uploadDocument(applicantId: number, formData: FormData): Observable<any> {
  return this.http.post(`${this.baseurl}/${applicantId}/upload`, formData, {
    responseType: 'text'  // This tells Angular not to expect JSON
  });
}

sendPayslipToEmail(request: Leave) {
  return this.http.post(`${this.baseurl}/send`, {
    employeeId: request.employeeId,
    startDate: request.startDate,
    endDate: request.endDate,
    reason: request.reason
  }, { responseType: 'text' });  // <- 👈 This fixes it
}

// downloadDocument(applicantId: number, docType: string): Observable<Blob> {
//   const url = `http://localhost:8082/api/applicants/${applicantId}/document?type=${docType}`;
//   return this.http.get(url, {
//     responseType: 'blob'
//   });
// }

// downloadDocument(applicantId: number, docType: string): Observable<HttpResponse<Blob>> {
//   const url = `http://localhost:8082/api/applicants/${applicantId}/document?type=${docType}`;
//   return this.http.get(url, {
//     responseType: 'blob',
//     observe: 'response'
//   });
// }



downloadDocument(applicantId: number, docType: string): Observable<HttpResponse<Blob>> {
  return this.http.get(`http://localhost:8082/applicants/${applicantId}/document?docType=${docType}`, {
    observe: 'response',
    responseType: 'blob'
  });
}

getPhoto(employeeId: string): Observable<Blob> {
  return this.http.get(`http://localhost:8082/photo/${employeeId}`, {
    responseType: 'blob'
  });
}

 uploadFile(employeeId: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.baseurl}/upload/${employeeId}`, formData);
  }






}
