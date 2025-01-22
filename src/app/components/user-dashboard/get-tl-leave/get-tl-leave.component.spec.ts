import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetTLLeaveComponent } from './get-tl-leave.component';

describe('GetTLLeaveComponent', () => {
  let component: GetTLLeaveComponent;
  let fixture: ComponentFixture<GetTLLeaveComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GetTLLeaveComponent]
    });
    fixture = TestBed.createComponent(GetTLLeaveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
