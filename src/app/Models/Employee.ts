import { Role } from "./Role";
import { Team } from "./Team";

export class Employee{
    
        employeeId : string;
        firstName : string;
        lastName: string;
        address : string;
        webMail : string;
        webMailPassword : string;
        employeeEmail : string;
        employeePassword : string;
        jobRole: string;
        phoneNumber : number;
        role : string;
        photoUrl: string | ArrayBuffer | null;
        status:string;
        dateOfJoin:string;
        roles : Role[];

        team?: Team;

        performanceStatus: string;
        screeningDate: string;
}

// src/app/models/EmployeeDto.ts
export interface EmployeeDto {
  employeeId: string;
  firstName: string;
  lastName: string;
  employeeEmail: string;
  phoneNumber: number;
  jobRole: string;
  experience: string;
  status: string;
  teamName: string;
  deploymentStatus: string;
  interviewTime: string; // ISO date string
// <<<<<<< HEAD

  team?: Team;
}
