import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateInterviewStatusComponent } from './update-interview-status.component';

describe('UpdateInterviewStatusComponent', () => {
  let component: UpdateInterviewStatusComponent;
  let fixture: ComponentFixture<UpdateInterviewStatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateInterviewStatusComponent]
    });
    fixture = TestBed.createComponent(UpdateInterviewStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
