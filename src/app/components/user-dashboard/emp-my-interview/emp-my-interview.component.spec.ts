import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpMyInterviewComponent } from './emp-my-interview.component';

describe('EmpMyInterviewComponent', () => {
  let component: EmpMyInterviewComponent;
  let fixture: ComponentFixture<EmpMyInterviewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmpMyInterviewComponent]
    });
    fixture = TestBed.createComponent(EmpMyInterviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
