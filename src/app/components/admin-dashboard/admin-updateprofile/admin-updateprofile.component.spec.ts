import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminUpdateprofileComponent } from './admin-updateprofile.component';

describe('AdminUpdateprofileComponent', () => {
  let component: AdminUpdateprofileComponent;
  let fixture: ComponentFixture<AdminUpdateprofileComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminUpdateprofileComponent]
    });
    fixture = TestBed.createComponent(AdminUpdateprofileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
