export class EmployeeDTO {
  employeeId: string;
  firstName: string;
  lastName: string;
  employeeEmail: string;
  dateOfJoin: string;
  roleName: string;
  photoUrl?: string | ArrayBuffer | null; // Optional: you populate this after fetching photo
}
