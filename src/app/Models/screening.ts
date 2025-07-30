import { Time } from "@angular/common";

export interface Screening {
    screeningid:number;
    employeeId:string;
    employeeName:string;
    role:string;
    Feedback:string;
    interviewTime:Time;
    interviewEndTime:Time;
    link:string;
    screeningDate:Date;
}
