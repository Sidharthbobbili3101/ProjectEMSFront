// bdm-client.model.ts
export class BdmClient {
  companyId: number;
  companyPassword: string;
  companyName: string;
  companyStrength: string;
  companyRole: string;
  referencePerson: string;
  companyLink: string;
  experience: string;
  jobDescription: string;
  contactNumber: number;
  referencePersonEmail: string;
  clientName: any;
  clientLocation: any;
  countryCode: any;

  employees?: string[] = [];
  interviewStatus?: string[] = [];
  date?: string = '';
}
