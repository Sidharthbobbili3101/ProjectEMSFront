import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminInterviewComponent } from './admin-interview.component';

describe('AdminInterviewComponent', () => {
  let component: AdminInterviewComponent;
  let fixture: ComponentFixture<AdminInterviewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminInterviewComponent]
    });
    fixture = TestBed.createComponent(AdminInterviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
