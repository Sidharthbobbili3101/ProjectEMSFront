export interface VerificationDocument {
  name: string;
  isVerified: boolean;
}

export interface Applicant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  status?: string;
  uncheckedList?: string;

  // Base64 strings of documents, optional
  degreeCertificate?: string;
  aadhaar?: string;
  pan?: string;

  // Derived properties (optional)
  hasPan?: boolean;
  hasAadhaar?: boolean;
  hasDegreeCertificate?: boolean;
}
