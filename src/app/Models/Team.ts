// src/app/models/team.model.ts
import { Course } from "./Course";
import { EmployeeInterview } from "./EmplopyeeInterview";
import { Employee } from "./Employee";

export interface Team {
  teamName: string;
  teamLeadId: string;
  employee: Employee[]; // List of employees in the team
  course: Course[]; // Courses associated with the team
  meetingLink: string; // Link for team meetings
  tasks: any; // Any tasks associated with the team
  description?: string; // Optional description of the team
  creationDate?: string; // Optional date when the team was created
  projectName?: string; // Optional project name associated with the team

  // Method to get the number of employees in the team
  getEmployeeCount(): number;

  interview:EmployeeInterview[];

    screeningDate?: string;
    status?: string;
    teamLeadName?: string;
}

// Sample implementation for the method
export function getEmployeeCount(this: Team): number {
  return this.employee.length; // Returns the number of employees
}

// models/TeamScreeningDto.ts
export interface TeamScreeningDto {
  teamName: string;
  screeningDate: string;
  teamLeadName: string;
  status: string;
  screeningCount: number;
  employees: EmployeePerformanceDto[];
}
// employee-performance.dto.ts
export interface EmployeePerformanceDto {
  employeeId: string;
  firstName: string;
  lastName: string;
  employeeEmail: string;
  phoneNumber: string;
  jobRole: string;
  experience: string;
  status: string;
  teamName: string;
  deploymentStatus: string;
  interviewTime: string;
  roleName: string;
  teamLeadName?: string;
  interviewStatus?: string;
  name?:string;
  performanceStatus?: 'Good' | 'Average' | 'Bad';
  screeningDate?: string;
}

// employee-screening-report.dto.ts
export interface EmployeeScreeningReport {
  employeeName: string;
  performanceStatus: 'Good' | 'Average' | 'Bad';
  screeningDate: string;
  status: string;
  teamLeadName: string;
  jobRole: string;
  teamName: string;
  interviewMode?: string;
}
